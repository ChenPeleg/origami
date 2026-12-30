# React Starter Kit

A minimal, opinionated React starter kit with boilerplate and examples. It is designed to provide a solid base for new projects while staying lean — features are added gradually and kept purposeful.

## Tech Stack

| Layer | Tool |
|---|---|
| Framework | React 19 + TypeScript |
| Build | Vite 8 |
| Styling | Tailwind CSS v4 |
| Routing | React Router v7 |
| Data fetching | TanStack Query v5 |
| HTTP client | Axios |
| Accessible UI | Headless UI v2 |
| Component docs | Storybook 10 |
| Unit tests | Vitest + Testing Library |
| Linting | ESLint + typescript-eslint |
| Formatting | Prettier + prettier-plugin-tailwindcss |

## Features

- **Multi-environment builds** — separate configs for `development`, `staging`, and `production` via `.env.*` files and Vite modes.
- **Reusable component library** — `src/common/` contains ready-to-use, styled components (Button, Input, Modal, Toast, Dropdown, Select, Accordion, Popover, FormField, MultiList …). See [`src/common/README.md`](src/common/README.md) for full API docs.
- **Service layer** — `src/services/` holds thin wrappers for API calls, local storage, logging, translation, and versioning.
- **Storybook stories** — components are documented with interactive stories; Storybook interaction tests run inside Vitest.
- **API code generation** — `npm run swagger-codegen` generates typed API clients from an OpenAPI/Swagger spec.
- **Docker backend** — a `docker-compose` file spins up a local backend for development.

## Guides, folds and bases

Every guide is a typed `Guide` object (`src/models/Guide.ts`) in `src/content/`:

| Folder | Holds | List | Shown in |
|---|---|---|---|
| `src/content/guides/` | Models (crane, swan …) | `GUIDES` | Catalog |
| `src/content/basics/` | Types of folds (`kind: 'fold'`) and bases (`kind: 'base'`) | `FOLDS`, `BASES` | Basics page |

Search covers all of them.

### Rules for every guide

**The whole model, from the first fold**

1. A guide starts with a flat sheet and shows every fold, including all the folds of its base. The reader never has to open another guide to continue.
2. The folds of a base are written once, in the base. Models read them with `stepsOfBase`, and those steps show the name of the base with a link to its guide.
3. Give each action its own step, with its own picture. Every stage on the page in the book should be in our guide too. See "In-between stages".
4. A fold that opens or turns inside out (squash, petal, reverse, waterbomb, a box corner) also gets a picture of the half-open paper.
5. Turning over a model is its own step, with the loop arrow. Then show the folds of the second side step by step. Only a sheet that has no flaps yet may be turned in the text of the next step.

**The pictures**

6. A step shows the paper **before** its fold, with the fold line and an arrow for each move. The last step shows the finished model, without lines or arrows.
7. If the step folds to a line or a point from an earlier step, show that earlier fold as a thin guide line. See "Guide lines".
8. Drawings are computed from the folds, never traced or drawn by eye. The paper must not stretch, tear or pass through itself.
9. A drawing says only which side of the paper it shows. The colors come from the guide that is open, so every model has its own soft `paperColor` and a slightly darker `flapColor`.

**The words**

10. All drawings and all wording are our own. No pictures or text from a book.
11. Write every text in English and Hebrew: short sentences, plain words, and one short, friendly tip for each step.
12. Say which side of the paper is up in the first step.

**Before it is finished**

13. Look at the picture of every step, in order. Each one must follow from the step before it.
14. Run `npm run test` and `npm run lint`, and open the new guide in the app in both languages.

### A base is written once

Many models start from the same base. The folds of a base live only in the guide of the base, and a model reads them with `stepsOfBase` (`src/content/basics/stepsOfBase.ts`):

```ts
// src/content/guides/crane.ts
steps: [
    ...stepsOfBase(birdBase),
    // only the crane's own folds from here
],
```

`stepsOfBase` takes all the steps except the last one, which only shows the finished base. It also sets `baseId` on them, which is the "Making: Bird Base" label and its link on the step page. A base can start from another base: the bird base starts with `...stepsOfBase(squareBase)`.

