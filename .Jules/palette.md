# Palette's Journal

## 2026-01-20 - Project Initialization
**Learning:** Starting from an empty state allows for setting strong accessibility foundations early (e.g., configuring `eslint-plugin-jsx-a11y` immediately).
**Action:** Always verify project state first; if empty, propose a bootstrap plan that includes a11y tooling by default.

## 2026-01-20 - Inline Confirmation Pattern
**Learning:** For destructive actions, an inline "click-twice" confirmation (ConfirmButton) reduces friction compared to modals while still preventing accidental clicks.
**Action:** Prefer `ConfirmButton` for single-item deletions or minor destructive actions where a full modal feels too heavy.
