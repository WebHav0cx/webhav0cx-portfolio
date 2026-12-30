# WebHav0cx portfolio

A Next.js App Router portfolio built with TypeScript, Tailwind CSS, Motion for React, Lucide and next-themes. All routes are prerendered where possible. Fonts ship locally through Fontsource; builds do not depend on Google Fonts requests.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm ci
npm run dev
```

Open http://localhost:3000. For production:

```bash
npm run lint
npm run typecheck
npm run build
npm run start
```

## Content and assets

- `data/profile.ts`: name/alias, email, social URLs, CV viewer URL and undergraduate details. Samuel appears in the hero and WebHav0cx remains the brand. The supplied Gmail and X profile are configured. Blank contacts and CV values do not create links. Social profiles only appear when populated.
- `data/experience.ts`: confirmed roles and responsibilities. No dates or employment classifications are assumed.
- `data/projects.ts`: deployment URLs, preview endpoints/fallbacks, refresh settings and project overviews. Additional engineering notes and gallery data are retained for future editing but are not displayed on the project pages. The pages show only the overview and live application sections.
- `data/research.ts`: undergraduate research sections and MSc interests. Add the actual dataset reference, methodology and results from the report before claiming performance or findings.
- `data/skills.ts`: working toolkit and a separate currently-exploring list. Backend/database entries remain empty until confirmed.
- `components/sections/Hero.tsx`: a typographic introduction with a full-width headline and a responsive description/actions layout. The emblem, portrait frame, rings and decorative code block have been removed. The introduction remains readable without JavaScript.
- `components/sections/HeroRocket.tsx` and `lib/rocket-flight.ts`: one generated flight per page load, with a variable sequence of bends and full clockwise or anticlockwise circles, followed by an exit at the opposite edge. Mobile flights use 3–6 manoeuvres; desktop flights use 4–8, including 1–3 circles. Geometry, direction and count vary between loads. Session storage avoids repeating the preceding combination when available. Flights last roughly 7–16 seconds according to route length and include pause/resume controls. The introduction remains readable throughout. Reduced-motion preferences are respected, including changes during flight.
- `app/globals.css`: theme tokens, typography, responsive layouts and lightweight rocket animation. Native CSS motion paths animate the rocket without per-frame React updates.
- The engineering emblem SVG has been removed. The earlier Rick Sanchez image remains an unused local asset, excluded from Vercel deployment. Asset provenance is documented in `public/images/README.md`.
- `public/images/effects/`: unused rope and explosion assets retained from earlier design iterations. Neither is loaded by the portfolio. Generation prompts and asset details remain in `public/images/effects/README.md`.
- `components/sections/Contact.tsx`: matching email and X panels with descriptive labels, a shared icon treatment and an integrated copy-email button. The compact footer contains copyright and the closing statement.
- `components/ui/BirthdayCelebration.tsx`, `lib/birthday.ts` and `data/birthday.ts`: an annual January 3 celebration using `Africa/Lagos` time, independent of build dates. Floating and falling balloons loop throughout the day. Six larger floating cards rotate through 24 different wishes, with separate sequences preventing simultaneous duplicate messages; mobile shows two cards at staggered phases. Their DOM count stays fixed as text changes offscreen between cycles. Shared pause/resume and dismiss controls remain available, and animations pause in hidden tabs. The main card uses the original compact greeting and pause/dismiss layout, while floating wish cards remain larger. All cards use subtle neutral borders. The main card stays visible until dismissed or the date changes. Reduced-motion preferences show the main card without animated balloons or wishes. Open tabs check the date every 15 seconds and on focus; dismissal lasts across navigation until the page reloads. No backend or scheduled job is needed.

Project overviews distinguish the Nexus platform from the proposed direction of MedAtlas without claiming every feature is deployed. Project screenshots come from the actual deployments. Research results remain placeholders until verified information is supplied.

The root workspace had no application, existing profile or `AGENTS.md` when work began. The Next.js CLI subsequently generated the root `AGENTS.md`; it is retained. No backend folder was created or modified. This portfolio requires no backend changes: contact uses mailto, content lives in typed local data, and the CV opens the supplied Google Drive document in a new tab.

## Routes

`/`, `/about`, `/experience`, `/projects`, `/projects/nexus`, `/projects/medatlas`, `/research`, `/research/pollution-prediction-ann-svm`. Unknown routes return a custom 404. Also includes `/sitemap.xml`, `/robots.txt`, `/opengraph-image` and `/icon.svg`.

The hero’s **View CV** link opens the supplied DOCX in Google Drive using the same file ID, without owner/account or sharing-query parameters. It uses a normal external link with `noopener noreferrer`, not a forced download, proxy or copied document. Updates to the same Drive file require no website change. Google Drive controls visitor permissions; the portfolio does not enforce or bypass them.

## Vercel deployment

1. Import this directory as a Next.js project in Vercel.
2. Set `NEXT_PUBLIC_SITE_URL` to the real production HTTPS origin (no trailing slash). `.env.example` documents the variable; its example domain is deliberately ignored. On Vercel, the production project hostname is also supported as a fallback.
3. Build command: `npm run build`. Use the default Next.js output configuration.
4. Review personal profile values, check the CV sharing permissions and populate the remaining verified project/research content when ready.

Canonicals, Open Graph URLs, Person/WebSite structured data and the sitemap share the configured origin. Localhost and Vercel preview deployments are noindex; a configured HTTPS production origin enables indexing. Set the canonical production origin before building, since metadata and sitemap routes are prerendered. No domain, account or email is fabricated.

`.gitignore` excludes generated builds, test reports, caches, local environment files and workspace/editor settings. `.env.example` and `playwright.config.ts` also remain ignored at the owner’s request. `.vercelignore` handles source-deployment exclusions for tests, checks, local screenshot refresh scripts, documentation, screenshot provenance and retired artwork. These files remain available locally; development source can stay versioned while being excluded from Vercel uploads. Application source, active public assets, package manifests/lockfile and build configuration remain included. Production builds regenerate `next-env.d.ts` and install dependencies before compiling. No files are deleted by these rules.

Search copy is maintained in `data/seo.ts`. Samuel is the person’s name and WebHav0cx remains the site brand and alternate identity. Titles, descriptions, visible hero/skills/research copy and structured data cover React, Next.js, Vue.js, JavaScript, TypeScript, Tailwind CSS, frontend development, networking/security and ANN/SVM research. Confirmed tools and role competencies populate `Person.knowsAbout`; currently exploring technologies stay in the labelled learning section. Research interests are website topics and remain distinct from completed work. Project metadata does not assume a framework or backend stack. No keywords meta tag or hidden keyword block is added: Google does not use the keywords tag for ranking. Production indexing and ranking still require live verification.

## Automated project previews

Nexus uses `https://nexus-school-mangement-system.vercel.app/` and MedAtlas uses `https://medatlas-theta.vercel.app/`. Edit `deploymentUrl` and `preview` in `data/projects.ts` to change these sources or add another project. Both cards and case studies use these central values. Captures are of the public landing pages, not authenticated workspaces; text and illustrative figures inside those source pages are not independent portfolio claims.

