# HSK Practice Portal — Master Template (`Chris-bero/HSK---Template`)

A reusable **React + Vite + Tailwind CSS + TypeScript** template for launching dedicated HSK level practice portals (HSK 1, HSK 2, HSK 3, etc.) with a built-in **Teacher Dashboard** (`/teacher-dashboard.html`) and **Google Sheets / Apps Script** backend (`Code.gs`).

All level metadata, layout direction, storage namespaces, exam/drill labels, and feature flags are centralized in `src/config/appConfig.ts` (`COURSE_CONFIG`), and default Google Apps Script URLs are intentionally left blank (`""`) so every new level starts completely isolated from previous levels.

---

## Copy & Deploy Guide (New HSK Level)

### Step 1: Create a New Repository & Open Your Workspace

1. Open **[`Chris-bero/HSK---Template`](https://github.com/Chris-bero/HSK---Template)** on GitHub.
2. Click **Use this template → Create a new repository** (e.g., `HSK-Level-2-Portal`).
3. Open the new repository in **Google AI Studio** or clone it locally:

```bash
git clone https://github.com/<your-username>/<your-new-hsk-repo>.git
cd <your-new-hsk-repo>
npm install
```

---

### Step 2: Configure `COURSE_CONFIG` for Your HSK Level

1. Open **`src/config/appConfig.ts`** and update `COURSE_CONFIG_OVERRIDES`:
   - **Level identity**: `levelNumber`, `levelCode` (e.g., `'HSK 2'`), `standardLabel` (`'HSK 3.0'`), `levelTitle`, `displayTitle`, `shortTitle`, `curriculumBadge`, `subtitle`, `loginTagline`, `instructorName`.
   - **Language & layout direction**: `language` (`'en'`, `'ar'`, etc.) and `direction` (`'ltr'` or `'rtl'`).
   - **Unique browser storage namespace**: set a unique `storagePrefix` (for example, `'hsk2_en_'`) so sessions, progress, bookmarks, device IDs, and saved sheet URLs **never collide** with other HSK levels hosted on the same domain or browser.
   - **Prefixes & limits**: `exportFilePrefix` (`'HSK2'`), `examSeedPrefix` (`'HSK2'`), `studentCodePrefix` (`'HSK2-'`), `totalChapters`, `freeTrialChapters` (e.g., `[1]`), and `maxBoundDevices` (`2` by default for two-device login).
   - **Feature flags**: toggle `enableFinalExams`, `enableStudyPacks`, `enableSkillsLabs`, `enableVault`, `enableAnalytics`, `enableTeacherBroadcast`, and keep `showAccessCodeInUi: false` so student access codes stay hidden in the student UI.
   - Any omitted field in `COURSE_CONFIG_OVERRIDES` automatically falls back to safe defaults in `DEFAULT_COURSE_CONFIG`.

2. Mirror the matching values in **`public/teacher-dashboard.html`** inside `DASHBOARD_CONFIG` (near the top of the `<script>` tag):
   - `levelTitle`, `portalTitle`, `storagePrefix`, `studentCodePrefix`, `totalChapters`, `maxBoundDevices`.
   - Leave `defaultGoogleScriptUrl: ''` empty in the template or set it to your new level's Web App URL after Step 3.

3. Update the page `<title>` and meta descriptions in **`index.html`** (and curriculum content in `src/data/*` as you build out the new level).

---

### Step 3: Create a New Google Sheet & Deploy Google Apps Script (`Code.gs`)

Each HSK level must have its own Google Sheet so student rosters, unlocked chapters, device bindings, and analytics stay cleanly separated.

1. Create a brand-new **Google Sheet** (e.g., `HSK 2 Student Roster & Analytics`).
2. In the Sheet menu, go to **Extensions → Apps Script**.
3. Delete any starter code in `Code.gs`, copy the entire contents of the repository's root **`Code.gs`**, paste it into the Apps Script editor, and save.
4. Click **Deploy → New deployment**:
   - Select type: **Web app**
   - **Execute as**: `Me`
   - **Who has access**: `Anyone`
5. Authorize the script when prompted and copy the resulting **Web App URL** (`https://script.google.com/macros/s/.../exec`).
6. Connect that URL in both places:
   - **Student Portal**: set `VITE_GOOGLE_SCRIPT_WEB_APP_URL` (or `VITE_SHEETS_WEB_APP_URL`) in `.env` / Vercel Environment Variables (or set `sheetsWebAppUrl` inside `src/config/appConfig.ts`).
   - **Teacher Dashboard**: open `/teacher-dashboard.html`, click **Google Sheets Sync** in the sidebar, paste the Web App URL, and click **Save & Refresh Data** (or set `DASHBOARD_CONFIG.defaultGoogleScriptUrl` in `public/teacher-dashboard.html`).

> **Note on Two-Device Login (`MAX_BOUND_DEVICES = 2`)**: Students can sign in on up to 2 devices (e.g., phone + laptop). `Code.gs` stores comma-separated device IDs in the `BoundDeviceId` column. Teachers can view bound devices, remove an individual device, or reset all devices from the **Students & Access** modal in `/teacher-dashboard.html`.

---

### Step 4: Configure Environment Variables & Verify Build

1. Copy `.env.example` to `.env` (never commit `.env` to Git):

```bash
cp .env.example .env
```

2. Populate your variables in `.env`:

```env
VITE_GOOGLE_SCRIPT_WEB_APP_URL=https://script.google.com/macros/s/YOUR_NEW_DEPLOYMENT_ID/exec
# Optional alias (used if VITE_GOOGLE_SCRIPT_WEB_APP_URL is blank):
VITE_SHEETS_WEB_APP_URL=
# Optional (only needed if you add Gemini API features):
GEMINI_API_KEY=
```

3. Run TypeScript typechecking and a production build locally:

```bash
npm run lint          # runs tsc --noEmit
npm run build         # builds production bundle into dist/
```

4. Optional local preview:

```bash
npm run dev           # starts dev server on http://localhost:3000
```

---

### Step 5: Deploy to Vercel & Verify

1. Import your new GitHub repository into **[Vercel](https://vercel.com/)**:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
2. In **Vercel → Project Settings → Environment Variables**, add:
   - `VITE_GOOGLE_SCRIPT_WEB_APP_URL` = your level's Apps Script Web App `/exec` URL
   - *(Optional)* `GEMINI_API_KEY` if your level uses Gemini features
3. Trigger a deployment and verify both URLs once live:
   - **Teacher Dashboard** (`https://<your-app>.vercel.app/teacher-dashboard.html`):
     - Open **Google Sheets Sync** (if not hardcoded in `DASHBOARD_CONFIG`), save your Web App URL, and confirm the sidebar badge turns **Connected**.
     - Register a test student, confirm a new row appears in your Google Sheet, and test toggling unlocked chapters and mobile drawer navigation.
   - **Student Portal** (`https://<your-app>.vercel.app/`):
     - Sign in with the test student's Name and Access Code (access code input stays masked and is not exposed in the student UI).
     - Complete a quick drill or exam and verify progress syncs back to the Google Sheet and Teacher Dashboard.
     - Test signing in from a second device/browser profile (allowed up to 2 devices) and verify individual device removal / full reset from the Teacher Dashboard.

---

## Project Structure

- `src/config/appConfig.ts` — Centralized `COURSE_CONFIG`, fallback resolver, `GOOGLE_SCRIPT_WEB_APP_URL`, and namespaced `STORAGE_KEYS`.
- `src/utils/accessControl.ts` — Chapter unlock parsing and two-device binding logic.
- `src/services/sheetsSync.ts` — Google Apps Script sync, student verification, offline retry queue, and broadcast sync.
- `public/teacher-dashboard.html` — Standalone responsive Teacher Dashboard with `DASHBOARD_CONFIG`, student registration, access permissions, two-device management, and analytics.
- `Code.gs` — Google Apps Script backend for `Students`, `Results`, `Exams`, `WrongLog`, and `Broadcast` sheets.

