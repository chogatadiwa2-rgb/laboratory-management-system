# Palette's Journal

## 2026-01-20 - Project Initialization
**Learning:** Starting from an empty state allows for setting strong accessibility foundations early (e.g., configuring `eslint-plugin-jsx-a11y` immediately).
**Action:** Always verify project state first; if empty, propose a bootstrap plan that includes a11y tooling by default.

## 2026-01-20 - Destructive Action Safety
**Learning:** Users can easily misclick destructive buttons. A localized "double-click to confirm" pattern is less intrusive than a modal but effectively prevents errors.
**Action:** Use `ConfirmButton` for single-step destructive actions instead of raw `Button`.
