# Portfolio Development Plan and Final State

Last updated: 26 July 2026

## 1. Project objective

This project is Chaouki Naili's bilingual professional portfolio. It presents his Java EE and Full Stack experience in Luxembourg, allows visitors to download the English or French CV that matches the active site language, and includes a zero-cost local assistant for portfolio questions.

The implementation must remain faithful to `../genesis-DESIGN.md`: editorial typography, restrained elevation, a 4px spacing system, indigo reserved for interactive states, neutral gallery-like surfaces, 6px controls, 12px cards, and the dot grid as the only decorative background treatment.

## 2. Final user-facing state

The page is a compact single-page portfolio with these sections:

1. Fixed navigation with Chaouki's initials, section links, EN/FR controls, and an accessible mobile menu.
2. Compact hero with professional positioning, two calls to action, location, a Java profile card, and career metrics.
3. Profile summary with three working principles.
4. Experience section containing five prominent cards. Each card has a numbered marker, period, client, role, employer, summary, accomplishment list, and technology chips. The current EIB role has a localized current-role badge.
5. Skills section with Backend, Frontend, Quality, and Delivery/Data groups.
6. Credentials section with certifications, education, and language proficiency.
7. Compact footer with a localized CV download action.
8. Floating bilingual portfolio assistant that answers questions about skills, experience, credentials, location, languages, availability, and CV access without a backend or external AI service.

The density revision deliberately reduces unused vertical space while increasing important text sizes:

- Desktop hero minimum height reduced from 650px to 520px.
- Standard section padding reduced from 96px to 64px.
- Tablet sections use 54px padding; mobile sections use 44px.
- Large content gaps were reduced from 80-96px to 32-56px.
- Hero lead is 19px desktop and 17px mobile.
- Experience summaries are 17px; accomplishment lines are 15px.
- Skill and credential detail text is 14-15px.
- Experience rows were replaced visually by bordered, elevated-on-hover cards.

The site supports light and dark color schemes through `prefers-color-scheme` and remains responsive at the 900px and 600px breakpoints.

## 3. Technology and runtime

- Angular 20 standalone application
- TypeScript 5.9 in strict mode
- Angular signals and computed values for language-driven state
- `ChangeDetectionStrategy.OnPush`
- Deterministic, browser-only portfolio question matching
- Plain CSS using Genesis design tokens
- Jasmine and Karma with Chrome Headless
- Angular ESLint
- Node.js 20.19-compatible toolchain

No backend, database, router, state library, component framework, or runtime translation dependency is used.

## 4. Important files

