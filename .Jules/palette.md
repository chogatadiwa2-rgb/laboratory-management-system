# Palette's Journal

## 2026-01-20 - Project Initialization
**Learning:** Starting from an empty state allows for setting strong accessibility foundations early (e.g., configuring `eslint-plugin-jsx-a11y` immediately).
**Action:** Always verify project state first; if empty, propose a bootstrap plan that includes a11y tooling by default.

## 2026-02-05 - Confirmation Patterns
**Learning:** For destructive actions, a two-step "ConfirmButton" (click-twice) is a lightweight alternative to full modals, keeping context and reducing friction.
**Action:** Use `ConfirmButton` for simple destructive actions where a modal is overkill but safety is needed.
