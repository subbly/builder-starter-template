# subbly-builder-default

## 1.4.0

### Minor Changes

- Site version 1.4.0. Replace agent-browser in the template image with the Playwright MCP server (`@playwright/mcp`, pinned) and its own Chromium, so the Builder's browser connector starts `playwright-mcp` without an install step

## 1.3.2

### Patch Changes

- Site version 1.3.2. Bump next from 16.4.4 to 16.4.6, @subbly/api-client from 0.9.2 to 0.9.3, @subbly/kit from 0.3.4 to 0.3.5, @subbly/react from 0.3.5 to 0.3.6 and @subbly/sdk from 0.6.25 to 0.6.29

## 1.3.1

### Patch Changes

- Site version 1.3.1. Ship a clone of the plugin marketplace at `.subbly/marketplaces/<slug>`, so a new sandbox stages its default plugins without cloning the marketplace from the git server

## 1.3.0

### Minor Changes

- Site version 1.3.0. Add the sandbox daemon, a small Node 24 server under its own systemd unit that streams dev server output, dev server status and file changes to the Builder, with every TCP path but /version guarded by a daemon token. Run the three template helpers as shell loops instead of Node, and let css-watcher watch main filtered to src, so removing src never leaves it deaf

## 1.2.10

### Patch Changes

- Site version 1.2.10. Bump @subbly/react from 0.3.4 to 0.3.5

## 1.2.9

### Patch Changes

- Site version 1.2.9. Bump @subbly/react from 0.3.3 to 0.3.4

## 1.2.8

### Patch Changes

- Site version 1.2.8. Bump @subbly/swc-plugin-add-element-source from 0.3.0 to 0.4.0, and let all @subbly packages skip the pnpm minimum release age check

## 1.2.7

### Patch Changes

- Site version 1.2.7. Bump @subbly/kit from 0.3.3 to 0.3.4 and @subbly/api-client from 0.6.25 to 0.9.2

## 1.2.6

### Patch Changes

- Site version 1.2.6. Bump @subbly/kit and @subbly/react from 0.3.2 to 0.3.3, next from 16.3.4 to 16.4.4, react and react-dom from 19.2.8 to 19.3.1, @types/react and @types/react-dom to 19.3.0, and zod from 3.25.76 to 4.6.7

## 1.2.5

### Patch Changes

- Start the pm2 apps from a systemd unit, so the dev server comes back on its own when a sandbox cold-boots

## 1.2.4

### Patch Changes

- Site version 1.2.4. Bump @subbly/kit and @subbly/react from 0.0.35 to 0.3.2

## 1.2.3

### Patch Changes

- Site version 1.2.3. Install Python 3.13 for all users in the sandbox template, so `python`, `python3` and `python3.13` all run it from /usr/local/bin

## 1.2.2

### Patch Changes

- Site version 1.2.2. Bump pnpm to 12.5.1, move the @types/react overrides to main/pnpm-workspace.yaml with dangerouslyAllowAllBuilds enabled, and remove the unused builds folder

## 1.2.1

### Patch Changes

- Site version 1.2.1. Align the template version with the site version so both track together from now on. Fix the `InvalidStateError: Transition was aborted because of invalid state. Document hidden` console error by skipping view transitions while the tab is hidden

## 0.0.20

### Patch Changes

- Site version 1.2.0. Align react-dom with react at ^19.2.8, fix the @types/react overrides, bump next-intl@^4.14.2, add `agentRules: false` to next.config, trim the oxlint ignore list to paths that exist in a site, and sync the Subbly components with the registry (SubblyScript config props, apiUrl in api.ts, currencyCode in useFormatAmount, quantity fallback in the product form)

## 0.0.19

### Patch Changes

- Bump next@16.3.4

## 0.0.18

### Patch Changes

- Pin netlify-cli to 27.5.0 and install agent-browser in the prod image too. Add Python (python3 and uv with a managed CPython 3.13), tsx, and unzip, zip, file and poppler-utils to the sandbox image so the agent can run Python and TypeScript scripts

## 0.0.17

### Patch Changes

- Drop `.subbly/memory/DESIGN.md`; memory now lives on the project volume

## 0.0.16

### Patch Changes

- Add generate-design-inspiration-image and image-to-code skills
- Update project onboarding skill. Added a request_info intake form and brand color role rotation across the four design-system variants
- Skip deps-watcher installs when package.json and the lockfile are unchanged
- Bump next@16.3.0, react@19.2.8, typescript@7

## 0.0.15

### Patch Changes

- Add archives extensions to gitignore

## 0.0.14

### Patch Changes

- Correcting next.config.ts option for logs to console from browser

## 0.0.13

### Patch Changes

- Add project onboarding skill

## 0.0.12

### Patch Changes

- Add memory subbly-dev watchdog script

## 0.0.11

### Patch Changes

- Bump @subbly/api-client@0.6.25, @subbly/sdk@0.6.25, @subbly/kit@0.0.35, @subbly/react@0.0.35

## 0.0.10

### Patch Changes

- Update visual-content skills with actual editable fields

## 0.0.9

### Patch Changes

- Add visual-edits skill

## 0.0.8

### Patch Changes

- Bump @subbly/kit@0.0.31, @subbly/react@0.0.31

## 0.0.7

### Patch Changes

- Bump @subbly/kit@0.0.30, @subbly/react@0.0.30

## 0.0.6

### Patch Changes

- Remove llms.md

## 0.0.5

### Patch Changes

- Replace eslint with oxlint with custom rules.

## 0.0.4

### Patch Changes

- Add noUncheckedSideEffectImports=false for tsconfig.json. Note: prepare for tsgo.

## 0.0.3

### Patch Changes

- Bump @subbly/kit@0.0.29, @subbly/react@0.0.29

## 0.0.2

### Patch Changes

- Bump @subbly/kit@0.0.28, @subbly/react@0.0.28
- Handle out of stock in the product form
- Render product plan description as HTML
- Preselect groups with a single item in the single product bundle layout, disable add to cart if one of bundle groups has all items out of stock

## 0.0.1

### Patch Changes

- Integrate semantic versioning with changeset
