# Plan: remove the activity-approval template

Status: **implemented** on branch `claude/remove-template`.

## 1. Goal and scope

This app was built on top of an "activity approval" forms app, which itself came from a React starter kit. Remove everything that belongs to either one and is not used by the origami app: code, assets, text, dependencies, configuration and docs.

This is decision D-3 of [plan 03](03-mockup-to-react-port-plan.md) and it closes **TC-12** and **AC-22** in the [PRD](../../docs/prd.md).

Rules:

- No visible change to the origami app, except the browser tab icon (step 5).
- Nothing in `content/`, `scripts/books/`, `src/content/guides/`, `src/components/` or `docs/design/` is deleted.
- Deleted code stays available in git history. No archive folder.

## 2. How the list was made

The imports were followed from `src/main.tsx`. Anything the screens do not need is a candidate.

- The old pages are already disconnected: no route reaches them.
- The old **services still ship to users**. `injectedServices.ts` creates `ApiService`, `UserService`, `FormsDataService` and others on every page load, which pulls in axios, TanStack Query and the generated API.
- The shared components the origami screens use are `AppButton`, `AppInput`, `AppHandNote`, `AppPaperScrap` and `AppProgressBar`, plus `AppWashiTape` (used inside `AppPaperScrap`).

Baseline on 2026-12-19: lint has 0 errors and 1 warning (in `useAppInit.tsx`, which is deleted here), 297 tests in 43 files pass, the JS bundle is 460 kB (132 kB gzip).

`npm run typecheck` **fails on the machine where this was checked**: the installed `@headlessui/react` is missing some type files (for example `menu.d.ts`). The deploy workflow builds the same lockfile after a clean `npm ci`, so this is a damaged local install, not a code error. Run `npm ci` first.

## 3. What to delete

### Source

| Area | Files |
|---|---|
| Pages | all of `src/pages/` (`HomePage`, `NewFormPage`, `EditFormPage`, `ProfilePage`) |
| Forms | `src/models/ActivityApprovalForm.ts`, `src/services/FormsData.service.ts`, `src/hooks/useFormsDataService.tsx` |
| User and login | `src/services/User.service.ts`, `src/stores/UserContext.tsx`, `src/hooks/useAppInit.tsx`, `src/layouts/AppModalNotice.tsx` |
| API | `src/services/Api.service.ts`, all of `src/generated/`, `src/scripts/APIGeneratorSwaggerTsApi.ts` |
| TanStack Query | `src/query/ReactQueryProvider.tsx`, `src/services/LibraryProvider.service.ts` |
| Backend dev helper | `src/services/DevService.service.ts` |
| Unused starter-kit services | `src/services/Exception.service.ts`, `Logging.service.ts`, `Version.service.ts` |
| Unused error page | all of `src/errors/` (never mounted, old styling, text keys that do not exist) |
| Starter-kit demo | `src/stories/DirectionExample.stories.tsx` |

### Shared components (decision D-1)

Delete the folders, stories and tests of `AppAccordion`, `AppDateInput`, `AppDropdown`, `AppFormField`, `AppMultiList`, `AppPopover`, `AppSelect`, `AppTextArea`. Some tests are beside the component and some are in `test/components/common/`.

Keep `AppToast` and `AppTooltip` (owner decision). Keep `AppModal` and `@headlessui/react`: nothing uses them today, but the planned clear-progress dialog (plan 03, D-2) needs a modal.

### Tests

- `test/services/`: `Api`, `DevService`, `Exception`, `FormsData`, `LibraryProvider`, `Logging`, `User`, `Version`.
- `test/mocks/`: `ApiServiceMock.ts`, `AppApiDefaultMocks.ts`, `AppDataMock.ts`.
- `test/providers/`: `testQueryClient.tsx`, `TestsGlobalProvider.tsx`, `TestsGlobalServicesProvider.tsx` (no test uses them).

Keep `localStorage.mock.ts` and `window.mock.ts`. Application code imports both.

### Assets and docs

