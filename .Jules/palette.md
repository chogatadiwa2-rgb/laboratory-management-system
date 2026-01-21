# Palette's Journal

## 2026-01-20 - Project Initialization
**Learning:** Starting from an empty state allows for setting strong accessibility foundations early (e.g., configuring `eslint-plugin-jsx-a11y` immediately).
**Action:** Always verify project state first; if empty, propose a bootstrap plan that includes a11y tooling by default.

## 2026-01-20 - Button Feedback
**Learning:** Adding `active:scale-95` and `transition-all` provides immediate, tactile feedback for user actions without needing complex animations.
**Action:** Apply this micro-interaction pattern to all primary action buttons for a more responsive feel.

## 2026-01-20 - Icon Integration
**Learning:** Integrating an `icon` prop directly into the Button component simplifies layout management (spacing, alignment) and ensures consistent rendering compared to ad-hoc child insertion.
**Action:** Promote component-level prop support for common patterns (like leading/trailing icons) instead of relying on slot composition for basic use cases.
