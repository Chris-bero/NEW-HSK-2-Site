/**
 * Centralized course & template configuration for any HSK level deployment.
 *
 * When creating a new level from the `Chris-bero/HSK---Template` repository:
 * 1. Update `COURSE_CONFIG_OVERRIDES` below (level code, display titles, unique `storagePrefix`,
 *    chapter count, labels, and feature flags). Any omitted field falls back safely to defaults.
 * 2. Connect your new Google Apps Script Web App URL by setting
 *    `VITE_GOOGLE_SCRIPT_WEB_APP_URL` (or `VITE_SHEETS_WEB_APP_URL`) in `.env` / Vercel
 *    Environment Variables, OR by setting `sheetsWebAppUrl` below.
 * 3. Mirror the matching level title and `storagePrefix` in `public/teacher-dashboard.html`
 *    (`DASHBOARD_CONFIG`).
 */

export type LayoutDirection = 'ltr' | 'rtl';

export interface CourseLabels {
  homeNav: string;
  chaptersNav: string;
  finalExamsNav: string;
  studyPacksNav: string;
  labsNav: string;
  vaultNav: string;
  analyticsNav: string;
  finalExamsPortal: string;
  finalAssessmentCenter: string;
  chapterExamLabel: string;
  practiceModeLabel: string;
  examModeLabel: string;
}

export interface CourseFeatureFlags {
  /** Keep student access codes hidden in visible student UI elements by default. */
  showAccessCodeInUi: boolean;
  enableFinalExams: boolean;
  enableStudyPacks: boolean;
  enableSkillsLabs: boolean;
  enableVault: boolean;
  enableAnalytics: boolean;
  enableTeacherBroadcast: boolean;
}

export interface CourseConfig {
  levelNumber: number;
  levelCode: string;
  standardLabel: string;
  levelTitle: string;
  displayTitle: string;
  shortTitle: string;
  curriculumBadge: string;
  subtitle: string;
  loginTagline: string;
  instructorName: string;
  language: string;
  direction: LayoutDirection;
  /** Unique localStorage namespace prefix so different HSK levels never collide in the browser. */
  storagePrefix: string;
  exportFilePrefix: string;
  examSeedPrefix: string;
  studentCodePrefix: string;
  totalChapters: number;
  freeTrialChapters: number[];
  maxBoundDevices: number;
  /** Default Google Apps Script Web App URL (kept blank in the template so new levels start clean). */
  sheetsWebAppUrl: string;
  labels: CourseLabels;
  features: CourseFeatureFlags;
}

export type CourseConfigOverrides = Partial<Omit<CourseConfig, 'labels' | 'features'>> & {
  labels?: Partial<CourseLabels>;
  features?: Partial<CourseFeatureFlags>;
};

export const DEFAULT_COURSE_CONFIG: CourseConfig = {
  levelNumber: 1,
  levelCode: 'HSK 1',
  standardLabel: 'HSK 3.0',
  levelTitle: 'HSK 3.0 Level 1',
  displayTitle: 'HSK 3.0 Level 1 Practice Portal',
  shortTitle: 'HSK 3.0 · Level 1',
  curriculumBadge: 'Foundational Curriculum',
  subtitle:
    'Your focused workspace for daily HSK 3.0 Level 1 training — master Chinese characters, tones, listening comprehension, and sentence construction with instant chapter analytics.',
  loginTagline:
    'A journey of a thousand miles begins with a single step — structured daily practice for HSK 1 mastery.',
  instructorName: 'Course Instructor',
  language: 'en',
  direction: 'ltr',
  storagePrefix: 'hsk1_en_',
  exportFilePrefix: 'HSK1',
  examSeedPrefix: 'HSK1',
  studentCodePrefix: 'HSK-',
  totalChapters: 15,
  freeTrialChapters: [1],
  maxBoundDevices: 2,
  sheetsWebAppUrl: '',
  labels: {
    homeNav: 'Home',
    chaptersNav: 'Chapters',
    finalExamsNav: 'Final Exams',
    studyPacksNav: 'Study Packs',
    labsNav: 'Skills Labs',
    vaultNav: 'Vault',
    analyticsNav: 'Analytics',
    finalExamsPortal: 'Final Exams Portal',
    finalAssessmentCenter: 'Final Assessment Center',
    chapterExamLabel: 'Chapter Exam',
    practiceModeLabel: 'Practice',
    examModeLabel: 'Exam',
  },
  features: {
    showAccessCodeInUi: false,
    enableFinalExams: true,
    enableStudyPacks: true,
    enableSkillsLabs: true,
    enableVault: true,
    enableAnalytics: true,
    enableTeacherBroadcast: true,
  },
};

