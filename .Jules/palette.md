# Palette's Journal

## 2026-01-20 - Project Initialization
**Learning:** Starting from an empty state allows for setting strong accessibility foundations early (e.g., configuring `eslint-plugin-jsx-a11y` immediately).
**Action:** Always verify project state first; if empty, propose a bootstrap plan that includes a11y tooling by default.

## 2026-01-21 - Destructive Action Confirmation
**Learning:** For simple destructive actions, a full modal dialog can be too heavy. A "confirm-in-place" button pattern (click twice) provides necessary safety without breaking user flow or context.
**Action:** Implement `ConfirmButton` for single-item deletions or reversable destructive actions; reserve modals for bulk or irreversible critical actions.
