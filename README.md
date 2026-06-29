# Cybersecurity Essentials

> Version 0.2.1

An interactive cybersecurity course for Further Education students. Three lesson-length modules covering online safety, cyber threats, digital privacy and incident response — each with guided reading, chained interactive exercises and a graded quiz. Students who pass all three modules receive a printable certificate of completion.

---

## Changelog

### v0.2.1 — 2026-06-29

#### Bug fixes

- **Module state bleed between routes** — React was reusing the same `ModuleRoute` component instance when navigating between modules, causing state from the previous module (including `view='complete'`) to persist into the next. Fixed by adding `key` props to each route element, forcing a full remount on navigation.

- **API calls silently failing on Vite dev server** — `public/.config.json` used a relative `apiBase` of `"/api"`. When the app runs on the Vite dev server (`localhost:5173`), relative URLs resolve to the dev server's own port rather than Laragon, so every load and save request failed without error. Changed to the full URL `http://localhost/api` so API calls reach Laragon regardless of which port the frontend is served from.

- **Forced logout between modules** — navigating from a module completion screen to the next module now calls `logout()` before the route change. This clears `sessionStorage` so the next module always performs a fresh database load, preventing stale progress from a previous session from bypassing prerequisite checks.

- **"Generate a different code" button missing on refresh** — the button was gated on `!studentCode`. If a browser session had a previous code stored, `useProgress` would restore it on mount and set `studentCode`, hiding the button and displaying the old code even though the student had not yet started. Fixed by removing the gate: the code display and generate button on the Module 1 entry screen now always use the locally generated `pendingCode`, which is generated fresh on each component mount. `useProgress` remains the sole owner of the session code.

- **Bad `apiBase` in README example** — the installation guide showed `{ "apiBase": "/api" }`, which does not work with the Vite dev server. Updated to show the correct full-URL form.

---

### v0.2.0 — 2026-06-29

This release restructures the course from seven self-directed modules into three lesson-length modules designed to be used one per lesson under teacher supervision. Access to each module is controlled by a shared link and a student-held code, preventing students from skipping ahead between lessons.

#### Breaking changes

- **Seven modules replaced by three.** The original seven topic areas have been reorganised into three longer modules. Course progress stored in the database from v0.1.x is incompatible with this release.

#### New features

- **Lesson-based module structure.** Content from the original seven modules has been combined into three lesson-sized units:

  | New module | Title | Source content |
  |---|---|---|
  | 1 | Introduction to Cybersecurity | Original modules 1 (Threats) + 2 (Passwords & 2FA) |
  | 2 | Attacks & Social Engineering | Original modules 3 (Phishing/Smishing/Vishing) + 5 (Malware) |
  | 3 | Staying Safe Online | Original modules 6 (Digital Footprint) + 4 (Safe Browsing) + 7 (Incident Response) |

- **Separate shareable links per module.** Each module has its own URL (`/#/module1`, `/#/module2`, `/#/module3`) delivered to students by the teacher at the start of the appropriate lesson. Navigating directly to a later module without a valid code is blocked.

- **Auto-generated student code.** When a student lands on Module 1 for the first time, a random 6-digit numeric code is generated and displayed prominently on screen. Students write this into their booklet. The same code is required to access Modules 2 and 3 in subsequent lessons.

- **Prerequisite enforcement.** Entering a code on the Module 2 or Module 3 entry screen checks the database record for that code. If the preceding module has not been passed, access is denied with a clear message. This prevents students from jumping ahead even if they obtain a later module's link early.

- **Module completion screen.** After passing the quiz for Module 1 or Module 2, students see a dedicated completion screen that displays their code prominently — prompting them to record it before the lesson ends. Module 3 completion proceeds directly to the certificate.

- **Chained exercises.** Each new module includes all interactive exercises from its constituent original modules, presented in sequence. Students must complete Exercise 1 before Exercise 2 becomes available, and must complete all exercises before the quiz tab unlocks. A progress bar above the exercise panel shows which exercise they are on.

- **Hash-based routing via React Router.** Navigation now uses `HashRouter` from `react-router-dom`, giving each module a stable URL (`/#/module1` etc.) that works with any static web host or local file server without additional server configuration.

- **Raised pass mark.** The quiz pass mark has been raised from 60% to **5 out of 6 (83%)**. Each module quiz contains 6 questions selected from the original question pools for the constituent topic areas.

#### Removed

- **Embedded video player.** The `VideoPlayer` component and all `video`, `videoSub`, and `videoTitle` fields have been removed from course content. Videos are now used as teacher-delivered input at the start of each lesson rather than embedded in the student-facing material.

- **Module overview landing page.** The original landing page showing all seven module cards has been replaced by per-module entry screens.

---

### v0.1.2 — 2026-06-18

#### New features

- **Video player** — new `VideoPlayer` component renders an inline HTML5 player per learning section. SRT subtitle files are supported via a `<track>` element.