function nonEmptyString(value: string | undefined, fallback: string): string {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : fallback;
}

function normalizeStoragePrefix(value: string | undefined, fallback: string): string {
  const raw = nonEmptyString(value, fallback).replace(/[^a-zA-Z0-9_-]/g, '_');
  return raw.endsWith('_') ? raw : `${raw}_`;
}

function positiveInt(value: number | undefined, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 1
    ? Math.floor(value)
    : fallback;
}

/**
 * Merges level-specific overrides with safe fallback defaults so omitting any
 * configuration property never breaks components, exams, or localStorage keys.
 */
export function resolveCourseConfig(overrides: CourseConfigOverrides = {}): CourseConfig {
  const totalChapters = positiveInt(overrides.totalChapters, DEFAULT_COURSE_CONFIG.totalChapters);
  const rawFreeTrial = Array.isArray(overrides.freeTrialChapters)
    ? overrides.freeTrialChapters.filter(
        (id) => typeof id === 'number' && Number.isInteger(id) && id >= 1 && id <= totalChapters
      )
    : DEFAULT_COURSE_CONFIG.freeTrialChapters;

  const direction: LayoutDirection =
    overrides.direction === 'rtl' || overrides.direction === 'ltr'
      ? overrides.direction
      : DEFAULT_COURSE_CONFIG.direction;

  return {
    levelNumber: positiveInt(overrides.levelNumber, DEFAULT_COURSE_CONFIG.levelNumber),
    levelCode: nonEmptyString(overrides.levelCode, DEFAULT_COURSE_CONFIG.levelCode),
    standardLabel: nonEmptyString(overrides.standardLabel, DEFAULT_COURSE_CONFIG.standardLabel),
    levelTitle: nonEmptyString(overrides.levelTitle, DEFAULT_COURSE_CONFIG.levelTitle),
    displayTitle: nonEmptyString(overrides.displayTitle, DEFAULT_COURSE_CONFIG.displayTitle),
    shortTitle: nonEmptyString(overrides.shortTitle, DEFAULT_COURSE_CONFIG.shortTitle),
    curriculumBadge: nonEmptyString(
      overrides.curriculumBadge,
      DEFAULT_COURSE_CONFIG.curriculumBadge
    ),
    subtitle: nonEmptyString(overrides.subtitle, DEFAULT_COURSE_CONFIG.subtitle),
    loginTagline: nonEmptyString(overrides.loginTagline, DEFAULT_COURSE_CONFIG.loginTagline),
    instructorName: nonEmptyString(overrides.instructorName, DEFAULT_COURSE_CONFIG.instructorName),
    language: nonEmptyString(overrides.language, DEFAULT_COURSE_CONFIG.language),
    direction,
    storagePrefix: normalizeStoragePrefix(
      overrides.storagePrefix,
      DEFAULT_COURSE_CONFIG.storagePrefix
    ),
    exportFilePrefix: nonEmptyString(
      overrides.exportFilePrefix,
      DEFAULT_COURSE_CONFIG.exportFilePrefix
    ),
    examSeedPrefix: nonEmptyString(overrides.examSeedPrefix, DEFAULT_COURSE_CONFIG.examSeedPrefix),
    studentCodePrefix: nonEmptyString(
      overrides.studentCodePrefix,
      DEFAULT_COURSE_CONFIG.studentCodePrefix
    ),
    totalChapters,
    freeTrialChapters: rawFreeTrial.length > 0 ? Array.from(new Set(rawFreeTrial)) : [1],
    maxBoundDevices: positiveInt(overrides.maxBoundDevices, DEFAULT_COURSE_CONFIG.maxBoundDevices),
    sheetsWebAppUrl:
      typeof overrides.sheetsWebAppUrl === 'string'
        ? overrides.sheetsWebAppUrl.trim()
        : DEFAULT_COURSE_CONFIG.sheetsWebAppUrl,
    labels: {
      homeNav: nonEmptyString(overrides.labels?.homeNav, DEFAULT_COURSE_CONFIG.labels.homeNav),
      chaptersNav: nonEmptyString(
        overrides.labels?.chaptersNav,
        DEFAULT_COURSE_CONFIG.labels.chaptersNav
      ),
      finalExamsNav: nonEmptyString(
        overrides.labels?.finalExamsNav,
        DEFAULT_COURSE_CONFIG.labels.finalExamsNav
      ),
      studyPacksNav: nonEmptyString(
        overrides.labels?.studyPacksNav,
        DEFAULT_COURSE_CONFIG.labels.studyPacksNav
      ),
      labsNav: nonEmptyString(overrides.labels?.labsNav, DEFAULT_COURSE_CONFIG.labels.labsNav),
      vaultNav: nonEmptyString(overrides.labels?.vaultNav, DEFAULT_COURSE_CONFIG.labels.vaultNav),
      analyticsNav: nonEmptyString(
        overrides.labels?.analyticsNav,
        DEFAULT_COURSE_CONFIG.labels.analyticsNav
      ),
      finalExamsPortal: nonEmptyString(
        overrides.labels?.finalExamsPortal,
        DEFAULT_COURSE_CONFIG.labels.finalExamsPortal
      ),
      finalAssessmentCenter: nonEmptyString(
        overrides.labels?.finalAssessmentCenter,
        DEFAULT_COURSE_CONFIG.labels.finalAssessmentCenter
      ),
      chapterExamLabel: nonEmptyString(
        overrides.labels?.chapterExamLabel,
        DEFAULT_COURSE_CONFIG.labels.chapterExamLabel
      ),
      practiceModeLabel: nonEmptyString(
        overrides.labels?.practiceModeLabel,
        DEFAULT_COURSE_CONFIG.labels.practiceModeLabel
      ),
      examModeLabel: nonEmptyString(
        overrides.labels?.examModeLabel,
        DEFAULT_COURSE_CONFIG.labels.examModeLabel
      ),
    },
    features: {
      showAccessCodeInUi:
        overrides.features?.showAccessCodeInUi ?? DEFAULT_COURSE_CONFIG.features.showAccessCodeInUi,
      enableFinalExams:
        overrides.features?.enableFinalExams ?? DEFAULT_COURSE_CONFIG.features.enableFinalExams,
      enableStudyPacks:
        overrides.features?.enableStudyPacks ?? DEFAULT_COURSE_CONFIG.features.enableStudyPacks,
      enableSkillsLabs:
        overrides.features?.enableSkillsLabs ?? DEFAULT_COURSE_CONFIG.features.enableSkillsLabs,
      enableVault: overrides.features?.enableVault ?? DEFAULT_COURSE_CONFIG.features.enableVault,
      enableAnalytics:
        overrides.features?.enableAnalytics ?? DEFAULT_COURSE_CONFIG.features.enableAnalytics,
      enableTeacherBroadcast:
        overrides.features?.enableTeacherBroadcast ??
        DEFAULT_COURSE_CONFIG.features.enableTeacherBroadcast,
    },
  };
}

