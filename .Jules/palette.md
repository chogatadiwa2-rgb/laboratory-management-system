# Palette's Journal

## 2026-01-20 - Project Initialization
**Learning:** Starting from an empty state allows for setting strong accessibility foundations early (e.g., configuring `eslint-plugin-jsx-a11y` immediately).
**Action:** Always verify project state first; if empty, propose a bootstrap plan that includes a11y tooling by default.

## 2026-01-20 - Destructive Action Confirmation
**Learning:** Destructive actions benefit from a two-step confirmation, but modal dialogs can be disruptive. A `ConfirmButton` provides inline confirmation that is less intrusive.
**Action:** Use `ConfirmButton` for simple destructive actions where a full modal is overkill.