- **Section layout with video** — when a section defines a `video` field, the player appears at the top and the reading paragraphs collapse into a "More info..." accordion beneath it.

- **Anonymous progress tracking via PHP/MySQL backend** — student codes are created automatically on first use; no pre-seeding required. Progress survives clearing the browser cache.

- **Returning student confirmation screen** — a returning code shows the student's current module and last-access timestamp before continuing.

- **Runtime config** — `public/.config.json` is fetched at startup so the API base URL can be changed per deployment without rebuilding.

#### Fixes

- `save.php` — fixed HTTP 500 caused by parameter-order mismatch in the prepared statement and use of the deprecated `VALUES()` function in `ON DUPLICATE KEY UPDATE`.
- `save.php` — JavaScript ISO 8601 datetime format rejected by MySQL; now converted with `strtotime()` before writing.
- `completeModule` — fixed loss of `exerciseDone` flag caused by overwriting the module object instead of spreading it.

---

### v0.1.1 — 2026-06-17

#### Bug fixes

- **Module navigation** — "Complete Module & Continue" now correctly navigates to the next module's Learn tab. Fixed by adding `key={currentModuleId}` to `ModulePage` to force a clean mount on every module change.
- **PasswordStrength exercise** — example passphrase now scores "Strong" so the completion button appears. Simplified from a two-step to a single-step completion flow.

#### Improvements

- **PhishingSpotter** — three decoy elements added; dashed amber underline giveaway removed.
- **MalwareSorter** — answer options independently shuffled per card on mount.
- **SocialPost** — three decoy segments added; dashed amber underline giveaway removed.

---

## Features

- **3 lesson-length modules** — each designed to fit a 30-minute student activity slot
- **Separate lesson links** — teacher shares `/#/module1`, `/#/module2`, `/#/module3` at the start of each lesson
- **Student code system** — a 6-digit code generated at Module 1 is carried through all three lessons; the database record is keyed to it
- **Gated progression** — each module quiz must be passed (5/6, 83%) before the next lesson's module can be accessed
- **Chained interactive exercises** — two exercises per module (three in Module 3), completed in sequence before the quiz unlocks
- **Question-by-question quiz feedback** — correct/incorrect explanation shown immediately; unlimited retries
- **Printable/PDF certificate** — records student name, completion date, per-module scores and overall percentage
- **Persistent progress** — saved to MySQL via PHP REST API; students can return to a module and continue mid-session

---

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- A web server running PHP 7.4+ with MySQL/MariaDB for the progress API

---

## Installation

```bash
cd cyber-intro
npm install
```

Configure the API base URL by editing `public/.config.json`. Use the full URL so API calls reach your PHP server regardless of which port the frontend is served from:

```json
{ "apiBase": "http://localhost/api" }
```

Change the host and path to match your production server when deploying.

Run `api/schema.sql` against your MySQL database to create the `students` table, then update the credentials in `api/db.php`.

---

## Running

| Command | Effect |
|---|---|
| `npm run dev` | Development server at `http://localhost:5173` with hot-module reload |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the production build locally |

---

## Module Links

Each lesson has its own entry URL. Share the appropriate link at the start of each lesson:

| Lesson | URL |
|---|---|
| Lesson 1 | `https://your-domain.example/#/module1` |
| Lesson 2 | `https://your-domain.example/#/module2` |
| Lesson 3 | `https://your-domain.example/#/module3` |

Students must enter their 6-digit code (from their booklet) to access Modules 2 and 3. The database is checked to confirm the preceding module was passed before access is granted.

---

## Project Structure

```text
cyber-intro/
├── public/
│   └── .config.json                # Runtime API base URL
├── api/
│   ├── schema.sql                  # MySQL table definition
│   ├── load.php                    # GET  /api/load.php?code= — fetch or create student record
│   ├── save.php                    # POST /api/save.php       — upsert progress JSON
│   ├── db.php                      # PDO connection
│   └── .htaccess                   # Apache routing
├── src/
│   ├── data/
│   │   └── courseData.js           # All module content, exercises and quiz questions
│   ├── hooks/
│   │   └── useProgress.js          # Progress state, API sync, code generation
│   ├── components/
│   │   ├── Layout.jsx              # Sticky header and footer shown during a module
│   │   ├── InfoBox.jsx             # Tip / Warning / Fact callout box
│   │   ├── ExpandablePanel.jsx     # "Dig Deeper" collapsible panel
│   │   └── exercises/
│   │       ├── ThreatMatcher.jsx   # Click-to-match threats and descriptions
│   │       ├── PasswordStrength.jsx # Live password strength meter
│   │       ├── PhishingSpotter.jsx  # Click red flags in a fake email
│   │       ├── UrlChecker.jsx      # Safe/suspicious URL classifier
│   │       ├── MalwareSorter.jsx   # Identify malware type from description
│   │       ├── SocialPost.jsx      # Spot overshares in a fake social post
│   │       └── ScenarioResponse.jsx # Step-through incident-response scenario
│   ├── pages/
│   │   ├── ModulePage.jsx          # Three-tab module view (Learn / Exercise / Quiz)
│   │   └── CertificatePage.jsx     # Completion certificate with print / PDF export
│   ├── App.jsx                     # Root — HashRouter, per-module routes, entry screens
│   ├── main.jsx                    # React entry point
│   └── index.css                   # Tailwind directives + print CSS
├── index.html
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## Architecture

### Routing

Navigation uses `HashRouter` from `react-router-dom`. Hash-based routes (`/#/module1` etc.) work with any static file server and require no server-side configuration. Navigating to `/` redirects to `/#/module1`.

