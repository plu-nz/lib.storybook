# PLUNZ Storybook and component library

Shared SolidJS components and Tinta design tokens for PLUNZ web apps. The library contains `Theme`, `Button`, `LinkButton`, `TextField`, and `Card`, plus app-shell components: `Icon`, `TopBar`, `BottomNav`, `PageHeader`, `CardHeader`, `SelectField`, `NumberStepper`, `SegmentedControl`, `Menu`, `List`, `ListRow`, `Badge`, `Avatar`, `Dialog`, `Alert` and `EmptyState`. Storybook documents their variants and lets designers change component props interactively.

Colors come from [Tinta](https://github.com/plu-nz/web.tinta/blob/main/src/palette.js), the PLUNZ palette (`src/palette.js` in `web.tinta` is the source of truth). `Theme` selects one of the 14 Tinta accents, the `dark` (default), `light`, or `system` mode, and square or rounded corners (default square). Solid buttons use `--plz-on-accent` so pastel accents stay readable in both modes. Components are scoped under `.plz-theme` so an app can adopt them gradually. Product copy and business behavior remain in each app. Use `--plz-red-text` (Tinta `red_text`: `#f38ba8` in dark mode, `#d20f39` in light mode) for red text, icons and borders such as field errors, invalid borders, the error alert edge and the destructive menu icon; `--plz-red` stays for fills.

## Run locally

```sh
pnpm install --frozen-lockfile
pnpm check
pnpm test
pnpm build
pnpm storybook
pnpm build:storybook
pnpm exec wrangler deploy --dry-run
pnpm deploy
```

The interactive Storybook is published at [storybook.plu.nz](https://storybook.plu.nz/), and runs locally at `http://localhost:6006`. The package is not published to a registry. Built files in `dist/` are committed so apps can install a pinned Git commit without rebuilding Storybook dependencies.

For a consuming app, run `pnpm add '@plunz/storybook@github:plu-nz/lib.storybook#<commit>'` and commit the resulting lockfile. The `<commit>` placeholder should be replaced with a reviewed revision from this repository.

## Use in a SolidJS app

```tsx
import { Theme, Button } from '@plunz/storybook';
import '@plunz/storybook/styles.css';

<Theme accent="orange" shape="square"><Button variant="solid">Continue</Button></Theme>
```

Use `Theme` once around the adopted area. Pass `accent` to a specific `Button` when it needs a different approved color. Text fields own their label, hint, and error association. Keep labels and errors localized in the consuming app. Wrangler publishes only the static Storybook site on the PLUNZ Cloudflare account; no API or database is required.

See [source](src/README.md), [stories](src/stories/README.md), [components](src/components/README.md), [Storybook configuration](.storybook/README.md), [CI](.github/workflows/README.md), and [agent instructions](AGENTS.md).

## License

MIT. See [LICENSE](LICENSE).
