# Cybersecurity Essentials

> Version 0.1.2

An interactive, self-contained cybersecurity course for Year 9 students. Seven modules covering online safety, cyber threats, digital privacy and incident response — each with guided reading, an interactive exercise and a graded quiz. Students who pass all seven modules receive a printable certificate of completion.

---

## Changelog

### v0.1.2 — 2026-06-18

#### New features

- **Video player** — new `VideoPlayer` component (`src/components/VideoPlayer.jsx`) renders an inline HTML5 player per learning section. The player is visible immediately but does not autoplay; the student must click to start. SRT subtitle files are supported via a `<track>` element. Chrome and Firefox accept SRT directly; convert to WebVTT (`.vtt`) for Safari/Edge if needed.

- **Section layout with video** — when a section in `courseData.js` defines a `video` field, the player is shown at the top of that section and the reading paragraphs are moved into a collapsible "More info..." accordion beneath it. Key points, info boxes, and Dig Deeper panels remain visible alongside the player. Sections without a `video` field are unaffected.

- **`courseData.js` — video fields added to `Section` typedef** — sections now support three optional fields: `video` (MP4 filename in `public/video/`), `videoSub` (matching SRT filename), and `videoTitle` (caption displayed above the player). Module 1 sections include placeholder filenames as implementation examples.

  > **Note for implementers:** Video files are not included in this repository and must be recorded, commissioned, or sourced independently. Place MP4 files (and optional SRT subtitles) in `public/video/` and reference them by filename in `courseData.js`.

- **Anonymous progress tracking via PHP/MySQL backend** — student codes are now created automatically on first use; no pre-seeding of codes is required. The architecture has moved from localStorage to a PHP REST API backed by MySQL. Progress survives clearing the browser cache.

- **Returning student confirmation screen** — when a previously seen code is re-entered, the student is shown a summary (their code, their current module, and the date/time of last access) and can choose to proceed or enter a different code.

- **Progress saved at exercise and quiz completion** — exercise completion now records an `exerciseDone` flag per module in the database in addition to the existing save triggered by passing the quiz.

- **Runtime config** — `public/.config.json` is fetched at startup so the API base URL can be changed per deployment without rebuilding.

#### Fixes

- **`save.php` — HTTP 500 on every save** — two bugs fixed: a parameter-order mismatch in the prepared statement (progress JSON was being passed as the primary key), and use of the `VALUES()` function in `ON DUPLICATE KEY UPDATE` which is deprecated and removed in newer MySQL/MariaDB versions. Replaced with `INSERT IGNORE` + plain `UPDATE`.

- **`save.php` — ISO 8601 datetime rejected by MySQL** — JavaScript's `new Date().toISOString()` produces a format (`2026-06-18T16:52:31.433Z`) that MySQL `DATETIME` columns reject. `save.php` now converts the value with `date('Y-m-d H:i:s', strtotime(...))` before writing.

- **`completeModule` — lost `exerciseDone` flag** — the module state update was overwriting the whole module object rather than spreading existing fields, discarding the `exerciseDone` flag set earlier in the session. Fixed to spread `...p.modules[moduleId]` before applying quiz results.

---

### v0.1.1 — 2026-06-17

#### Bug fixes

- **Module navigation** (`App.jsx`) — "Complete Module & Continue" at the end of each quiz now correctly navigates to the next module's *Learn* tab. Previously, because `ModulePage` had no `key` prop, React reused the same component instance and the internal `step` state remained on `'quiz'`, opening the new module's quiz directly. Fixed by adding `key={currentModuleId}` to force a clean mount on every module change.

- **Password Strength exercise** (`PasswordStrength.jsx`) — Two fixes:
  - The example passphrase `coffee-purple-dragon-lamp` only scored **Good** (no uppercase or digits), so `foundStrong` was never set and the completion button never appeared. Replaced with `Coffee-Purple-Dragon-123` which scores **Strong**.
  - The two-step completion flow (first button set internal `done` state; a second screen then called `onComplete`) created a dead-end if the intermediate screen was missed. Simplified to a single button that calls `onComplete` directly.

#### Improvements

