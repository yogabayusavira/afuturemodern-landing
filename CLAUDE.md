# Repository Instructions

## Git & Commit Guidelines

- **Clean Commit Messages**:
  - Never wrap commit messages in `@` signs, backticks, or prompt delimiters.
  - The first line MUST be a standard single-line commit summary (e.g., `feat: description` or `fix: description`).
  - Never start a commit message with `@`, empty lines, or bullet points (`-`).

- **Git Safety Rules**:
  - Do NOT run `git filter-branch` or destructive git commands without explicit user permission.
  - If a commit message needs fixing, use simple `git commit --amend` or ask the user.
  - Do NOT leave `HEAD` in a detached state; always keep commits on the active branch (`main`).
