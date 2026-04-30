#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
AI_DIR="$ROOT_DIR/.ai"

if [[ ! -d "$AI_DIR" ]]; then
  echo "Missing .ai directory at $AI_DIR"
  exit 1
fi

DELETE_ARGS=()
if [[ "${AI_SYNC_DELETE:-0}" == "1" ]]; then
  DELETE_ARGS=(--delete)
fi

mkdir -p "$ROOT_DIR/.github/instructions"
mkdir -p "$ROOT_DIR/.github/agents"
mkdir -p "$ROOT_DIR/.github/prompts"
mkdir -p "$ROOT_DIR/.github/hooks"
mkdir -p "$ROOT_DIR/.github/skills"
mkdir -p "$ROOT_DIR/.github/scripts"
mkdir -p "$ROOT_DIR/.cursor/rules"

copy_if_exists() {
  local src="$1"
  local dst="$2"

  if [[ -f "$src" ]]; then
    mkdir -p "$(dirname "$dst")"
    cp "$src" "$dst"
    echo "synced: ${dst#$ROOT_DIR/}"
  fi
}

rsync_filtered() {
  local src_dir="$1"
  local dst_dir="$2"
  shift 2
  local includes=("$@")

  if [[ ! -d "$src_dir" ]]; then
    return 0
  fi

  local args=("-a" "--include=*/")
  if [[ ${#DELETE_ARGS[@]} -gt 0 ]]; then
    args=("-a" "${DELETE_ARGS[@]}" "--include=*/")
  fi
  local pattern
  for pattern in "${includes[@]}"; do
    args+=("--include=$pattern")
  done
  args+=("--exclude=*" "$src_dir/" "$dst_dir/")

  rsync "${args[@]}"
  echo "synced: ${dst_dir#$ROOT_DIR/}/"
}

rsync_all() {
  local src_dir="$1"
  local dst_dir="$2"

  if [[ ! -d "$src_dir" ]]; then
    return 0
  fi

  local args=("-a")
  if [[ ${#DELETE_ARGS[@]} -gt 0 ]]; then
    args=("-a" "${DELETE_ARGS[@]}")
  fi

  rsync "${args[@]}" "$src_dir/" "$dst_dir/"
  echo "synced: ${dst_dir#$ROOT_DIR/}/"
}

sync_instruction_rules_to_cursor() {
  local src_dir="$1"
  local dst_dir="$2"

  if [[ ! -d "$src_dir" ]]; then
    return 0
  fi

  mkdir -p "$dst_dir"

  local src_file
  for src_file in "$src_dir"/*.instructions.md; do
    if [[ -f "$src_file" ]]; then
      local src_base
      src_base="$(basename "$src_file")"

      local dst_base
      dst_base="${src_base%.md}.mdc"

      local dst_file
      dst_file="$dst_dir/$dst_base"

      local description
      description="$(awk 'BEGIN { in_fm=0 } /^---$/ { if (in_fm == 0) { in_fm=1; next } else { exit } } in_fm == 1 && /^description:[[:space:]]*/ { sub(/^description:[[:space:]]*/, ""); gsub(/^"|"$/, ""); print; exit }' "$src_file")"

      local apply_to
      apply_to="$(awk 'BEGIN { in_fm=0 } /^---$/ { if (in_fm == 0) { in_fm=1; next } else { exit } } in_fm == 1 && /^applyTo:[[:space:]]*/ { sub(/^applyTo:[[:space:]]*/, ""); gsub(/^"|"$/, ""); print; exit }' "$src_file")"

      local always_apply
      always_apply="false"
      if [[ -z "$apply_to" || "$apply_to" == "**" ]]; then
        always_apply="true"
      fi

      {
        echo "---"
        if [[ -n "$description" ]]; then
          echo "description: $description"
        fi
        echo "alwaysApply: $always_apply"
        if [[ "$always_apply" == "false" && -n "$apply_to" ]]; then
          echo "globs: $apply_to"
        fi
        echo "---"
        echo
        awk 'BEGIN { delim_count=0 } /^---$/ { delim_count++; next } delim_count >= 2 { print }' "$src_file"
      } > "$dst_file"

      # Clean up old unconverted format from previous sync behavior.
      rm -f "$dst_dir/$src_base"

      echo "synced: ${dst_file#$ROOT_DIR/}"
    fi
  done

  if [[ "${AI_SYNC_DELETE:-0}" == "1" ]]; then
    local dst_file
    for dst_file in "$dst_dir"/*.instructions.mdc; do
      if [[ -f "$dst_file" ]]; then
        local base_name
        base_name="$(basename "$dst_file")"

        local src_name
        src_name="${base_name%.mdc}.md"

        if [[ ! -f "$src_dir/$src_name" ]]; then
          rm -f "$dst_file"
          echo "deleted: ${dst_file#$ROOT_DIR/}"
        fi
      fi
    done
  fi
}

# Shared by both Cursor and VS Code Copilot.
copy_if_exists "$AI_DIR/agents/AGENTS.md" "$ROOT_DIR/AGENTS.md"

# VS Code Copilot files.
copy_if_exists "$AI_DIR/instructions/copilot-instructions.md" "$ROOT_DIR/.github/copilot-instructions.md"
rsync_filtered "$AI_DIR/instructions/files" "$ROOT_DIR/.github/instructions" "*.instructions.md"
rsync_all "$AI_DIR/agents" "$ROOT_DIR/.github/agents"
rsync_all "$AI_DIR/prompts" "$ROOT_DIR/.github/prompts"
rsync_all "$AI_DIR/hooks" "$ROOT_DIR/.github/hooks"
rsync_all "$AI_DIR/skills" "$ROOT_DIR/.github/skills"
rsync_all "$AI_DIR/scripts" "$ROOT_DIR/.github/scripts"

# Cursor project rules.
rsync_filtered "$AI_DIR/cursor/rules" "$ROOT_DIR/.cursor/rules" "*.md" "*.mdc"
sync_instruction_rules_to_cursor "$AI_DIR/instructions/files" "$ROOT_DIR/.cursor/rules"

echo "AI customization sync complete."
