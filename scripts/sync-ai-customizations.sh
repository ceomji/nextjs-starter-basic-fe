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

echo "AI customization sync complete."