/**
 * Edit this object when cloning the template for a new HSK level (e.g., HSK 2, HSK 3).
 * Keep `sheetsWebAppUrl: ''` in the master template and provide your level-specific
 * Google Apps Script URL via `.env` / Vercel env vars or here in your level repo.
 */
const COURSE_CONFIG_OVERRIDES: CourseConfigOverrides = {
  levelNumber: 2,
  levelCode: 'HSK 2',
  standardLabel: 'HSK 3.0',
  levelTitle: 'HSK 3.0 Level 2',
  displayTitle: 'HSK 3.0 Level 2 Practice Portal',
  shortTitle: 'HSK 3.0 · Level 2',
  curriculumBadge: 'Elementary Curriculum',
  subtitle:
    'Your focused workspace for daily HSK 3.0 Level 2 training — master Chinese characters, tones, listening comprehension, and sentence construction with instant chapter analytics.',
  loginTagline:
    'A journey of a thousand miles begins with a single step — structured daily practice for HSK 2 mastery.',
  instructorName: 'Course Instructor',
  language: 'en',
  direction: 'ltr',
  storagePrefix: 'hsk2_en_',
  exportFilePrefix: 'HSK2',
  examSeedPrefix: 'HSK2',
  studentCodePrefix: 'HSK2-',
  totalChapters: 15,
  freeTrialChapters: [1],
  maxBoundDevices: 2,
  sheetsWebAppUrl:
    'https://script.google.com/macros/s/AKfycbx1VJrDPaxkFKLoz7L7UdfxcB4njth2GBAAEF4MqvgWinvs7EnHiS2JWX3Ndw4C-99j/exec',
  features: {
    showAccessCodeInUi: false,
    enableFinalExams: true,
    enableStudyPacks: true,
    enableSkillsLabs: true,
    enableVault: true,
    enableAnalytics: true,
    enableTeacherBroadcast: true,
  },
};

