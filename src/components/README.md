# Components

- [`Button.tsx`](Button.tsx) supports solid, outline, and ghost variants, sizes, accents, and native button attributes.
- [`LinkButton.tsx`](LinkButton.tsx) styles navigation links with the same variants while retaining anchor semantics.
- [`TextField.tsx`](TextField.tsx) associates a label, hint, and error with a native input.
- [`Card.tsx`](Card.tsx) provides base and raised surfaces with two padding sizes.
- [`Icon.tsx`](Icon.tsx) draws a named stroke icon (decorative unless given a label).
- [`TopBar.tsx`](TopBar.tsx) is the sticky page banner with start and end slots.
- [`BottomNav.tsx`](BottomNav.tsx) is the fixed section navigation with icons and `aria-current`: link items (`href`) or button tabs (`value` and `onSelect`).
- [`PageHeader.tsx`](PageHeader.tsx) holds the eyebrow, h1, description, actions and back slot of a page.
- [`CardHeader.tsx`](CardHeader.tsx) is the heading of a section inside a Card, with an optional icon box and aside.
- [`SelectField.tsx`](SelectField.tsx) wraps a native select with the TextField label, hint and error pattern.
- [`NumberStepper.tsx`](NumberStepper.tsx) is a numeric input with minus and plus buttons and min, max and step.
- [`SegmentedControl.tsx`](SegmentedControl.tsx) toggles one of a few options with `aria-pressed` and optional counts.
- [`List.tsx`](List.tsx) provides `List` and `ListRow` (leading, title, description lines, trailing; link, button or static).
- [`Badge.tsx`](Badge.tsx) is an outlined pill with neutral, accent, success, warning and danger tones.
- [`Avatar.tsx`](Avatar.tsx) shows initials derived from a name or email.
- [`Toggle.tsx`](Toggle.tsx) is a controlled on/off switch (`role=switch`) with an optional visible state text.
- [`Chip.tsx`](Chip.tsx) is a compact tag, or a filter chip (`aria-pressed`, check mark) when given `onSelectedChange`.
- [`Kbd.tsx`](Kbd.tsx) is a keyboard key cap.
- [`Meter.tsx`](Meter.tsx) is a thin bounded bar (`role=meter`) such as a rollout percentage.
- [`Steps.tsx`](Steps.tsx) is a progress sequence with pending, current, running, done and failed states.
- [`SearchField.tsx`](SearchField.tsx) is a search input with a leading icon and a clear button.
- [`Dialog.tsx`](Dialog.tsx) is a native modal dialog (optionally a bottom sheet on phones, with a close button) with a destructive tone, Escape handling, initial focus on Cancel (or on the confirm button when `cancelLabel` is omitted, for a single-action notice) and focus return.
- [`Sheet.tsx`](Sheet.tsx) is a native modal sheet (bottom-docked on phones, centered above 600px) with a title, close button, scrolling body, pinned footer, keyboard-aware positioning, first-field focus and focus return.
- [`Alert.tsx`](Alert.tsx) shows info, success, warning and error notices (`role=status` or `alert`) with an optional `role` override, an optional icon (the tone icon, or any Icon name) and an optional action.
- [`EmptyState.tsx`](EmptyState.tsx) explains an empty list with an optional action.
- [`Menu.tsx`](Menu.tsx) is a dropdown menu button (WAI-ARIA menu button pattern) with `MenuItem`, `MenuGroup`, `MenuSeparator` and radio items (`checked`); every focusable part is a menu item.

All styles and theme parameters are defined in the [source index](../README.md).