- `public/icons.svg`: social icons, not referenced anywhere.
- `public/favicon.png`: the old hand logo. Replaced in step 5.
- `docs/swagger-typescript-api-parameters.md`.
- `backend/`: an empty, untracked local folder. Check that it is still empty, then remove it locally.

## 4. What to edit

| File | Change |
|---|---|
| `src/services/injection/injectedServices.ts` | Remove the 8 deleted services. |
| `src/services/provider/ServiceResolverClass.ts` | Remove the "convenience getters" and their imports. Only deleted code uses them. |
| `src/services/LocalStorage.service.ts` | Remove `userLsKey`. |
| `src/services/Window.service.ts`, `test/mocks/window.mock.ts`, `Window.service.test.ts` | Remove `confirm` and `location`. Only the old forms, login and dev helper use them. |
| `src/config/*`, `src/models/AppConfiguration.ts` | Remove `features` (its only flag is `$$deprecated_peulaUnitExpanded`). Fix the comment that points to a missing `types/` folder. Keep `environment`. |
| `src/common/index.ts` | Remove the exports of deleted components. |
| `src/assets/locales/he.json`, `en.json` | Remove 55 old keys of 104 (section 5). |
| `test/providers/InjectedServicesMock.ts`, `ServicesTestBed.ts` | Remove the API mock, `seedSystemDefaults` and `setAPIMock`. Keep the service override support. |
| `test/services/Translation.service.test.ts` | It uses the old key `ברכה_שלום`. Use an origami key such as `ניווט_קטלוג`. |
| `package.json` | Remove `axios`, `@tanstack/react-query`, `openapi-typescript`, `swagger-typescript-api`, the `overrides` block and the `swagger-codegen` script. Update the lockfile with `npm install`. |
| `vite.config.ts` | Remove the dev proxy and the two `define` values (only `VersionService` reads one; nothing reads the other). |
| `vitest.config.ts` | Remove the `server` block with the proxy. |
| `tsconfig.app.json`, `tsconfig.node.json` | Remove the `src/scripts` entries. |
| `.env`, `.env.development`, `.env.production`, `.env.staging` | Remove `VITE_APP_NAME=Activity Approval` and `VITE_API_BASE_URL`. Keep `VITE_RUNTIME_ENVIRONMENT`. |
| `index.html` | Point to the new icon. |
| `README.md` | Rewrite for Origami. Remove the starter-kit intro, backend, Docker, API and TanStack parts. |
| `.github/copilot-instructions.md` | Same: describe Origami, and remove the API, query, `generated/` and `pages/` rules. |
| `.storybook/README.md` | "Activity Approval" becomes "Origami"; remove the Arabic mention. |
| `src/common/README.md`, `STORYBOOK.md` | Remove deleted components and the old `client/src/common` path. |
| `plans/03-mockup-to-react-port-plan.md` | Tick D-3 and link here. |

The package name change in `package.json` and `package-lock.json` (`activity-approval` to `origami`) already exists as an uncommitted local change. Include it in step 4.

Leave as they are: mentions of the old app in `docs/prd.md`, `docs/open-questions.md` and plans 00, 01 and 03. They record decisions and are the source of this requirement.

## 5. Text keys: what not to delete by mistake

49 keys stay. A plain text search reports 58 unused keys, but **3 of those are used**: `רמה_1`, `רמה_2` and `רמה_3` are built in code (``t(`רמה_${level}`)`` in `GuideMetaDifficultyDots.tsx`).

The 55 to delete are:

- app title and greeting: `כותרת_אפליקציה`, `ברכה_שלום`
- `ניווט_בית`, `ניווט_פרופיל`
- form buttons: `כפתור_טופס_חדש`, `כפתור_צור_טופס_חדש`, `כפתור_צור_טופס`, `כפתור_ערוך`, `כפתור_מחק`, `כפתור_ביטול`, `כפתור_שמור_שינויים`, `כפתור_חזרה_לבית`, `כפתור_עבור_לבית`, `כפתור_התנתק`, `כפתור_מסך_מנהל`, `כפתור_הצג_טפסים`
- every key that starts with `סטטוס_`, `סוג_פעילות_`, `תווית_`, `מקום_מחזיק_`, `הודעה_`, `עמוד_בית_`, `עמוד_טופס_`, `עמוד_עריכת_` or `עמוד_פרופיל_`
- `שפה_עברית`, `שפה_אנגלית`, `dark_mode_toggle`, `theme_dark`, `theme_light`