### Module Entry Flow

**Module 1**

1. On mount, a 6-digit code is generated and the student's record is created in the database immediately.
2. The code is displayed prominently: "Write this in your booklet now."
3. The student clicks "Start Module 1" to begin. Their `startDate` is recorded.
4. On returning (same browser session), the code is restored from `sessionStorage` and the student continues where they left off.

**Modules 2 and 3**

1. The student enters their 6-digit code from their booklet.
2. The database record is fetched and the preceding module's `passed` flag is checked.
3. If the preceding module was not passed, access is denied with an explanatory message.
4. If it was passed, the student proceeds directly to the module content.

### Exercise Chaining

Each module defines an `exercises` array. Within the Exercise tab, exercises are presented one at a time in order. Completing an exercise advances to the next one; completing the last exercise unlocks the Quiz tab.

### Pass Mark

The pass mark is **5 out of 6 (83%)**, enforced in `useProgress.completeModule`. Students may retry a failed quiz without limit.

### Progress Schema

Progress is stored as JSON in the `students` MySQL table:

```json
{
  "startDate": "2026-06-29T09:00:00.000Z",
  "modules": {
    "1": { "exerciseDone": true, "completed": true, "quizScore": 6, "quizTotal": 6, "passed": true },
    "2": { "exerciseDone": false, "completed": false, "quizScore": null, "quizTotal": null, "passed": false },
    "3": { "exerciseDone": false, "completed": false, "quizScore": null, "quizTotal": null, "passed": false }
  }
}
```

---

## Editing Content

All course content lives in **`src/data/courseData.js`** as the exported `MODULES` array.

### Modifying a quiz question

```js
{
  id: 3,
  question: "Your revised question text?",
  options: ["Option A", "Option B", "Option C", "Option D"],
  correct: 1,          // zero-based index of the correct answer
  explanation: "Explanation shown to students after they answer."
}
```

### Adding a content section

```js
{
  id: "m1-s8",                          // must be unique across all sections
  heading: "New Section Title",
  paragraphs: ["Paragraph one.", "Paragraph two."],
  keyPoints: ["Point A", "Point B"],
  infoBox: { type: "tip", content: "Optional callout text." },
  deeperLearning: {
    title: "Panel heading",
    content: "Extended explanation.",
    link: "https://example.com"
  }
}
```

### Changing the pass mark

In `src/hooks/useProgress.js`, update the threshold in `completeModule`:

```js
const passed = score / total >= 5 / 6;   // change to e.g. 0.6 for 60%
```

Also update the text in `ModulePage.jsx` where the pass requirement is displayed to students.

### Adding a new exercise type

1. Create `src/components/exercises/MyExercise.jsx`. It must accept `{ data, onComplete }` props and call `onComplete()` when the student finishes.
2. Import it in `ModulePage.jsx` and add it to the `EXERCISE_MAP` object.
3. Add an entry to the relevant module's `exercises` array in `courseData.js`.

---

## Deployment

```bash
npm run build
```

Copy `dist/` to your web server. The PHP API files in `api/` must be served from the same domain (or configure CORS in `api/config.php`).

| Method | Notes |
|---|---|
| **Apache** | Copy `dist/` to document root; `api/.htaccess` handles routing |
| **nginx** | Add a `location /api/` block proxying to PHP-FPM |
| **GitHub Pages / Netlify** | Frontend only — no PHP support; progress will not persist |

> **Images:** Module hero images are fetched from [Unsplash](https://unsplash.com/) over CDN. The CSS gradient defined per module in `courseData.js` is shown as a fallback when offline.

---

## Tech Stack

| Tool | Version | Purpose |
|---|---|---|
| [React](https://react.dev/) | 19 | UI components |
| [React Router](https://reactrouter.com/) | 7 | Hash-based client routing |
| [Vite](https://vitejs.dev/) | 8 | Build tool and dev server |
| [Tailwind CSS](https://tailwindcss.com/) | 3 | Utility-first styling |
| [Axios](https://axios-http.com/) | 1 | HTTP client for the PHP API |
| PHP | 7.4+ | REST API backend |
| MySQL / MariaDB | — | Progress persistence |

---

## Licence

Released under [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0)](https://creativecommons.org/licenses/by-nc-sa/4.0/).

You are free to share and adapt this material for non-commercial educational purposes, provided you give appropriate credit and distribute any adaptations under the same licence.
