# Development

## Verification

Run the repository checks through mise after installing dependencies.

```bash
mise run install
mise run typecheck
mise run lint
mise run test
mise run build
```

`mise run typecheck` checks the source in every workspace without emitting files
or using an incremental cache. `mise run lint` runs the same compiler check before
ESLint, so the pull request workflow catches type errors as well as lint errors.
The compiler inherits Backstage's defaults from `@backstage/cli/config/tsconfig.json`.
Keep the root and GitHub theme TypeScript versions aligned with the app template
for the installed Backstage release when upgrading.

`mise run build` builds the Docker image locally. It does not publish an image.

The frontend Jest setup in `packages/app/src/setupTests.ts` gives each test
60 seconds so full-page renders and user interactions can finish on busy
developer machines and CI runners.

## Creating a New Plugin

On the command line, run the following command to create a new plugin.

```bash
yarn new
```

[Documentation](https://backstage.io/docs/conf/defining/)

### Validating Configuration

Schemas can be validated using the command:

```bash
backstage-cli config:check
```

To validate and examine the frontend configuration, use the command:

```bash
backstage-cli config:print --frontend
```

## Using Storybook

There's a Backstage Storybook site that can be used to view and develop components.

https://backstage.io/storybook

Storybook is a tool for developing UI components in isolation. It encourages the creation of reusable components and allows for the visual testing of components in different states.

[What is Storybook?](https://www.perplexity.ai/search/backstage-storybook-QUfnZxrpQKST1rscB..iww)

## Theme Providers

https://mui.com/material-ui/customization/theming/#accessing-the-theme-in-a-component

## Guides

- [Debugging Jest Tests](https://backstage.io/docs/tooling/cli/build-system/#debugging-jest-tests)
- [Testing with Jest](https://backstage.io/docs/plugins/testing)

## Troubleshooting

### `backstage-cli` not found

If you get an error like `backstage-cli not found`, you may need to install the Backstage CLI globally.

```bash
npm install -g @backstage/cli
```

### TechDocs Local Development

TechDocs generates docs by spawning the `mkdocs` CLI (`techdocs.generator.runIn: 'local'`),
so `mkdocs` must be on your `PATH`. `mise run install` bootstraps it into
`~/.local/share/backstage-techdocs-venv` and links it into `~/.local/bin` when missing.

To install it manually:

```bash
pip install mkdocs mkdocs-techdocs-core
```

Then run the following command to start the local development server:

```bash
mise run dev
```

If doc builds fail with `spawn mkdocs ENOENT`, the backend cannot find `mkdocs`.
Ensure `~/.local/bin` is on your `PATH` and restart the dev server.

To quickly test the TechDocs site, run the following command in the respective component directory that contains the `mkdocs.yml` file:

```bash
mkdocs serve
```