```text
portfolio/
|-- plan.md                         # This handoff and final-state document
|-- angular.json                    # Build, test, lint, and PDF asset configuration
|-- package.json                    # Scripts and dependencies
|-- public/
|   `-- favicon.ico                 # Static public icon
|-- src/
|   |-- EN-chaouki-naili.pdf        # Authoritative English download supplied by owner
|   |-- FR-chaouki-naili.pdf        # Authoritative French download supplied by owner
|   |-- index.html                  # Base SEO, Open Graph, Twitter, and Person JSON-LD
|   |-- main.ts                     # Angular bootstrap
|   |-- styles.css                  # Global fonts, tokens, focus, and dark-mode tokens
|   `-- app/
|       |-- app.ts                  # UI state, language switching, metadata, CV selection
|       |-- app.html                # Semantic single-page template
|       |-- app.css                 # Component layout and responsive visual system
|       |-- app.spec.ts             # Five browser-level component tests
|       |-- app.config.ts           # Error listener and coalesced zone configuration
|       |-- portfolio.data.ts       # English/French content and experience records
|       `-- assistant/
|           |-- assistant.data.ts                    # Localized assistant interface text
|           |-- portfolio-assistant.engine.ts        # Pure local intent and answer engine
|           |-- portfolio-assistant.ts               # Assistant component state
|           |-- portfolio-assistant.html             # Accessible dialog and chat form
|           |-- portfolio-assistant.css              # Responsive assistant presentation
|           |-- portfolio-assistant.engine.spec.ts   # Matching and answer tests
|           `-- portfolio-assistant.spec.ts          # Component interaction tests
`-- dist/portfolio/browser/         # Production output after `npm run build`
```

## 5. CV asset behavior

The PDFs in `src` are the source of truth. Do not regenerate or replace them unless the portfolio owner supplies new files.

`angular.json` includes this asset rule for both build and test targets:

```json
{
  "glob": "*-chaouki-naili.pdf",
  "input": "src",
  "output": "/"
}
```

Angular therefore copies the files unchanged to the deployed site root:

- `EN-chaouki-naili.pdf`
- `FR-chaouki-naili.pdf`

`app.ts` exposes a relative `cvUrl` computed signal. English selects the EN file and French selects the FR file. Relative URLs preserve compatibility when the site is deployed under a subpath. Both hero and footer anchors use the `download` attribute.

Current source/build sizes:

- English: 207,974 bytes
- French: 236,746 bytes

Do not add duplicate CV files to `public`; that creates two competing sources.

## 6. Application architecture

`App` is intentionally the only visual component because this is a small single-page site. It owns only UI state and metadata behavior:

- `language`: `signal<'en' | 'fr'>`
- `menuOpen`: mobile navigation state
- `t`: computed localized copy
- `jobs`: computed localized experience array
- `cvUrl`: computed localized PDF filename

`setLanguage()` updates the visible language, closes the mobile menu, changes `<html lang>`, and updates the title, description, Open Graph title/description, and Open Graph locale.

All portfolio content lives in `portfolio.data.ts`, separated from component behavior. Each experience has a stable ID used by Angular tracking. The two languages use matching experience IDs so the DOM can update efficiently during a language switch.

The portfolio assistant is a separate standalone component. Its pure engine normalizes questions, matches complete English and French keywords to a small set of supported topics, and builds answers from the existing portfolio data. It makes no HTTP requests, stores no visitor data, requires no API key, and has no usage cost. Unknown questions receive a clear list of supported topics instead of fabricated information.

## 7. Design system implementation

Global tokens are in `src/styles.css`. They define:

- Interactive primary and hover colors
- Background, surface, text, secondary text, muted text, border, and success colors
- Solid/inverse colors for marks
- Navigation, alternate surface, tag, rule, dot-grid, code-window, and footer colors
- Dark-mode replacements

Typography:

- General Sans for display and headings
- DM Sans for body/UI
- JetBrains Mono for code, periods, and compact metadata

Component rules:

- Primary buttons are the only filled indigo controls.
- Static experience metadata uses neutrals, not indigo.
- Current-role state uses the semantic success color.
- Experience and skill cards are flat at rest and gain lift/shadow only on hover.
- Focus-visible uses the required indigo ring.
- Controls use 6px radius; primary content cards use 12px.

The final compact overrides are grouped under `/* Compact editorial refinement */` near the end of `app.css`. Keep future density changes in this section unless the entire stylesheet is deliberately consolidated.

## 8. Responsive behavior

Desktop, above 900px:

- Two-column hero
- Three-column experience card internals
- Four skill columns
- Two-column profile and credentials layouts

Tablet, 601-900px:

- Stacked hero content
- Two-column skills
- Experience cards use number plus content, with details beneath the heading
- Navigation becomes a dropdown controlled by the menu button

Mobile, at or below 600px:

- 16px container margins
- 44px headline and 36px section headings
- Full-width hero actions
- Experience cards become compact blocks with the number in the top-right corner
- Single-column skills and footer
- Reduced section and footer spacing

Reduced-motion preferences disable transitions and smooth scrolling.

## 9. Accessibility and SEO

Implemented accessibility behavior:

- Skip-to-content link
- Semantic header, nav, main, sections, articles, time, and footer
- Localized ARIA labels
- `aria-expanded` and `aria-controls` on the mobile menu
- `aria-pressed` on language buttons
- Keyboard-visible focus ring
- HTML language updated during language switching
- Reduced-motion handling
- Sufficient light/dark contrast based on Genesis tokens

Implemented SEO behavior:

- Descriptive title and meta description
- Robots directive
- Open Graph profile metadata and locales
- Twitter summary card metadata
- Schema.org Person JSON-LD
- Dynamic title, description, and locale updates for French

A canonical URL, `og:url`, and social preview image are intentionally absent because no final production domain or approved preview image has been supplied. Add them only after those values are known.

## 10. Content constraints

All professional claims are derived from the supplied English and French CVs. Do not invent an email address, phone number, LinkedIn URL, employer detail, project metric, or certification.

The site currently presents:

- European Investment Bank / Davidson Luxembourg
- Ministry of Economy / Sogeti Luxembourg
- Ministry of Housing / Sogeti Luxembourg
- BGL BNP Paribas / Sogeti Luxembourg
- National Business Registry / Think Tank Tunisia
- Java OCA and CKAD certifications
- Engineering education in Tunis and Nabeul

## 11. Validation and commands

Primary commands:

```powershell
npm start
npm run lint
npm test -- --watch=false --browsers=ChromeHeadless
npm run build
npm run test:e2e
```

Final validation on 26 July 2026:

- Angular ESLint: passed
- Application TypeScript check: passed
- Test TypeScript check: passed
- Chrome Headless: 16/16 tests passed
- Playwright desktop/mobile: 11 passed, 1 expected desktop skip
- Production build: passed
- Production bundle: approximately 222 KB raw / 62 KB estimated transfer
- English and French source PDFs copied unchanged into production output

The tests cover:

1. App creation
2. Complete English rendering and encoding safety
3. French content, metadata, and accessibility labels
4. Relative localized CV links on both download actions
5. Accessible mobile menu open/close behavior

## 12. Development rules for the next agent

1. Read `../AGENTS.md`, `../genesis-DESIGN.md`, and this file before editing.
2. Do not use Git; the project owner handles it.
3. Do not fabricate missing personal/contact information.
4. Keep English and French content synchronized.
5. Preserve relative CV URLs and the `src` PDF asset rule.
6. Keep indigo for interactive states only.
7. Preserve the 4px spacing grid, 6px controls, and 12px cards.
8. Do not add decorative gradients or illustrations.
9. Test desktop, tablet, mobile, light mode, and dark mode after visual changes.
10. Run lint, tests, and production build before declaring work complete.

## 13. Vercel deployment

`vercel.json` is committed at the Angular project root and defines the complete deployment contract:

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "installCommand": "npm ci",
  "buildCommand": "npm run build",
  "outputDirectory": "dist/portfolio/browser"
}
```

