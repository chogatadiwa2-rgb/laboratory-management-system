# Palette's Journal

## 2026-01-20 - Project Initialization
**Learning:** Starting from an empty state allows for setting strong accessibility foundations early (e.g., configuring `eslint-plugin-jsx-a11y` immediately).
**Action:** Always verify project state first; if empty, propose a bootstrap plan that includes a11y tooling by default.

## 2026-01-20 - Destructive Action Confirmation
**Learning:** Using a "click-twice" confirmation pattern with `aria-live="polite"` provides a seamless, non-intrusive safety guard for destructive actions, avoiding jarring modals.
**Action:** Prefer `ConfirmButton` over `window.confirm` or immediate execution for critical but non-irreversible local actions.
