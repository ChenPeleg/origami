# Origami

Step-by-step origami guides in Hebrew and English. A mobile-first, front-end only web app: there is no backend and no login, and progress is saved in the browser.

Product requirements are in [`docs/prd.md`](docs/prd.md) and the visual style is in [`docs/design/README.md`](docs/design/README.md).

## Tech Stack

| Layer | Tool |
|---|---|
| Framework | React 19 + TypeScript |
| Build | Vite 8 |
| Styling | Tailwind CSS v4 |
| Routing | React Router v7 |
| Accessible UI | Headless UI v2 |
| Component docs | Storybook 10 |
| Unit tests | Vitest + Testing Library |
| Linting | ESLint + typescript-eslint |
| Formatting | Prettier + prettier-plugin-tailwindcss |

## Features

- **Guides** — every model is a file in `src/content/guides/`; the folding diagrams are drawn from that data.
- **Basics** — the types of folds and the common bases, in `src/content/basics/`.
- **Hebrew and English** — with right-to-left and left-to-right layouts.
- **Shared components** — `src/common/`. See [`src/common/README.md`](src/common/README.md).
- **Storybook** — components are documented with stories; their interaction tests run inside Vitest.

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
```

## Project Structure

```
src/
├── assets/        # Hebrew and English texts
├── common/        # Reusable UI components (see src/common/README.md)
├── components/    # Active screens and their feature-local component trees
├── config/        # Environment-specific configuration
├── content/       # Origami guides and basics
├── hooks/         # Custom React hooks
├── models/        # Domain model types
├── services/      # Guides, progress, diagrams, translation, storage
└── stores/        # Global state (React context)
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
The reusable `src/common/` library, services and domain models keep their own
organization.