Keep `שפה_החלפה_כפתור` and `שפה_החלפה_תווית` (the language switch), and `חיפוש_תווית` and `חיפוש_מקום_מחזיק` (search). They look similar to deleted keys.

A missing key does not cause an error: the app shows the key name on screen. So check the screens in both languages, not only the tests.

## 6. Order of work

One branch, `claude/remove-template`, done as one commit, because the parts depend on each other.

- [x] **0. Baseline:** `npm ci`, then confirm that all four checks pass before any change.
- [x] **1. Old app code:** pages, forms, user, API, query, dev helper, unused services, error page. Includes the service list, the resolver, the test bed and their tests, because they depend on each other.
- [x] **2. Shared components:** delete the unused ones with their stories, tests and docs.
- [x] **3. Text and config:** locale keys, feature flag, `userLsKey`, `confirm` and `location`, `.env*` files.
- [x] **4. Dependencies and tooling:** `package.json`, lockfile, Vite, Vitest and TypeScript config.
- [x] **5. Assets:** delete `icons.svg`; replace the favicon with an SVG of the app's own mark (the three folded triangles in `LayoutNavbarBrandLogo.tsx`).
- [x] **6. Docs:** README, Copilot instructions, Storybook docs, tick D-3 in plan 03.
- [x] **7. Final check:** section 7.

## 7. Done when

- [x] `npm ci`, `typecheck`, `lint`, `test` and `build` pass, and lint has no warnings.
- [x] `npm run test-storybook` and `npm run build-storybook` pass.
- [x] This search finds nothing:

  ```bash
  git grep -niE "activity.?approval|ActivityType|FormsData|axios|tanstack|react-query|swagger|openapi|localhost:8000|peula|starter.kit|טפסי|פעילות" \
    -- ':!docs/prd*.md' ':!docs/open-questions.md' ':!plans'
  ```

  If `package-lock.json` still has a match, check with `npm ls <package>` that it comes from a tool that stays, not from our own dependency.
- [x] The built JS contains no `axios`, `authentication/` or `activity_approval`, and is smaller than 460 kB. Result: 429 kB (112 kB gzip), from 510 kB on the `main` of that day.
- [x] Catalog, search, overview, step and done screens look the same as before, in Hebrew and English, at 375px and 1280px, and no raw key name appears.
- [x] The browser makes no API calls (only its own files and Google Fonts).
- [ ] The new icon shows on the deployed site (it is served from a sub-path). Check after the deploy.

## 8. Risks

| Risk | What to do |
|---|---|
| A key built in code is deleted. | Section 5, and the screen check in both languages. |
| The test bed breaks the origami service tests, which all use it. | Change it in step 1, together with the API mock it depends on. |
| Other dependencies change version when the lockfile is updated. | Use `npm install`, not `npm update`, and do not delete the lockfile. Review its diff: only removals are expected. |
| The test count drops and hides a real loss. | Compare by file: only the test files listed in section 3 may disappear. |

## 9. Decisions for the owner

| # | Question | Recommendation |
|---|---|---|
| D-1 | Delete the shared components that no origami screen uses? | **Decided:** delete 8, keep `AppToast` and `AppTooltip`. `AppModal` also stays, for the clear-progress dialog. |
| D-2 | Is the app mark fine as the new browser tab icon? | Yes. It is already the logo in the navigation bar. |
| D-3 | Remove the `staging` environment too? The deploy workflow only builds production. | Not in this change. It is general setup, not a trace of the old app. |

Work can follow the recommendations unless the owner says otherwise.
