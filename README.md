# AI Orientation — B.Tech First-Year Portal

An interactive, GitHub Pages–ready website that introduces first-year B.Tech
students to Generative AI tools, orients them to college/department/course
life, and gives them a first-year survival guide, resource hub, and roadmap —
all in one static site with no backend required.

> **Nothing in this repository is real college data.** Every college,
> department, and faculty detail is a clearly labeled placeholder. Search the
> codebase for `PlaceholderBadge` and `— placeholder` before you publish, and
> replace it with your institution's real information.

---

## 1. Tech stack

- **React 18** + **Vite** — fast dev server, simple static build
- **React Router** (`HashRouter`) — client-side routing that works on GitHub
  Pages with no server rewrites needed
- **Tailwind CSS** — utility-first styling, custom design tokens in
  `tailwind.config.js`
- Plain JavaScript (not TypeScript) and no UI component library, to keep the
  dependency list small and easy for a student team to read and maintain

No backend, no database, no paid API keys required.

---

## 2. Project structure

```
btech-ai-portal/
├── .github/workflows/deploy.yml   # GitHub Actions → GitHub Pages
├── public/
│   └── experiments/                # Drop experiment PDFs/PPTs here
├── src/
│   ├── main.jsx                    # App entry, HashRouter + providers
│   ├── App.jsx                     # Route definitions
│   ├── index.css                   # Design tokens, base styles
│   ├── context/ToastContext.jsx    # Toast notifications
│   ├── hooks/                      # useDarkMode, useLocalStorage, useReveal
│   ├── components/
│   │   ├── layout/                 # Navbar, Footer, Layout, DarkModeToggle...
│   │   ├── ui/                     # SectionHeading, PlaceholderBadge, Reveal...
│   │   ├── tools/                  # ToolCard, ToolFilters, ToolRecommenderQuiz
│   │   ├── guide/                  # SurvivalChecklist
│   │   ├── roadmap/                # Timeline
│   │   └── experiments/            # ExperimentCard
│   ├── data/                       # ← ALL editable content lives here
│   │   ├── collegeData.js
│   │   ├── departmentData.js
│   │   ├── courseData.js
│   │   ├── toolsData.js
│   │   ├── resourcesData.js
│   │   ├── roadmapData.js
│   │   ├── guideData.js
│   │   ├── experimentsData.js      # ← the 14 lab experiments
│   │   └── navData.js
│   └── pages/                      # One file per route
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

**Content is separated from UI on purpose.** You should rarely need to touch
a component to update text — edit the matching file in `src/data/` instead.

---

## 3. Getting started (local development)

Requires [Node.js](https://nodejs.org) 18+ and npm.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

Vite will print a local URL (typically `http://localhost:5173`). The dev
server hot-reloads as you edit files.

```bash
# Build a production bundle into /dist
npm run build

# Preview that production build locally
npm run preview
```

---

## 4. Deploying to GitHub Pages

### Option A — GitHub Actions (recommended, included)

This repo ships with `.github/workflows/deploy.yml`, which builds and
deploys automatically on every push to `main`.

1. Push this project to a GitHub repository.
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Push to `main` (or run the workflow manually from the **Actions** tab).
5. Your site will be live at `https://<your-username>.github.io/<repo-name>/`.

No repo-name configuration is needed in the code. `vite.config.js` uses a
**relative build base** (`base: './'`) and the app uses `HashRouter`
(routes look like `#/roadmap`), so the exact same build works whether it's
served at the root of a domain or from a GitHub Pages subpath — you don't
need to hardcode your repository name anywhere.

### Option B — Manual build + `gh-pages` branch

If you'd rather not use Actions:

```bash
npm run build
# then push the contents of /dist to a `gh-pages` branch,
# and point GitHub Pages at that branch in Settings → Pages.
```

### Why `HashRouter` instead of `BrowserRouter`?

GitHub Pages serves static files with no server-side rewrites. With a
"clean URL" router, visiting `/roadmap` directly (or refreshing the page)
would 404, because there's no server to redirect that request back to
`index.html`. `HashRouter` keeps all routing client-side (`/#/roadmap`), so
every route always resolves correctly — first load, direct links, and
refreshes alike. If you later add a custom domain and want clean URLs
instead, switch to `BrowserRouter`, set `base` in `vite.config.js` to your
path, and add a `404.html` that redirects to `index.html` (the standard
GitHub Pages SPA workaround).