| Base | Used by |
|---|---|
| Kite | Swan, Whale, Ice Cream, Penguin, Inside Reverse Fold, Outside Reverse Fold |
| Blintz | Fortune Teller, Lotus Flower, Kimono Doll, Square Box |
| Square | Bird Base, Petal Fold |
| Windmill | Pinwheel, Double Boat, Sailboat |
| Bird | Crane, Flapping Bird, Snail |
| Waterbomb | Tropical Fish, Waterbomb Balloon |

Three models fold their base in a different way, so they keep their own steps, with `baseId` set by hand. A change to the base does not reach them:

- **Angelfish** (waterbomb): made sideways.
- **Jumping Frog** (waterbomb): made on half of a rectangular sheet.
- **Picture Frame** (blintz): only creased, then opened again.

### Colors

Drawings hold no colors. A shape only says which side of the paper it is (`front`, `back`, `backShade`, `flap`), and the step page uses the `paperColor` and `flapColor` of the guide that is open. So the same bird base steps are red in the crane and orange in the flapping bird.

### In-between stages

Show every stage that the reader sees in their hands.

**Give each action its own step, with its own picture:**

- **Half-open folds:** a squash, petal, reverse or waterbomb fold gets a picture in the middle of the fold.
- **The second side:** show a turn-over step (the loop arrow), then fold the other side step by step. Don't write "do the same on the back".
- **Pairs:** make a neck and a tail, or a front wing and a back wing, in two steps. Two mirror folds that are made together can stay in one step.
- **Fold and open again:** when a crease is needed later, show the fold that makes it.

If the step has the same picture as the one before it, join the two texts instead.

### Guide lines

A guide line shows where the paper was folded in an earlier step and opened again. It is a thin gray line that stops just short of the edges of the paper, so it stays in the background. In the guide files it is the `crease` shape, and the key on the step page explains it.

**Show it when it helps to make the fold:** the step brings an edge or a corner to that line ("fold both lower edges to the middle line"), or folds through the point where two lines cross.

**Don't show it** when:

- the fold of this step is on the same line (the dashed line already shows it)
- the line is not used in this step, even if it can be seen on real paper
- the model is finished (last step and cover)

A guide line must be a fold that the reader really made. If a step says "to the middle line" and nothing was folded there, add that fold to an earlier step.