Ready-to-use 1440 × 960 landing-page captures are included under `public/images/previews/`. Their source URLs, titles, dimensions, revision and actual capture timestamps are recorded in `manifest.json`. Refresh them automatically with the existing Playwright/Chrome tooling, using Node 24 as in this workspace:

```bash
npm run previews:refresh
npm run previews:refresh -- --project=nexus
npm run previews:refresh -- --if-stale
```

`--if-stale` skips snapshots whose source, revision, file and refresh interval are still current. `--strict` returns a failure exit code when a capture fails. Failed captures preserve the previous files. This command may be run in a deployment pipeline with Chrome available; the regular portfolio build never depends on browser downloads or external websites.

For automatic production captures, set `SCREENSHOTONE_ACCESS_KEY` in `.env.local` or Vercel’s server environment and redeploy. Do not prefix it with `NEXT_PUBLIC_`. The image endpoint uses [ScreenshotOne’s HTTPS API](https://screenshotone.com/docs/getting-started/) with the key in a server-only request header. Its binary response is cached; the API URL and key are never sent to the browser. `preview.refreshSeconds` defaults to 86400 (24 hours), and `preview.revision` changes both the image URL and upstream cache identity. Bump the revision and redeploy when a fresh capture is needed before the cache expires. ScreenshotOne’s cache TTL supports 14400–2592000 seconds; keep configured refresh intervals in that range. No screenshot-service key is required to use the included snapshots or browser refresh command.

`GET /api/project-preview/[slug]` accepts a configured slug and optional matching `v` revision only. It never accepts arbitrary target URLs. Without a key or after capture failure, it redirects to the local screenshot; image loading then has a separate local SVG fallback. `GET /api/project-preview/[slug]/status` checks availability and framing policy, follows only same-origin redirects, and returns no remote HTML or credentials. These handlers belong to the Next.js portfolio; no external backend service changes are required.

Live previews load only when a visitor requests them. Desktop uses a 1280 × 800 iframe viewport; mobile uses 390 × 780. The canvas scales to fit the portfolio without horizontal page overflow. The iframe is sandboxed, has a descriptive title and no-referrer policy, and keeps full-application links available. Loading indicators, timeouts, retry and blocked-embedding states preserve the saved screenshot. The browser enforces the deployed site’s final frame policy; cross-origin frame rendering cannot be inspected reliably by page JavaScript, so an open-in-new-tab option remains available even after its load event.

Preview-specific security checks:

```bash
npm run test:preview-security
```

## Browser verification

```bash
npm run build
npm run test:e2e
```

The Playwright suite starts the production server and checks all page routes, unknown-route 404s, metadata, internal destinations, sitemap, robots, sharing image, theme persistence, keyboard menu behaviour and reduced motion. Layout and axe accessibility checks cover 320px, 390px, 768px and 1440px in both themes on the homepage, both projects and research detail. Animation checks verify that the headline remains stationary throughout the rocket’s manoeuvres, that the rocket completes full circles smoothly, exits and stays hidden when scrolling. They also cover pause/resume, changed route combinations on refresh, natural playback and live reduced-motion changes. Preview checks cover actual snapshot endpoints, rejected URL overrides, user-loaded iframes, desktop/mobile sizing, blocked embeds, retry, image fallbacks and state reset between project routes. Contact checks verify the supplied links and clipboard copying.

The test server uses port 4173 so it does not conflict with the usual development server. Override it with `PORTFOLIO_TEST_PORT` when needed. The default browser path is `/usr/bin/google-chrome`. Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to an installed Chrome/Chromium executable on another machine. The browser test packages are development dependencies and are not shipped to visitors.

Verified on 30 December 2026: the production build, TypeScript check and ESLint pass. All 28 browser checks pass in Chrome, including the responsive/theme matrix with no axe violations in the tested views. Four additional URL and iframe-policy security checks pass. Actual Nexus and MedAtlas public landing pages were captured automatically, and both real live embeds were checked in desktop and mobile viewports. ScreenshotOne’s credentialed capture path requires a configured key and was not called without one. That verification predates the later hero and content changes; the current implementation requires fresh production/browser validation before launch.

Before public launch, replace editorial placeholders with verified content and manually review any new assets at mobile and desktop widths. Lighthouse scores depend on the final hosting environment and supplied media; none are claimed here.
