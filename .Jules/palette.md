# Palette's Journal

## 2026-01-20 - Project Initialization
**Learning:** Starting from an empty state allows for setting strong accessibility foundations early (e.g., configuring `eslint-plugin-jsx-a11y` immediately).
**Action:** Always verify project state first; if empty, propose a bootstrap plan that includes a11y tooling by default.

## 2026-01-21 - Confirmation Pattern Efficiency
**Learning:** The "click-twice-to-confirm" pattern provides a lightweight, accessible alternative to modals for simple destructive actions, reducing cognitive load and implementation complexity.
**Action:** Prefer `ConfirmButton` for single-step destructive actions over full modals unless additional context is required.