export const COURSE_CONFIG: CourseConfig = resolveCourseConfig(COURSE_CONFIG_OVERRIDES);

export const DEFAULT_SHEETS_WEB_APP_URL: string = COURSE_CONFIG.sheetsWebAppUrl;

const envGoogleScriptUrl =
  typeof import.meta !== 'undefined' &&
  import.meta.env &&
  typeof import.meta.env.VITE_GOOGLE_SCRIPT_WEB_APP_URL === 'string'
    ? import.meta.env.VITE_GOOGLE_SCRIPT_WEB_APP_URL.trim()
    : '';

const envSheetsUrl =
  typeof import.meta !== 'undefined' &&
  import.meta.env &&
  typeof import.meta.env.VITE_SHEETS_WEB_APP_URL === 'string'
    ? import.meta.env.VITE_SHEETS_WEB_APP_URL.trim()
    : '';

export const GOOGLE_SCRIPT_WEB_APP_URL: string = (
  envGoogleScriptUrl ||
  envSheetsUrl ||
  DEFAULT_SHEETS_WEB_APP_URL
).trim();

export const STORAGE_PREFIX: string = COURSE_CONFIG.storagePrefix;

export const STORAGE_KEYS = {
  ACTIVE_STUDENT: `${STORAGE_PREFIX}active_student_v1`,
  THEME: `${STORAGE_PREFIX}theme_v1`,
  SHOW_PINYIN: `${STORAGE_PREFIX}show_pinyin_v1`,
  PROGRESS_PREFIX: `${STORAGE_PREFIX}progress_v1_`,
  BOOKMARKS_PREFIX: `${STORAGE_PREFIX}bookmarks_v1_`,
  SHEETS_SYNC_BACKUP: `${STORAGE_PREFIX}sheets_sync_backup_v1`,
  TEACHER_SHEETS_URL: `${STORAGE_PREFIX}teacher_sheets_url_v1`,
  REGISTERED_STUDENTS: `${STORAGE_PREFIX}registered_students_v1`,
  TEACHER_BROADCAST: `${STORAGE_PREFIX}teacher_broadcast_v1`,
  CLIENT_DEVICE_ID: `${STORAGE_PREFIX}client_device_id_v1`,
  DISMISSED_BROADCASTS: `${STORAGE_PREFIX}dismissed_broadcasts_v1`,
  SPEED_MATCH_BEST_PREFIX: `${STORAGE_PREFIX}speed_best_v1_`,
  ANALYTICS_RETRY_QUEUE: `${STORAGE_PREFIX}analytics_retry_queue_v1`,
} as const;

