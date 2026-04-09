# Prototypes

This is a standalone SvelteKit + Vite app for building UI prototypes. It is **not production code**. It exists so a PM can spin up realistic-looking screens using the DealMaker component library without needing Docker or the Rails backend.

## How to run

```bash
npm install   # first time only
npm run dev
```

Opens at `http://localhost:5174`. Hot-reloads on save.

## How this works

The component library is a **snapshot** copied from the DealMaker main repo (`dealmaker-rails`). Components live locally in this repo under `catalyst/`, `frontend-components/`, `frontend-utility/`, and `frontend-types/`, and are referenced via path aliases.

Available aliases:

| Alias | Points to |
|---|---|
| `Catalyst` | `./catalyst` |
| `Components` | `./frontend-components` |
| `Utility` | `./frontend-utility` |
| `Types` | `./frontend-types` |
| `Fixtures` | `./fixtures` |

## Adding a new prototype screen

1. Create a folder under `src/routes/`:
   ```
   src/routes/my-screen/+page.svelte
   ```
2. That's the route. No router config needed. The URL will be `http://localhost:5174/my-screen`.
3. For multi-screen prototypes, nest routes naturally — e.g. `src/routes/onboarding/new-customer/1/+page.svelte` becomes `/onboarding/new-customer/1`. A shared `+layout.svelte` at any level applies to all screens below it.
4. Import components using the aliases above. Use Catalyst components for all UI.

## Using mock data

There is no backend here. All data must be hardcoded or loaded from local files.

Two patterns are acceptable — use whichever fits the prototype:

**Fixture files** (good for static mock data shared across multiple screens):
- Put fixture files in `fixtures/` (e.g. `fixtures/onboarding.ts`)
- Import in pages using the `Fixtures` alias: `import data from 'Fixtures/onboarding'`

**Local store file** (good for shared UI state or mock data scoped to one prototype):
- Create a `prototypeStore.ts` inside the route folder (e.g. `src/routes/onboarding/prototypeStore.ts`)
- Use Svelte's `writable()` directly — this is fine for prototype-local state
- Import relatively: `import { myStore } from '../prototypeStore'`

Mark any stubbed data or workarounds with a `// PROTOTYPE ONLY` comment.

## What to use

**Do use:**
- `Catalyst/components/*` — the design system (Button, Card, Badge, Input, Modal, etc.)
- `Components/Common/*` — shared UI components
- Hardcoded fixture data from `fixtures/`
- Svelte reactive state (`let`, `$:`) for local interactivity
- `tailwind-variants` (`tv`) for any variant-based custom styling
- `cn()` utility (`import { cn } from 'Utility/cn'`) for merging class names

**Do not use:**
- `Store/*` modules (imported via the `Store` alias) — most make API calls to the backend. This is different from using `writable()` directly from `svelte/store`, which is fine.
- `Utility/api` or any module that calls a backend endpoint
- Authentication, feature flags, or environment config

## Architecture notes

- The root layout (`src/routes/+layout.svelte`) wraps everything in `<CatalystApp>`, which provides the design system theme and styling context. Do not remove this.
- All routes have `export const ssr = false` in `+layout.ts` — this runs as a client-side SPA with no server rendering.
- There is no auth gate. All routes are publicly accessible when the dev server is running.
- Icons use `material-symbols`. Access them via `<Icon name="icon_name" />` from `Catalyst/components/Icon`.
- Dark mode is supported via a CSS class on `<CatalystApp>`. Theme can be toggled at the layout level.

## Component conventions

- TypeScript strict mode is on — no `any` types, no non-null assertions (`!`)
- Props use `export let` declarations
- Variant-based components use the `tailwind-variants` (`tv`) pattern with slots
- Prefer Catalyst components over writing raw HTML/Tailwind — they carry the correct design tokens

### Before writing any UI element, check for an existing Catalyst component

**Always look first.** Common elements that have Catalyst equivalents and must not be reimplemented with raw HTML:

| Need | Use | Import from |
|---|---|---|
| Text input | `TextInput` | `Catalyst/components/TextInput` |
| Dropdown / select | `SelectInput` (takes `options: {value, label}[]`, `bind:value: Option \| null`, `labelText`) | `Catalyst/components/SelectInput` |
| Toggle button group | `ToggleSelect` (takes `name`, `options`, `bind:value: string`) | `Catalyst/components/ToggleSelect` |
| File upload zone | `FileDropZone` (takes `bind:file: File \| null`, `hint`, `accept`) | `Catalyst/components/FileDropZone/FileDropZone.svelte` |
| Tooltip on hover | `Tooltip` (takes `triggeredBy` CSS selector, `label`, `placement`) | `Catalyst/components/Tooltip` |
| Badge / pill | `Badge` (takes `semantic: BadgeColor`, `label`) | `Catalyst/components/Badge` |
| Button | `Button` (takes `semantic`, `label`) | `Catalyst/components/Button` |
| Icon | `Icon` (takes `name` from material-symbols) | `Catalyst/components/Icon/Icon.svelte` |
| Modal / dialog | `Modal` | `Catalyst/components/Modal` |
| Textarea | `TextArea` | `Catalyst/components/TextArea` |
| Notice / alert banner | `SectionNotice` | `Catalyst/components/SectionNotice` |

If a needed component doesn't exist in Catalyst, create a new one in `catalyst/components/` following the existing pattern: a `.svelte` file with `tv()` variants, an `index.ts` exporting the component and its types, and TypeScript strict props via `export let`.

Check `frontend-components/` for higher-level wrappers built on top of Catalyst (e.g. `CountryRegionV2/CountrySelect.svelte`, `CountryRegionV2/RegionSelect.svelte`). These can be imported via the `Components` alias but most make API calls — check before using in a prototype.

## Keeping the component library up to date

The `catalyst/`, `frontend-components/`, `frontend-utility/`, and `frontend-types/` folders are snapshots from the DealMaker main repo. When the dev team ships new or updated components, run the sync script to pull them in.

### When to sync

- When you start a new prototype and want the latest components
- When a dev tells you a new component is available
- When a component you're using has been updated (new props, fixed behavior, etc.)
- Before sharing a prototype branch for dev handoff

### Prerequisites

- The `dealmaker-rails` repo must be cloned locally
- Check out `master` and pull the latest before syncing

### Steps

1. Pull the latest from the main repo:
   ```bash
   cd /path/to/dealmaker-rails
   git checkout master && git pull
   ```

2. Run the sync script from this repo's root:
   ```bash
   ./sync-catalyst.sh /path/to/dealmaker-rails
   ```
   If `dealmaker-rails` is cloned next to this repo (i.e. `../dealmaker-rails`), you can omit the path:
   ```bash
   ./sync-catalyst.sh
   ```

3. Review what changed:
   ```bash
   git diff --stat
   ```

4. Make sure the prototype still runs:
   ```bash
   npm run dev
   ```

5. Commit the updated snapshot:
   ```bash
   git add catalyst/ frontend-components/ frontend-utility/ frontend-types/
   git commit -m "Sync Catalyst components from dealmaker-rails (YYYY-MM-DD)"
   ```

### What the sync script does

`sync-catalyst.sh` uses `rsync --delete` to mirror four folders from the main repo into this one:

| Source (dealmaker-rails) | Destination (this repo) |
|---|---|
| `application/app/frontend/Catalyst/` | `./catalyst/` |
| `application/app/frontend/components/` | `./frontend-components/` |
| `application/app/frontend/utility/` | `./frontend-utility/` |
| `application/app/frontend/types/` | `./frontend-types/` |

The `--delete` flag removes files that no longer exist in the main repo, keeping the snapshot clean and in sync.

## Branch convention

Prototype work lives on `proto/*` branches (e.g. `proto/self-service-onboarding`). Do not open PRs automatically — the PM controls when and whether to push.

## Active prototype brief

The current prototype being built is specified in `PROTOTYPE_BRIEF.md` in this directory. **Read this file before writing any code for the prototype.** It is updated by the PM and is the source of truth for screens, annotations, mock data, and interaction requirements.
