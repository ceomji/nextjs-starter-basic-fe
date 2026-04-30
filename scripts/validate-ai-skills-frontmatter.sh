#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SKILLS_DIR="$ROOT_DIR/.ai/skills"

if [[ ! -d "$SKILLS_DIR" ]]; then
  echo "No .ai/skills directory found."
  exit 0
fi

skill_files=()
while IFS= read -r file; do
  skill_files+=("$file")
done < <(find "$SKILLS_DIR" -type f -name "SKILL.md" | sort)

if [[ ${#skill_files[@]} -eq 0 ]]; then
  echo "No SKILL.md files found under .ai/skills."
  exit 0
fi

fail_count=0

for file in "${skill_files[@]}"; do
  rel_path="${file#$ROOT_DIR/}"

  # Frontmatter must start at top and close with a second --- line.
  if ! awk '
    NR==1 && $0 != "---" { bad=1; exit }
    NR>1 && $0 == "---" { found=1; exit }
    END {
      if (bad || !found) {
        exit 1
      }
      exit 0
    }
  ' "$file"; then
    NR==1 && $0 != "---" { exit 1 }
    NR>1 && $0 == "---" { exit 0 }
    END { exit 1 }
  ' "$file"; then
    echo "ERROR: $rel_path missing valid YAML frontmatter block"
    fail_count=$((fail_count + 1))
    continue
  fi

  frontmatter="$(awk '
    NR==1 { in_fm=1; next }
    in_fm && $0 == "---" { exit }
    in_fm { print }
  ' "$file")"

  for key in name description user-invocable; do
    if ! grep -Eq "^${key}:" <<< "$frontmatter"; then
      echo "ERROR: $rel_path missing required frontmatter key: $key"
      fail_count=$((fail_count + 1))
    fi
  done

done

if [[ $fail_count -gt 0 ]]; then
  echo "Validation failed: $fail_count issue(s) found."
  exit 1
fi

echo "AI skill frontmatter validation passed (${#skill_files[@]} file(s))."
