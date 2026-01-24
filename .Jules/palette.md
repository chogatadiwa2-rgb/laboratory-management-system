# Palette's Journal

## 2026-01-20 - Project Initialization
**Learning:** Starting from an empty state allows for setting strong accessibility foundations early (e.g., configuring `eslint-plugin-jsx-a11y` immediately).
**Action:** Always verify project state first; if empty, propose a bootstrap plan that includes a11y tooling by default.

## 2026-01-20 - Destructive Action Confirmation
**Learning:** Replacing instant-delete buttons with a timed "click-to-confirm" pattern significantly reduces accidental data loss without the friction of a modal.
**Action:** Use the new `ConfirmButton` component for all single-click destructive actions instead of native `window.confirm` or immediate execution.