---

## 5. Updating content

Everything in `src/data/` is a plain JS file exporting arrays/objects — edit
values directly, no build tooling required to understand the format.

| To change...                       | Edit...                        |
| ----------------------------------- | ------------------------------- |
| College name, mission, clubs, etc.  | `src/data/collegeData.js`       |
| Department info                     | `src/data/departmentData.js`    |
| Course/subjects/roadmap content     | `src/data/courseData.js`        |
| AI tools directory + recommender    | `src/data/toolsData.js`         |
| Resource hub links                  | `src/data/resourcesData.js`     |
| Do's/Don'ts + survival checklist    | `src/data/guideData.js`         |
| Semester & AI-learning roadmap      | `src/data/roadmapData.js`       |
| Lab experiments                     | `src/data/experimentsData.js`   |
| Nav bar / footer links              | `src/data/navData.js`           |

### Adding experiment resources (PPTs, PDFs, Google Drive links)

The Experiments page (`/#/experiments`) is built for exactly the workflow
you described — at least 14 experiments, with materials arriving over time:

1. Open `src/data/experimentsData.js`.
2. Fill in the real `title`, `subject`, and `objective` for an experiment.
3. Add its resources, either or both:
   - **Google Drive:** paste a "Anyone with the link" share URL into
     `resources.driveLink`.
   - **Bundled file:** drop the PDF/PPT into `public/experiments/` and set
     `resources.pdf` or `resources.ppt` to its path, e.g.
     `"/experiments/exp-03-manual.pdf"`.
4. Leave any field `null` if it's not ready — the page automatically shows
   a "Resources coming soon" badge instead of a broken link.

No component code needs to change for routine updates. If you end up with
more than 14 experiments, just add more objects to the array the same way.

---

## 6. Accessibility & performance notes

- Semantic HTML landmarks (`header`, `main`, `footer`), a "skip to content"
  link, and visible focus outlines throughout
- All interactive controls (filters, toggles, checkboxes) are real
  `<button>`/`<input>` elements, reachable and operable by keyboard
- Color is never the only signal — Do's/Don'ts also use check/×  icons,
  difficulty badges include text, etc.
- `prefers-reduced-motion` is respected globally — animations collapse to
  near-instant for anyone who has that OS setting on
- No large images, no icon font/library, no unnecessary dependencies — the
  whole UI icon set is hand-written inline SVG to keep the bundle light for
  students on ordinary mobile data

---

## 7. Assumptions made while building this

Per the brief's request to flag ambiguities: a few decisions were made
without being specified, and are easy to change if they don't fit:

- **JavaScript, not TypeScript** — keeps the codebase approachable for a
  student team to read and extend without a type-system learning curve.
- **`HashRouter`** over `BrowserRouter` — see the routing explanation above;
  this was chosen specifically to guarantee zero-config GitHub Pages
  compatibility regardless of repo name or custom domain.
- **No component library / icon package** — icons are inline SVG and colors
  are custom Tailwind tokens, to keep dependencies minimal per the brief's
  performance requirements.
- **Experiment count fixed at 14** by default, generated programmatically —
  add more by extending the array in `experimentsData.js`; nothing else
  needs to change.
- Where the brief allowed "real" resources (e.g. the Resources page's
  "Useful websites/YouTube/online courses"), a small set of genuinely real,
  well-known public resources (freeCodeCamp, NPTEL, Khan Academy, GitHub
  Docs, etc.) was included with real links, separate from the
  college-specific placeholders — flagged with `isPlaceholder: false` in
  `resourcesData.js` so it's easy to tell which is which.

---

## 8. Future improvements

Ideas worth exploring once real content is in place — none required for the
site to function today:

- Wire up real college/department/faculty data (replace every placeholder)
- A lightweight CMS or Google Sheets → JSON pipeline so non-developers can
  update experiments/resources without editing code
- Student authentication + a personal dashboard (would require a backend)
- Optional integration with a real AI API for an in-site Q&A assistant
- A searchable resource/notes upload system with admin moderation
- Anonymous feedback form for students to flag broken links or suggest tools
- Basic analytics (e.g. a privacy-respecting, cookie-free tool) to see which
  pages/tools students actually use
- Automated link-checking in CI to catch dead resource URLs over time

---

## 9. License / ownership

This is a student-maintained project template — add your own license and
attribution here once you fork/deploy it for your college or department.