The lines are not drawn by hand. The generator remembers every fold and works out which parts can still be seen. Add `creases: true` to a step in the generator to show them (see [Changing a base](#changing-a-base) for how to build and copy).

### Changing a base

The guide files are generated. The generator folds a virtual sheet and computes each drawing from the folds before it. It is in the `dump` repo, in `origami/scripts/guides`:

- `shared.mjs`: the folds and the wording of each base
- `models/<id>.mjs`: one file for each guide

To change the folds, the wording or the drawings of a base:

1. Edit the base in `shared.mjs`.
2. Run `node scripts/guides/build.mjs` in `dump/origami`. It redraws all the guides, so the later steps of each model match the changed base.
3. Copy the changed `guides/<id>.ts` files to `src/content/guides/` or `src/content/basics/` here, with camelCase names (`bird-base.ts` → `birdBase.ts`), and run `npx prettier --write src/content`.
4. Run `npm run test`.

A small wording fix can also be made directly in the guide file of the base, and every model gets it. Make the same fix in `shared.mjs`, or the next build will undo it.

### Adding a model that starts from a base

In the generator, start the steps of the model with `...fromBase('<base id>', <base steps>)`, build, copy the file here, and add it to `GUIDES` in `src/content/guides/index.ts`.

### Tests

`test/content/sharedBases.test.ts` checks every guide that uses a base:

- **The steps are shared:** they are the steps of the base itself, so a pasted copy fails.
- **The drawings connect:** the finished base and the first own step of the model show the same paper. This fails for a model that was not redrawn after its base changed.

`test/content/guideLines.test.ts` checks that a step whose text sends the reader to an earlier fold shows a guide line, and that finished models have none.

`sharedBases.test.ts` has one list of exceptions: `OWN_WAY` (the three models above).

## Getting Started

**Requirements:** Node ≥ 24.0.0

```bash
npm install
npm run dev        # start dev server
```

### Other scripts

```bash
npm run build          # production build
npm run build:stage    # staging build
npm run lint           # ESLint
npm run format         # Prettier
npm run test           # unit tests (Vitest)
npm run test-storybook # Storybook interaction tests
npm run storybook      # start Storybook dev server
npm run typecheck      # TypeScript type-check only
npm run swagger-codegen # regenerate API types from Swagger spec
```

### Local backend

```bash
docker compose up --build -d
```

- Django admin: http://localhost:8000/admin/
- REST API: http://localhost:8000/api/

## Project Structure

```
src/
├── common/        # Reusable UI components (see src/common/README.md)
├── components/    # Active screens and their feature-local component trees
├── config/        # Environment-specific configuration
├── content/       # The guides: models, folds and bases (see Guides, folds and bases)
├── errors/        # Error boundary and error types
├── generated/     # Auto-generated API types (do not edit)
├── hooks/         # Custom React hooks
├── layouts/       # Starter-kit modal notice (active shell is components/layout)
├── models/        # Domain model types
├── pages/         # Unrouted starter-kit example pages
├── query/         # TanStack Query setup and query hooks
├── scripts/       # Code-generation scripts
├── services/      # API, storage, logging, translation services
├── stores/        # Global state (React context)
└── stories/       # Storybook stories
```

### Feature component trees

The active app follows the [concatenated-component-tree skill (v1.0.0)](https://github.com/ChenPeleg/skills/blob/v1.0.0/skills/concatenated-component-tree/SKILL.md).
Each feature lives in a flat `src/components/<feature>/` folder. Filenames
mirror the render tree: a child adds a segment to its parent's name.
Existing PascalCase is preserved, and exported component names match filenames.
Stories stay beside the components they describe.

```text
components/
├── basics/
│   ├── Basics.tsx
│   └── BasicsSection.tsx
├── catalog/
│   └── Catalog.tsx
├── guide/
│   ├── GuideCover.tsx
│   ├── GuideDone.tsx
│   ├── GuideDoneContent.tsx
│   ├── GuideFoldDiagram.tsx
│   ├── GuideGrid.tsx
│   ├── GuideGridCard.tsx
│   ├── GuideMeta.tsx
│   ├── GuideMetaDifficultyDots.tsx
│   ├── GuideOverview.tsx
│   ├── GuideOverviewActions.tsx
│   ├── GuideOverviewRequirements.tsx
│   ├── GuideStep.tsx
│   ├── GuideStepContent.tsx
│   ├── GuideStepContentFoldLegend.tsx
│   ├── GuideStepContentHeader.tsx
│   ├── GuideStepContentInstruction.tsx
│   ├── GuideStepContentJumpNav.tsx
│   ├── GuideStepContentNavButtons.tsx
│   └── GuideUtilsFoldNotation.ts
├── layout/
│   ├── Layout.tsx
│   ├── LayoutBackLink.tsx
│   ├── LayoutDirectionalArrow.tsx
│   ├── LayoutFooter.tsx
│   ├── LayoutNavbar.tsx
│   ├── LayoutNavbarBrandLogo.tsx
│   ├── LayoutNavbarLanguageToggle.tsx
│   ├── LayoutPageHeading.tsx
│   └── LayoutSkipLink.tsx
└── search/
    ├── Search.tsx
    ├── SearchEmptyState.tsx
    ├── SearchEmptyStateTapeRollsIllustration.tsx
    └── SearchForm.tsx
```

Pieces shared across sections, such as `GuideCover` and `GuideMeta`, use the
feature prefix rather than a single parent's prefix. Non-components use a
`Utils` segment or live in `models/`. Keep folders flat; split a large section
into a subfolder only when it grows past about six files, retaining full prefixes.
`AppRoutes.tsx` imports active screens directly from their feature folders.
The reusable `src/common/` library, services, domain models, and unrouted
starter-kit examples retain their existing organization.
