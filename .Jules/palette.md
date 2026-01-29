# Palette's Journal

## 2026-01-20 - Project Initialization
**Learning:** Starting from an empty state allows for setting strong accessibility foundations early (e.g., configuring `eslint-plugin-jsx-a11y` immediately).
**Action:** Always verify project state first; if empty, propose a bootstrap plan that includes a11y tooling by default.

## 2026-02-12 - Reusable Confirmation Pattern
**Learning:** Destructive actions benefit from a "click-twice" confirmation to prevent errors without modal friction.
**Action:** Use the `ConfirmButton` component for all delete/destructive actions instead of `window.confirm` or immediate execution.