`npm run build` must be used instead of calling `ng build` directly. npm scripts automatically resolve the locally installed Angular CLI from `node_modules/.bin`; Vercel does not require a global Angular CLI installation.

Vercel project settings:

- If `package.json`, `angular.json`, and `vercel.json` appear at the GitHub repository root, leave Root Directory blank.
- If GitHub contains a top-level `portfolio/` directory containing those files, set Root Directory to `portfolio`.
- The settings encoded in `vercel.json` should be allowed to override any older dashboard Build Command or Output Directory values.
- Do not set the Build Command to `ng build`.

The production build directory is `dist/portfolio/browser`, not `dist` and not `dist/portfolio`.

## 14. Safe future improvements

These are not current defects; implement only when the owner requests them:

- Add real contact or professional-network links after the owner supplies them.
- Add a canonical production URL and social preview image after deployment details exist.
- Self-host the three font families if the site must work without third-party font requests.
- Split the single template into presentational components if future features make it substantially larger.
- Add end-to-end deployment tests after a hosting platform is chosen.

## 15. Completion checklist

- [x] Angular project isolated in `portfolio`
- [x] Genesis visual tokens implemented
- [x] English/French content implemented
- [x] Five work experiences represented
- [x] Owner-supplied PDFs wired as downloads
- [x] Compact layout revision completed
- [x] Experience cards visually emphasized
- [x] Responsive navigation implemented
- [x] Dark mode implemented
- [x] SEO and structured data implemented
- [x] Accessibility states implemented
- [x] Zero-cost bilingual portfolio assistant implemented
- [x] Assistant confirmed to make no remote AI requests
- [x] Tests, lint, type checks, and production build passing
- [x] Handoff documentation completed
