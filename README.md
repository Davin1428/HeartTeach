# HeartTeach

**Learn. Practice. Teach From the Heart.**

HeartTeach is a free, independent, mobile-first web app for practicing Bible teaching and
privately planning your ministry. It is a personal project shared free with friends.

> HeartTeach is not an official app of Jehovah's Witnesses and is not affiliated with or
> endorsed by JW.org or JW Library. It links to official resources instead of copying them.

## Status

| Phase | What | Status |
| --- | --- | --- |
| 0. Setup | Repository, tooling, theme tokens, routes, README | Done |
| 1. Visual shell | Home plus seven navigable placeholder screens | Done |
| 2. Learning core | Scripture Connections, Scripture Recall, Put It Into Words | Done (references pending review) |
| 3. Conversation Studio | Scripted practice scenarios and reflection | Not started |
| 4. Personal area | Private, device-only ministry records and goals | Not started |
| 5. Accounts (optional) | Secure login and synced private data | Not started |
| 6. Polish and share | Accessibility, performance, installable app (PWA), QA | Not started |

## Cost

Everything here is free. There are no paid services, accounts, API keys, analytics or ads.
The font (Nunito) is bundled with the app, so no request goes to Google Fonts.

## Run it on your computer

You need [Node.js](https://nodejs.org/) version 22 (LTS) or newer.

```bash
git clone https://github.com/Davin1428/HeartTeach.git
cd HeartTeach
npm install
npm run dev
```

Open the address it prints (usually http://localhost:5173). To try it on your phone on the
same Wi-Fi, run `npm run dev -- --host` and open the "Network" address on the phone.

### Useful commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the app with live reload |
| `npm test` | Runs the automated tests |
| `npm run lint` | Checks the code for common mistakes |
| `npm run build` | Type-checks and builds the site into `dist/` |
| `npm run preview` | Serves the built `dist/` folder locally |
| `npm run check` | Lint, test and build in one go (run before every commit) |

## Put it online for free

The app is a static site: `npm run build` makes a `dist/` folder that any static host can
serve. Both options below have free plans that work with a private GitHub repository. Check
their current free-plan limits when you sign up; a small app like this is far below them.

### Option A: Cloudflare Pages (recommended)

1. Sign in at https://dash.cloudflare.com (free account).
2. Go to **Workers & Pages → Create → Pages → Connect to Git**, and pick `Davin1428/HeartTeach`.
3. Set **Framework preset** to `Vite` (or `None`), **Build command** to `npm run build`, and
   **Build output directory** to `dist`.
4. Under **Environment variables**, add `NODE_VERSION` = `22`.
5. Click **Save and Deploy**. You get a free `*.pages.dev` address. Every push to `main`
   redeploys automatically, and pull requests get preview links.

Cloudflare Pages already sends unknown paths (like `/growth`) to the app, so refreshing a
page works without extra settings.

If you deploy with the newer **Workers** flow (`npx wrangler deploy`) instead of Pages, open a
page such as `/learn/scripture-connections` on the live site and press refresh. If you get a
"not found" page, the Worker needs single-page-app mode turned on for its static assets.

### Option B: Netlify

1. Sign in at https://app.netlify.com (free account).
2. **Add new site → Import an existing project → GitHub**, and pick `Davin1428/HeartTeach`.
3. Netlify reads `netlify.toml` from this repo, so the build settings fill in by themselves.
4. Click **Deploy**. You get a free `*.netlify.app` address.

## Project structure

```
public/                    Favicons (cut from the approved logo)
src/
  assets/                  Approved logo, logo mark and Home illustration
  components/              AppShell, Header, BottomNav, FeatureCard, SourceLink, ...
  config/features.ts       The seven destinations: titles, paths, colors, planned items
  data/sourceRegistry.ts   Editorial registry of scripture references and JW.org links
  data/todaysFocus.ts      Home screen copy and the rotating teaching challenge
  data/topics.ts           Bible topics: original summaries, references, teaching aims
  data/scripture.ts        Bible book names and the JW.org link pattern
  services/                Device-only storage, practice progress, recall question sets
  screens/                 One file per screen
  styles/app.css           Layout and component styles
  theme/tokens.css         Brand colors, type, spacing (blueprint section 2)
  routes.tsx               All routes
  test/                    Automated tests
```

### Screens and addresses

| Screen | Address | Bottom tab |
| --- | --- | --- |
| Home / Today's Focus | `/` | Home |
| Learn (hub for the four practice tools) | `/learn` | Learn |
| Conversation Studio | `/learn/conversation-studio` | Learn |
| Scripture Connections | `/learn/scripture-connections` | Learn |
| A topic page | `/learn/scripture-connections/<topic-id>` | Learn |
| Scripture Recall | `/learn/scripture-recall` | Learn |
| Put It Into Words | `/learn/put-it-into-words` | Learn |
| My Ministry Space | `/ministry` | My Ministry |
| My Growth Journey | `/growth` | Growth |
| More (about, privacy, disclaimer) | `/more` | More |

The bottom bar has five items, as the blueprint suggests, so seven icons are never squeezed
onto a small phone. All seven destinations are on Home as launch cards.

## Content rules

- Every scripture reference or JW.org link goes in `src/data/sourceRegistry.ts`.
- An entry shows as checked only when `reviewStatus` is `"verified"` and it has a URL.
  Anything else shows a **Pending review** label, or is hidden.
- Never copy Bible text, publication text or official artwork into the app. Link to JW.org.
- My Growth Journey has no levels, caps, rankings or overall percentages.
- Personal ministry records stay on the device and never go into analytics, links or AI.

## What works in Phase 2

- **Scripture Connections:** search, category filters and nine topics. Each topic page has a
  short original summary, key scriptures with "Open on JW.org" links, a teaching aim, a
  conversation question, and links to practice it or go to the next topic.
- **Scripture Recall:** two matching games (topic to scripture, scripture to topic) in sets of
  five, with feedback and a JW.org link after each answer, plus "Review missed". It counts only
  finished sets, saved on this device.
- **Put It Into Words:** pick a question and a scripture, explain it in your own words, add a
  follow-up question, tick a self-review checklist, use an optional 60-second timer, and see a
  sample approach. Attempts can be saved, edited and deleted, and stay on this device only.

All references are marked **Pending review** until checked. See
[docs/REFERENCE_REVIEW.md](docs/REFERENCE_REVIEW.md) for the checklist.

## Items flagged for Davin

**Phase 2 references:** check the 20 references and links in
[docs/REFERENCE_REVIEW.md](docs/REFERENCE_REVIEW.md).

1. **Daily Thought (Psalm 37:29)** is taken from the Home mockup and marked *Pending review*.
   It has no link yet. Once you confirm the reference and its JW.org page, fill in `jwOrgUrl`,
   `checkedOn`, `checkedBy` and set `reviewStatus: 'verified'` in `src/data/sourceRegistry.ts`.
2. **Love People—Make Disciples link** comes from blueprint Appendix B. Open it once to confirm
   it works, then mark it verified the same way.
3. **Home illustration** is cropped from the approved Home mockup, because no separate image
   was supplied. A clean copy of the illustration (without the logo or phone status bar) would
   look sharper. Replace `src/assets/home-hero.webp` with it.
4. **Teaching challenges** in `src/data/todaysFocus.ts` are original practice questions. Please
   read them over.
5. The logo and mockups say they were made with Microsoft Copilot. Check you are comfortable
   with the image terms before sharing widely.
