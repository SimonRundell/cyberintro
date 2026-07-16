# Cybersecurity Essentials

> Version 0.3.1

An interactive cybersecurity course for Further Education students. Three lesson-length modules covering online safety, cyber threats, digital privacy and incident response — each with guided reading, per-section inline exercises and a graded quiz. Students who pass all three modules receive a downloadable PDF certificate of completion.

---

## Changelog

### v0.3.1 — 2026-07-16

- **"Continue to Quiz" buttons removed from exercises** — all seven interactive exercise components displayed a legacy "Continue to Quiz →" button left over from the old tab-based layout. Simple completion exercises (ThreatMatcher, PhishingSpotter, SocialPost, PasswordStrength) now auto-complete after 1.8 seconds and show a brief "Section complete — scroll down to continue" message. Review-screen exercises (UrlChecker, MalwareSorter, ScenarioResponse) keep their results display but the final button calls `onComplete` directly.

- **Module 2/3 code entry bypassed when arriving via "Go to Module N" button** — clicking "Go to Module 2" from the Module 1 completion screen was logging the student out before navigating, clearing `sessionStorage` and forcing re-entry of the code. Removed the `onLogout()` call from `handleNextModule` so the session persists across navigation.

- **Smart module redirect on code entry** — when a student enters their code on any module entry screen, the app now finds their first incomplete module and navigates there directly. All-complete students go straight to the certificate.

- **Score badge black rectangle on PDF certificate** — `html2canvas` could not resolve Tailwind's CSS custom property-based background colour, rendering the score badge as a solid black block. The badge now uses a transparent background with a navy border in explicit inline styles.

---

### v0.3.0 — 2026-07-14

- **Per-section learn and exercise layout** — replaced the old three-tab structure (Learn / Exercise / Quiz) with a single scrollable page. Each of the 26 sections has its learn content followed immediately by either an interactive exercise (on the seven key sections) or a 3-question inline quick-check quiz (on the remaining 19 sections). The module quiz remains at the bottom, unlocked after all sections are completed.

- **Inline quick-check quizzes** — 19 sections now include a `quickCheck` array of 3 MCQ questions each. Questions are presented one at a time with immediate feedback; completing all questions silently marks the section done.

- **Interactive exercises moved inline** — the seven interactive exercise components are now embedded directly below the most relevant section's learn content rather than in a separate tab.

- **Section completion tracking** — `ModulePage` tracks completed sections in a `Set`. A green border and tick appear on each completed section; the module quiz card is locked until all sections are done.

- **PDF certificate download** — replaced `window.print()` with a direct PDF download using `html2canvas` and `jsPDF`. The certificate renders as A5 landscape (210 mm × 148 mm) without opening the browser print dialog. The `@page` CSS rule is updated to match.

---

### v0.2.1 — 2026-06-29

- **Module state bleed between routes** — React was reusing the same `ModuleRoute` component instance when navigating between modules, causing state from the previous module to persist. Fixed by adding `key` props to each route element, forcing a full remount on navigation.

- **API calls silently failing on Vite dev server** — `public/.config.json` used a relative `apiBase` of `"/api"`, which resolved to the Vite dev server port rather than Laragon. Changed to the full URL `http://localhost/api`.

- **"Generate a different code" button missing on refresh** — the button was gated on `!studentCode`, so a restored session code would hide it. Fixed by always using the locally generated `pendingCode` on the Module 1 entry screen.

---

### v0.2.0 — 2026-06-29

- **Breaking: seven modules replaced by three.** The original seven topic areas have been reorganised into three longer modules. Course progress stored in the database from v0.1.x is incompatible with this release.

- **Lesson-based module structure.** Content from the original seven modules has been combined into three lesson-sized units:

  | New module | Title | Source content |
  | --- | --- | --- |
  | 1 | Introduction to Cybersecurity | Original modules 1 (Threats) + 2 (Passwords & 2FA) |
  | 2 | Attacks & Social Engineering | Original modules 3 (Phishing/Smishing/Vishing) + 5 (Malware) |
  | 3 | Staying Safe Online | Original modules 6 (Digital Footprint) + 4 (Safe Browsing) + 7 (Incident Response) |