- **PhishingSpotter** (`PhishingSpotter.jsx` · `courseData.js`) — Three *decoy* elements added to the fake email: the send time, the body paragraph mentioning account suspension, and the "Security Team" sign-off. Clicking a decoy shows an amber "⚠️ Not quite —" panel explaining why it is not a genuine red flag, without counting toward the score. Also removed the dashed amber underline that pre-marked all issue elements on load, which was a significant giveaway.

- **MalwareSorter** (`MalwareSorter.jsx`) — Answer options for each description card are now independently shuffled on mount using Fisher-Yates, so the correct answer no longer always appears in the same position across all five cards.

- **SocialPost** (`SocialPost.jsx` · `courseData.js`) — The fake social-media post has been extended with three additional *decoy* segments: school year group ("Year 11 is SO exhausting"), a TV show preference, and an upcoming birthday. Each decoy shows the same amber corrective feedback pattern as PhishingSpotter when clicked. Also removed the dashed amber underline giveaway inherited from the original component.

---

## Features

- **7 sequential modules** — threat landscape · passwords & 2FA · phishing/smishing/vishing · safe browsing · malware · digital footprint · incident response
- **Gated progression** — every module quiz must be passed (≥ 60%) before the next unlocks
- **Unique interactive exercise per module** — matching game, live password strength meter, phishing-email spotter, URL classifier, malware sorter, social-post review, scenario walkthrough
- **Question-by-question quiz feedback** — correct/incorrect explanation shown immediately; unlimited retries
- **Printable/PDF certificate** — records student name, completion date, per-module scores and overall percentage
- **Persistent progress** — saved to `localStorage`; students can close the browser and resume where they left off
- **No backend required** — fully static; works from `file://` or any web host; no accounts, no API keys

---

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or later (includes npm)

---

## Installation

```bash
cd cyber-intro
npm install
```

---

## Running

| Command | Effect |
| ------- | ------ |
| `npm run dev` | Development server at `http://localhost:5173` with hot-module reload |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Preview the production build locally |

---

## Project Structure

```text
cyber-intro/
├── public/
├── src/
│   ├── data/
│   │   └── courseData.js           # All module content, exercises and quiz questions
│   ├── hooks/
│   │   └── useProgress.js          # localStorage progress management hook
│   ├── components/
│   │   ├── Layout.jsx              # App shell: sticky header, footer, overall progress bar
│   │   ├── InfoBox.jsx             # Tip / Warning / Fact callout box
│   │   ├── ExpandablePanel.jsx     # "Dig Deeper" collapsible section
│   │   └── exercises/
│   │       ├── ThreatMatcher.jsx   # Module 1 — click-to-match threats and descriptions
│   │       ├── PasswordStrength.jsx # Module 2 — live password strength meter
│   │       ├── PhishingSpotter.jsx  # Module 3 — click red flags in a fake email
│   │       ├── UrlChecker.jsx      # Module 4 — safe/suspicious URL classifier
│   │       ├── MalwareSorter.jsx   # Module 5 — identify malware type from description
│   │       ├── SocialPost.jsx      # Module 6 — spot overshares in a fake social post
│   │       └── ScenarioResponse.jsx # Module 7 — step-through incident-response scenario
│   ├── pages/
│   │   ├── Landing.jsx             # Home page / module overview
│   │   ├── ModulePage.jsx          # Three-tab module view (Learn / Exercise / Quiz)
│   │   └── CertificatePage.jsx     # Completion certificate with print / PDF export
│   ├── App.jsx                     # Root component — view routing via useState
│   ├── main.jsx                    # React entry point
│   └── index.css                   # Tailwind directives + print CSS
├── .claude/
│   └── launch.json                 # Preview server config for Claude Code
├── index.html
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## Architecture

### Navigation

Navigation is managed by a single `view` state string in `App.jsx` (`'landing'` | `'module'` | `'certificate'`). React Router is intentionally omitted so the built app runs correctly from `file://` URLs without needing a server to handle client-side routing.

### Progress & Persistence

All student progress is written to `localStorage` under the key `cyberEssentialsProgress`. No data leaves the device. The `useProgress` hook exposes typed helpers for reading and mutating progress, and syncs to `localStorage` automatically on every state change via a `useEffect`.

**localStorage schema:**

