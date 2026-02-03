# Palette's Journal

## 2026-01-20 - Project Initialization
**Learning:** Starting from an empty state allows for setting strong accessibility foundations early (e.g., configuring `eslint-plugin-jsx-a11y` immediately).
**Action:** Always verify project state first; if empty, propose a bootstrap plan that includes a11y tooling by default.

## 2026-02-03 - Inline Confirmation Pattern
**Learning:** For destructive actions that don't warrant a full modal, an inline "click-twice-to-confirm" pattern (with timeout and blur reset) provides safety without disrupting flow.
**Action:** Use the new `ConfirmButton` component for simple destructive actions, ensuring clear feedback on the first click.
