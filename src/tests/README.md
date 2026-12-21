# Tests
- [`Dialog.test.tsx`](Dialog.test.tsx) covers the one-button and two-button forms, initial focus, Escape, and the backdrop and confirm handlers.
- [`Sheet.test.tsx`](Sheet.test.tsx) covers the Sheet labelling, first-field focus, focus return and close paths, and the BottomNav button items with `value` and `onSelect`.
- [`Menu.test.tsx`](Menu.test.tsx) covers the Menu ARIA attributes, radio items, keyboard navigation, Escape, outside click, Tab, focus return and `onSelect`.
- [`primitives.test.tsx`](primitives.test.tsx) covers Toggle, Chip, Meter, Steps, SearchField, the Alert icon and action, and the Dialog sheet and close button.
- [`contrast.test.tsx`](contrast.test.tsx) resolves the tokens of both modes from `styles.css` and checks WCAG contrast of the text, state and focus pairs.
Run `pnpm test` from the [project root](../../README.md).