```json
{
  "firstName": "Alex",
  "fullName": "Alex Johnson",
  "startDate": "2025-09-01T09:00:00.000Z",
  "modules": {
    "1": { "completed": true,  "quizScore": 5, "quizTotal": 5, "passed": true },
    "2": { "completed": false, "quizScore": 3, "quizTotal": 6, "passed": false },
    "3": { "completed": false, "quizScore": null, "quizTotal": null, "passed": false }
  }
}
```

### Module Gating

Within a module, tabs are revealed progressively:

1. **Learn** — always accessible once the module is unlocked
2. **Exercise** — unlocked when the student clicks "I've read this" at the bottom of the Learn tab
3. **Quiz** — unlocked when the exercise calls `onComplete()`

A module itself is unlocked only if the previous module's `passed` flag is `true`. Module 1 is always unlocked.

### Pass Mark

The pass mark is **60%**, enforced in `useProgress.completeModule`. Students may retry a failed quiz without limit; the content and exercise tabs remain accessible for review between attempts.

### Certificate

The certificate is a styled React component rendered inside a print-region `div` (`id="certificate-print"`). The `@media print` CSS rule in `index.css` hides everything else and positions the certificate to fill the page. Students click **Print / Save as PDF** and choose "Save as PDF" in the browser's print dialogue — no JavaScript PDF library is required.

---

## Editing Content

All course content lives in **`src/data/courseData.js`** as the exported `MODULES` array. Each element follows the `Module` typedef documented at the top of that file.

### Modifying a quiz question

```js
// Inside the relevant module's quiz array:
{
  id: 3,
  question: "Your revised question text?",
  options: ["Option A", "Option B", "Option C", "Option D"],
  correct: 1,          // zero-based index of the correct answer
  explanation: "Explanation shown to students after they answer."
}
```

### Adding a new content section

```js
// Inside the relevant module's sections array:
{
  id: "s2-5",                          // must be unique across all sections
  heading: "New Section Title",
  paragraphs: ["Paragraph one.", "Paragraph two."],
  keyPoints: ["Point A", "Point B"],
  infoBox: { type: "tip", content: "Optional callout text." },  // optional
  deeperLearning: {                    // optional expandable panel
    title: "Panel heading",
    content: "Extended explanation for curious students.",
    link: "https://example.com"
  }
}
```

### Changing the pass mark

In `src/hooks/useProgress.js`, update the threshold in `completeModule`:

```js
const passed = (score / total) >= 0.6;   // change 0.6 for a different pass mark
```

### Adding a new exercise type

1. Create `src/components/exercises/MyExercise.jsx`. It must accept `{ data, onComplete }` props and call `onComplete()` when the student has finished.
2. Set the component name as a string in the module's `exercise.type` field in `courseData.js`.
3. Import the component in `ModulePage.jsx` and add it to the `EXERCISE_MAP` object.

---

## Deployment

The production output in `dist/` is a standard static site with no server-side requirements.

```bash
npm run build
```

| Method | Notes |
| ------ | ----- |
| **Web server** (Apache, nginx, Caddy) | Copy `dist/` to the document root |
| **GitHub Pages / Netlify / Vercel** | Drop the `dist/` folder or connect the repo |
| **Local file** | Open `dist/index.html` directly in any modern browser |
| **USB / shared drive** | Copy `dist/` — works offline except for Unsplash hero images |

> **Images:** Module hero images are fetched from [Unsplash](https://unsplash.com/) over CDN. If the network is unavailable, the CSS gradient fallback defined on each module in `courseData.js` is displayed automatically.

---

## Tech Stack

| Tool | Version | Purpose |
| ---- | ------- | ------- |
| [React](https://react.dev/) | 18 | UI component model |
| [Vite](https://vitejs.dev/) | 4 | Build tool and dev server |
| [Tailwind CSS](https://tailwindcss.com/) | 3 | Utility-first styling |
| JavaScript | ES2022 | No TypeScript dependency |

---

## Resetting a Student's Progress

Students can reset their own progress by clicking **"Start over with a different name"** on the landing page (visible only when prior progress exists). To reset from the browser console:

```js
localStorage.removeItem('cyberEssentialsProgress');
location.reload();
```