- **Separate shareable links per module.** Each module has its own URL (`/#/module1`, `/#/module2`, `/#/module3`) delivered to students by the teacher at the start of the appropriate lesson.

- **Auto-generated student code.** A random 6-digit numeric code is generated when a student lands on Module 1 for the first time. Students write this into their booklet; it is required to access Modules 2 and 3 in subsequent lessons.

- **Prerequisite enforcement.** Entering a code on the Module 2 or Module 3 entry screen checks whether the preceding module was passed. Access is denied with a clear message if it was not.

- **Module completion screen.** After passing the quiz for Module 1 or Module 2, students see a dedicated screen displaying their code prominently before they move on.

- **Hash-based routing via React Router.** Navigation uses `HashRouter`, giving each module a stable URL that works with any static web host without additional server configuration.

- **Raised pass mark.** The quiz pass mark has been raised from 60% to **5 out of 6 (83%)**.

- **Removed: embedded video player** — the `VideoPlayer` component has been removed. Videos are now used as teacher-delivered input rather than embedded in student-facing material.

- **Removed: module overview landing page** — replaced by per-module entry screens.

---

### v0.1.2 — 2026-06-18

- **Video player** — new `VideoPlayer` component renders an inline HTML5 player per learning section with SRT subtitle support.
- **Anonymous progress tracking** — student codes are created automatically on first use via PHP/MySQL backend.
- **Returning student confirmation screen** — shows current module and last-access timestamp before continuing.
- **Runtime config** — `public/.config.json` is fetched at startup so the API base URL can be changed per deployment without rebuilding.
- Fix: `save.php` HTTP 500 caused by parameter-order mismatch and deprecated `VALUES()` function in `ON DUPLICATE KEY UPDATE`.
- Fix: JavaScript ISO 8601 datetime format rejected by MySQL; now converted with `strtotime()` before writing.
- Fix: `completeModule` loss of `exerciseDone` flag caused by overwriting instead of spreading the module object.

---

### v0.1.1 — 2026-06-17

- Fix: module navigation — "Complete Module & Continue" now correctly navigates to the next module's Learn tab.
- Fix: PasswordStrength example passphrase now scores "Strong" so the completion trigger fires correctly.
- PhishingSpotter — three decoy elements added; dashed amber underline giveaway removed.
- MalwareSorter — answer options independently shuffled per card on mount.
- SocialPost — three decoy segments added; dashed amber underline giveaway removed.

---

## Features

- **3 lesson-length modules** — each designed to fit a 30-minute student activity slot
- **Separate lesson links** — teacher shares `/#/module1`, `/#/module2`, `/#/module3` at the start of each lesson
- **Student code system** — a 6-digit code generated at Module 1 is carried through all three lessons
- **Smart progression** — entering a code on any module entry screen jumps the student directly to their first incomplete module
- **Gated progression** — each module quiz must be passed (5/6, 83%) before the next module is accessible
- **Per-section inline exercises** — 7 interactive components and 19 quick-check quizzes embedded directly below the relevant content
- **Question-by-question quiz feedback** — correct/incorrect explanation shown immediately; unlimited retries
- **PDF certificate download** — A5 landscape PDF generated client-side; records name, date, per-module scores and overall percentage
- **Persistent progress** — saved to MySQL via PHP REST API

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

Run `api/schema.sql` against your MySQL database to create the `students` table, then update the credentials in `api/db.php`.

---

## Running

| Command | Effect |
| --- | --- |
| `npm run dev` | Development server at `http://localhost:5173` with hot-module reload |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the production build locally |

---

## Module Links

Each lesson has its own entry URL. Share the appropriate link at the start of each lesson:

| Lesson | URL |
| --- | --- |
| Lesson 1 | `https://your-domain.example/#/module1` |
| Lesson 2 | `https://your-domain.example/#/module2` |
| Lesson 3 | `https://your-domain.example/#/module3` |

Students must enter their 6-digit code to access Modules 2 and 3. If they arrive via the "Go to Module N" button at the end of the previous module, the code is carried automatically and the entry screen is skipped.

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
│   │   ├── Layout.jsx              # Sticky header shown during a module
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
│   │   ├── ModulePage.jsx          # Per-section scrollable layout with inline exercises
│   │   └── CertificatePage.jsx     # Completion certificate with PDF download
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

#### Module 1

1. On mount, a 6-digit code is generated and the student's record is created in the database.
2. The code is displayed prominently: "Write this in your booklet now."
3. The student clicks "Start Module 1" to begin. Their `startDate` is recorded.
4. On returning (same browser session), the code is restored from `sessionStorage` and the student continues where they left off.

#### Modules 2 and 3

1. If the student arrives via the "Go to Module N" button, their code persists in `sessionStorage` and the entry screen is skipped entirely.
2. If they arrive via a direct link, they enter their 6-digit code. The app then finds their first incomplete module and navigates there automatically — entering a code on the wrong module page still takes them to the right place.
3. If the preceding module has not been passed, access is denied with a clear message.

### Section Completion and Exercise Layout

Each section renders its learn content followed by either an `exercise` (an interactive component) or a `quickCheck` (an inline 3-question MCQ). Completing either marks the section done. The module quiz at the bottom is locked until all sections are complete.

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

### Adding a section quick-check

```js
quickCheck: [
  {
    question: "Question text?",
    options: ["Option A", "Option B", "Option C", "Option D"],
    correct: 0,
    explanation: "Why this answer is correct."
  }
]
```

### Adding a new exercise type

1. Create `src/components/exercises/MyExercise.jsx`. It must accept `{ data, onComplete }` props and call `onComplete()` when the student finishes.
2. Import it in `ModulePage.jsx` and add it to the `EXERCISE_MAP` object.
3. Add an `exercise: { type: 'MyExercise', ... }` field to the relevant section in `courseData.js`.

### Changing the pass mark

In `src/hooks/useProgress.js`, update the threshold in `completeModule`:

```js
const passed = score / total >= 5 / 6;   // change to e.g. 0.6 for 60%
```

---

## Deployment

```bash
npm run build
```

Copy `dist/` to your web server. The PHP API files in `api/` must be served from the same domain (or configure CORS in `api/cors.php`).

| Method | Notes |
| --- | --- |
| **Apache** | Copy `dist/` to document root; `api/.htaccess` handles routing |
| **nginx** | Add a `location /api/` block proxying to PHP-FPM |
| **GitHub Pages / Netlify** | Frontend only — no PHP support; progress will not persist |

> **Images:** Module hero images are fetched from [Unsplash](https://unsplash.com/) over CDN. The CSS gradient defined per module in `courseData.js` is shown as a fallback when offline.

---

## Tech Stack

| Tool | Version | Purpose |
| --- | --- | --- |
| [React](https://react.dev/) | 19 | UI components |
| [React Router](https://reactrouter.com/) | 7 | Hash-based client routing |
| [Vite](https://vitejs.dev/) | 8 | Build tool and dev server |
| [Tailwind CSS](https://tailwindcss.com/) | 3 | Utility-first styling |
| [Axios](https://axios-http.com/) | 1 | HTTP client for the PHP API |
| [html2canvas](https://html2canvas.hertzen.com/) | 1 | Certificate DOM-to-canvas rendering |
| [jsPDF](https://github.com/parallax/jsPDF) | 4 | PDF generation and download |
| PHP | 7.4+ | REST API backend |
| MySQL / MariaDB | — | Progress persistence |

---

## Licence

Released under [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0)](https://creativecommons.org/licenses/by-nc-sa/4.0/).

You are free to share and adapt this material for non-commercial educational purposes, provided you give appropriate credit and distribute any adaptations under the same licence.
