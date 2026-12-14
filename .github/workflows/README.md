# Workflows

- [`check.yml`](check.yml) installs the pinned dependencies, runs the checks and tests, and builds the component package and Storybook.
- [`deploy.yml`](deploy.yml) builds Storybook and publishes it to [storybook.plu.nz](https://storybook.plu.nz/) with Wrangler on every push to `main` (or on demand), using the organization `CLOUDFLARE_API_TOKEN` secret.

See the [repository README](../../README.md).
