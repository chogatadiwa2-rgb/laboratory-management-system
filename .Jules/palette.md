# Palette's Journal

## 2026-01-20 - Project Initialization
**Learning:** Starting from an empty state allows for setting strong accessibility foundations early (e.g., configuring `eslint-plugin-jsx-a11y` immediately).
**Action:** Always verify project state first; if empty, propose a bootstrap plan that includes a11y tooling by default.

## 2026-01-21 - Destructive Action Safety
**Learning:** A "click-to-confirm" button pattern reduces accidental destructive actions without the friction of a modal dialog, maintaining flow for frequent tasks.
**Action:** Prefer `ConfirmButton` for single-item deletions; reserve modals for bulk or irreversible critical actions.
