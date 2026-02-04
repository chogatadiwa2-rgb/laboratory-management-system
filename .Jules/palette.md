# Palette's Journal

## 2026-01-20 - Project Initialization
**Learning:** Starting from an empty state allows for setting strong accessibility foundations early (e.g., configuring `eslint-plugin-jsx-a11y` immediately).
**Action:** Always verify project state first; if empty, propose a bootstrap plan that includes a11y tooling by default.

## 2026-01-20 - Destructive Action Confirmation
**Learning:** Replacing native alerts with inline confirmation states (like `ConfirmButton`) significantly improves flow and reduces cognitive load, but requires careful accessibility management (e.g., proper focus retention and state announcements).
**Action:** Default to "click-twice-to-confirm" patterns for simple destructive actions in lists, reserving modals for complex or irreversible deletions.
