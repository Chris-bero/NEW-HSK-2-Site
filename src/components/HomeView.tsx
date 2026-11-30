import { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileCheck2,
  Flame,
  RotateCcw,
  Shuffle,
  SlidersHorizontal,
  Star,
  Target,
} from 'lucide-react';
import { motion } from 'motion/react';
import { COURSE_CONFIG } from '../config/appConfig';
import { useApp } from '../context/AppContext';
import { ALL_DRILL_TYPES, CHAPTERS_DATA } from '../data/chaptersData';
import { formatStudyDuration } from '../hooks/useActiveStudyTimer';
import { AppView } from '../types';
import { isChapterUnlocked } from '../utils/accessControl';

const HERO_INK_ART = '/src/assets/images/neo_chinese_hero_ink_1795181947264.jpg';

const HERO_QUOTES = [
  {
    hanzi: '温故而知新',
    english: 'Reviewing what you have learned brings fresh understanding.',
  },
  {
    hanzi: '学而时习之',
    english: 'To learn and practice regularly brings lasting mastery.',
  },
  {
    hanzi: '千里之行，始于足下',
    english: 'A journey of a thousand miles begins with a single step.',
  },
  {
    hanzi: '熟能生巧',
    english: 'Steady practice makes skill come naturally.',
  },
] as const;

interface HomeViewProps {
  onNavigate: (view: AppView) => void;
  onStartMistakeReview: () => void;
}

export function HomeView({ onNavigate, onStartMistakeReview }: HomeViewProps) {
  const { currentStudent, unlockedAccess, progress, analytics, vaultCount } = useApp();
  const [heroImgError, setHeroImgError] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const activeQuote = HERO_QUOTES[quoteIndex];

  const mistakesCount = progress?.mistakes?.length ?? 0;
  const finalExamsList = progress?.finalExamResults ?? [];
  const bestFinalExam =
    finalExamsList.length > 0
      ? finalExamsList.reduce((best, item) =>
          item.percentage > best.percentage ? item : best
        )
      : null;

  const unlockedChaptersCount = CHAPTERS_DATA.filter((ch) =>
    isChapterUnlocked(unlockedAccess, ch.id)
  ).length;
  const completedChaptersCount = CHAPTERS_DATA.filter(
    (ch) => analytics.getChapterCompletion(ch.id) === 100
  ).length;
  const studyReadinessLabel =
    completedChaptersCount === CHAPTERS_DATA.length
      ? 'Exam Ready'
      : analytics.overallProgressPercent >= 50
        ? 'On Track'
        : (progress?.totalSolved ?? 0) > 0
          ? 'In Progress'
          : 'Ready to Begin';

  const summaryMetrics = [
    {
      label: 'Accuracy Rate',
      value: `${analytics.accuracyPercent}%`,
      sub:
        progress && progress.totalSolved > 0
          ? `${progress.totalSolved} questions solved`
          : 'Start your first drill',
      icon: Target,
    },
    {
      label: 'Study Streak',
      value: `${analytics.streakDays} ${analytics.streakDays === 1 ? 'day' : 'days'}`,
      sub: 'Consecutive days',
      icon: Flame,
    },
    {
      label: 'Overall Progress',
      value: `${analytics.overallProgressPercent}%`,
      sub: `Across ${COURSE_CONFIG.totalChapters} chapters`,
      icon: BookOpen,
    },
    {
      label: 'Active Study Time',
      value: formatStudyDuration(progress?.activeSeconds ?? 0),
      sub: 'Tracked while actively studying',
      icon: Clock,
    },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="mx-auto max-w-6xl px-3 sm:px-5 lg:px-6 py-6 sm:py-9 lg:py-12 space-y-6 sm:space-y-8 lg:space-y-10"
    >
      {/* Hero Card */}
      <div className="neo-frame rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-5 sm:p-8 lg:p-10 flex flex-col justify-between bg-white dark:bg-[#141E18]">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#4E5B53] dark:text-[#A3B0A7] mb-3 sm:mb-4">
              <span>{COURSE_CONFIG.curriculumBadge}</span>
              <span aria-hidden="true">·</span>
              <span className="font-bold text-[#14532D] dark:text-[#38B76E]">
                {COURSE_CONFIG.levelTitle}
              </span>
              <span aria-hidden="true">·</span>
              <span>{ALL_DRILL_TYPES.length} Drill Modes</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1C1917] dark:text-[#F5F2EB] leading-tight mb-3 sm:mb-4 [text-wrap:balance]">
              Welcome back, {currentStudent?.name}
            </h1>

            <p className="text-sm sm:text-base text-[#4E5B53] dark:text-[#A3B0A7] leading-relaxed max-w-xl mb-6 sm:mb-8">
              {COURSE_CONFIG.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => onNavigate('chapters')}
                className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 min-h-[46px] sm:min-h-[48px] rounded-lg bg-[#14532D] hover:bg-[#0D3B20] dark:bg-[#166534] dark:hover:bg-[#14532D] text-white font-bold text-sm sm:text-base shadow-[0_2px_6px_rgba(20,83,45,0.24)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#14532D] dark:focus-visible:ring-[#38B76E]"
              >
                <span>Start Practicing</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              {COURSE_CONFIG.features.enableFinalExams && (
                <button
                  type="button"
                  onClick={() => onNavigate('final-exams')}
                  className="inline-flex items-center gap-2 px-5 py-3.5 min-h-[48px] rounded-lg border border-[#14532D]/40 dark:border-[#38B76E]/45 bg-[#14532D]/8 dark:bg-[#38B76E]/12 hover:bg-[#14532D]/16 dark:hover:bg-[#38B76E]/20 hover:border-[#14532D]/65 dark:hover:border-[#38B76E]/65 text-[#14532D] dark:text-[#38B76E] font-bold text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#14532D] dark:focus-visible:ring-[#38B76E]"
                >
                  <FileCheck2 className="w-4 h-4" />
                  <span>{COURSE_CONFIG.labels.finalExamsNav}</span>
                </button>
              )}

              {COURSE_CONFIG.features.enableAnalytics && (
                <button
                  type="button"
                  onClick={() => onNavigate('analytics')}
                  className="inline-flex items-center gap-2 px-5 py-3.5 min-h-[48px] rounded-lg border border-[#143020]/20 dark:border-[#E8F0EA]/20 bg-[#F4F7F4] dark:bg-[#1C2921] hover:bg-[#E7EFE9] dark:hover:bg-[#24352B] hover:border-[#14532D]/45 dark:hover:border-[#38B76E]/45 text-[#1C1917] dark:text-[#F5F2EB] font-semibold text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#14532D] dark:focus-visible:ring-[#38B76E]"
                >
                  <BarChart3 className="w-4 h-4 text-[#14532D] dark:text-[#38B76E]" />
                  <span>View {COURSE_CONFIG.labels.analyticsNav}</span>
                </button>
              )}
            </div>
          </div>

          {/* Compact Study Readiness & Progress Strip */}
          <div className="mt-8 pt-5 border-t border-[#143020]/12 dark:border-[#E8F0EA]/12 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs tabular-nums">
              <div className="flex items-center gap-2 text-[#4E5B53] dark:text-[#A3B0A7]">
                <span className="font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
                  Study Readiness
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-bold text-[#14532D] dark:text-[#38B76E]">
                  {studyReadinessLabel}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-[#4E5B53] dark:text-[#A3B0A7]">
                <span>
                  <strong className="text-[#1C1917] dark:text-[#F5F2EB]">
                    {completedChaptersCount}/{CHAPTERS_DATA.length}
                  </strong>{' '}
                  chapters mastered
                </span>
                <span aria-hidden="true">·</span>
                <span>{unlockedChaptersCount} unlocked</span>
                <span aria-hidden="true">·</span>
                <strong className="text-[#14532D] dark:text-[#38B76E]">
                  {analytics.overallProgressPercent}%
                </strong>
              </div>
            </div>

            <div className="h-2 w-full rounded-full bg-[#143020]/10 dark:bg-[#E8F0EA]/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#14532D] dark:bg-[#38B76E] transition-all duration-300"
                style={{ width: `${Math.max(analytics.overallProgressPercent, 0)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Ink Mountain Artwork */}
        <div className="lg:col-span-5 relative min-h-[250px] sm:min-h-[280px] lg:min-h-full bg-[#E3EBE5] dark:bg-[#131C17] border-t lg:border-t-0 lg:border-l border-[#143020]/14 dark:border-[#E8F0EA]/14 overflow-hidden">
          {!heroImgError ? (
            <img
              src={HERO_INK_ART}
              alt="Traditional Chinese ink wash landscape of misty mountains on rice paper"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgError(true)}
              className="w-full h-full object-cover dark:opacity-85"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
              <span className="cinnabar-seal font-hanzi w-16 h-16 flex items-center justify-center text-3xl font-bold mb-3">
                中
              </span>
              <p className="font-hanzi text-xl text-[#1C1917] dark:text-[#F5F2EB]">
                {activeQuote.hanzi}
              </p>
            </div>
          )}

          {/* Subtle Top-Corner Level Pill */}
          <div className="absolute top-4 left-4 z-10">
            <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold tracking-wide bg-[#0B2918]/78 text-[#E8F5EC] border border-[#38B76E]/35 backdrop-blur-md shadow-xs">
              <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#38B76E] shrink-0" />
              <span>
                {COURSE_CONFIG.levelTitle} · {COURSE_CONFIG.totalChapters} Chapters
              </span>
            </span>
          </div>

          {/* Bottom Scrim with Proverb & Compact Quote Switcher */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#060E09]/95 via-[#0B1710]/76 to-transparent pt-16 px-5 sm:px-6 pb-5 sm:pb-6 text-white">
            <div className="flex items-end justify-between gap-3">
              <motion.div
                key={quoteIndex}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18 }}
                className="min-w-0 flex-1"
              >
                <div aria-hidden="true" className="w-8 h-[2px] bg-[#38B76E] mb-2.5" />
                <p className="font-hanzi text-lg sm:text-xl font-bold tracking-wide text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.75)] mb-1">
                  {activeQuote.hanzi}
                </p>
                <p className="text-[12.5px] sm:text-[13px] font-medium text-[#E8F0EA] leading-relaxed drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
                  {activeQuote.english}
                </p>
              </motion.div>

              <button
                type="button"
                onClick={() => setQuoteIndex((prev) => (prev + 1) % HERO_QUOTES.length)}
                aria-label="Next Chinese study proverb"
                title="Next proverb"
                className="shrink-0 inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 min-h-[34px] text-[11px] font-semibold tabular-nums text-[#E8F5EC]/90 hover:text-white bg-[#0B2918]/72 hover:bg-[#14532D]/88 border border-[#38B76E]/35 hover:border-[#38B76E]/65 backdrop-blur-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38B76E]"
              >
                <span>
                  {quoteIndex + 1}/{HERO_QUOTES.length}
                </span>
                <ChevronRight className="w-3.5 h-3.5 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Dedicated Final Exams Portal Banner */}
      {COURSE_CONFIG.features.enableFinalExams && (
        <div className="neo-frame rounded-xl bg-white dark:bg-[#141E18] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4 min-w-0">
            <span className="cinnabar-seal font-hanzi w-14 h-14 rounded-lg flex items-center justify-center text-2xl font-bold bg-[#EDF2EE] dark:bg-[#101813] shrink-0">
              考
            </span>
            <div className="space-y-2 min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                <span className="text-[#14532D] dark:text-[#38B76E] uppercase tracking-wider">
                  {COURSE_CONFIG.labels.finalExamsPortal}
                </span>
                <span aria-hidden="true" className="text-[#57534E]/50">
                  ·
                </span>
                <span className="text-[#57534E] dark:text-[#A8A29E]">
                  80 Questions · 5 Parts · 90-Min Timer
                </span>
                {bestFinalExam && (
                  <>
                    <span aria-hidden="true" className="text-[#57534E]/50">
                      ·
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#15803D]/12 text-[#15803D] dark:text-[#22C55E] tabular-nums">
                      Best: {bestFinalExam.score}/{bestFinalExam.total} ({bestFinalExam.percentage}%)
                    </span>
                  </>
                )}
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-[#1C1917] dark:text-[#F5F2EB]">
                Standardized Mock Models (1–3) &amp; Random Comprehensive Exam
              </h2>

              <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#A8A29E] max-w-2xl leading-relaxed">
                Filter any custom chapter range (e.g., Chapters 1–5, Midterm 1–8, or All{' '}
                {COURSE_CONFIG.totalChapters} Chapters) and take a single-page comprehensive exam
                covering Vocabulary &amp; Pinyin, Grammar Blanks, Reading &amp; Dialogue
                Comprehension, Sentence Translation, and True/False.
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs font-semibold">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#1C1917]/10 dark:border-[#F5F2EB]/10 bg-[#EDF2EE] dark:bg-[#101813] text-[#1C1917] dark:text-[#F5F2EB]">
                  <FileCheck2 className="w-3.5 h-3.5 text-[#14532D] dark:text-[#38B76E]" />
                  Model 1 · Model 2 · Model 3 (Fixed Seed)
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#D97706]/30 dark:border-[#F59E0B]/35 bg-[#D97706]/8 dark:bg-[#F59E0B]/12 text-[#92400E] dark:text-[#F59E0B]">
                  <Shuffle className="w-3.5 h-3.5" />
                  Dynamic Random Exam
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('final-exams')}
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] rounded-lg bg-[#14532D] hover:bg-[#0D3B20] dark:bg-[#166534] dark:hover:bg-[#14532D] text-white font-bold text-sm shadow-[0_2px_6px_rgba(20,83,45,0.22)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#14532D] dark:focus-visible:ring-[#38B76E]"
          >
            <span>Open {COURSE_CONFIG.labels.finalExamsNav}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Quick Action Cards: Custom Quiz + Mistake Review + Saved Vault */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={() => onNavigate('custom-builder')}
          className="text-left rounded-xl border border-[#143020]/15 dark:border-[#E8F0EA]/14 bg-white dark:bg-[#141E18] shadow-[0_1px_3px_rgba(20,48,32,0.05)] dark:shadow-none hover:border-[#14532D]/50 dark:hover:border-[#38B76E]/50 p-6 flex items-center justify-between gap-4 transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] dark:focus-visible:ring-[#38B76E]"
        >
          <div className="flex items-start gap-4">
            <span className="w-12 h-12 rounded-lg border border-[#D97706]/30 dark:border-[#F59E0B]/35 bg-[#D97706]/10 dark:bg-[#F59E0B]/12 flex items-center justify-center shrink-0">
              <SlidersHorizontal className="w-5 h-5 text-[#D97706] dark:text-[#F59E0B]" />
            </span>
            <div className="space-y-1">
              <h2 className="text-base sm:text-lg font-bold text-[#1C1917] dark:text-[#F5F2EB]">
                Custom Quiz Builder
              </h2>
              <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#A8A29E] leading-relaxed">
                Combine any chapters, choose specific drill skills or all {ALL_DRILL_TYPES.length}{' '}
                modes, and set your question count.
              </p>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-[#14532D] dark:text-[#38B76E] shrink-0" />
        </button>

        <button
          type="button"
          disabled={mistakesCount === 0}
          onClick={onStartMistakeReview}
          className={`text-left rounded-xl border p-6 flex items-center justify-between gap-4 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] ${
            mistakesCount > 0
              ? 'border-[#B91C1C]/30 dark:border-[#EF4444]/35 bg-white dark:bg-[#141E18] hover:border-[#B91C1C] dark:hover:border-[#EF4444] hover:-translate-y-0.5'
              : 'border-[#1C1917]/10 dark:border-[#F5F2EB]/10 bg-white/75 dark:bg-[#141E18]/75 opacity-80 cursor-default'
          }`}
        >
          <div className="flex items-start gap-4">
            <span
              className={`w-12 h-12 rounded-lg border flex items-center justify-center shrink-0 ${
                mistakesCount > 0
                  ? 'border-[#B91C1C]/30 dark:border-[#EF4444]/35 bg-[#B91C1C]/10 dark:bg-[#EF4444]/15'
                  : 'border-[#15803D]/25 dark:border-[#22C55E]/30 bg-[#15803D]/10 dark:bg-[#22C55E]/12'
              }`}
            >
              {mistakesCount > 0 ? (
                <RotateCcw className="w-5 h-5 text-[#B91C1C] dark:text-[#EF4444]" />
              ) : (
                <CheckCircle2 className="w-5 h-5 text-[#15803D] dark:text-[#22C55E]" />
              )}
            </span>
            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <h2 className="text-base sm:text-lg font-bold text-[#1C1917] dark:text-[#F5F2EB]">
                  Mistake Review
                </h2>
                <span
                  className={`px-2 py-0.5 rounded-md text-xs font-bold tabular-nums ${
                    mistakesCount > 0
                      ? 'bg-[#B91C1C] dark:bg-[#EF4444] text-white'
                      : 'bg-[#15803D]/12 dark:bg-[#22C55E]/15 text-[#15803D] dark:text-[#22C55E]'
                  }`}
                >
                  {mistakesCount}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#A8A29E] leading-relaxed">
                {mistakesCount > 0
                  ? 'Re-practice only the questions you missed; items clear automatically once mastered.'
                  : 'No missed questions right now — keep up the strong work!'}
              </p>
            </div>
          </div>

          {mistakesCount > 0 && (
            <ArrowRight className="w-5 h-5 text-[#B91C1C] dark:text-[#EF4444] shrink-0" />
          )}
        </button>

        {COURSE_CONFIG.features.enableVault && (
          <button
            type="button"
            onClick={() => onNavigate('vault')}
            className="text-left rounded-xl border border-[#143020]/15 dark:border-[#E8F0EA]/14 bg-white dark:bg-[#141E18] shadow-[0_1px_3px_rgba(20,48,32,0.05)] dark:shadow-none hover:border-[#D97706]/55 dark:hover:border-[#F59E0B]/55 p-6 flex items-center justify-between gap-4 transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706]"
          >
            <div className="flex items-start gap-4">
              <span className="w-12 h-12 rounded-lg border border-[#D97706]/30 dark:border-[#F59E0B]/35 bg-[#D97706]/10 dark:bg-[#F59E0B]/12 flex items-center justify-center shrink-0">
                <Star className="w-5 h-5 text-[#D97706] dark:text-[#F59E0B] fill-current" />
              </span>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h2 className="text-base sm:text-lg font-bold text-[#1C1917] dark:text-[#F5F2EB]">
                    Study Vault &amp; Notes
                  </h2>
                  <span className="text-xs font-bold tabular-nums text-[#D97706] dark:text-[#F59E0B]">
                    ({vaultCount})
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#4E5B53] dark:text-[#A3B0A7] leading-relaxed">
                  Your Exam-Night vault for starred vocabulary, sentences, personal notes, rapid
                  flashcards, and PDF printing.
                </p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-[#D97706] dark:text-[#F59E0B] shrink-0" />
          </button>
        )}
      </div>

      {/* Student Performance Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryMetrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <div
              key={metric.label}
              className="rounded-xl border border-[#143020]/15 dark:border-[#E8F0EA]/14 bg-white dark:bg-[#141E18] shadow-[0_1px_3px_rgba(20,48,32,0.05)] dark:shadow-none p-5 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-semibold text-[#4E5B53] dark:text-[#A3B0A7]">
                  {metric.label}
                </span>
                <Icon className="w-4 h-4 text-[#14532D] dark:text-[#38B76E]" />
              </div>
              <p className="text-2xl font-bold text-[#1C1917] dark:text-[#F5F2EB] tabular-nums mb-1">
                {metric.value}
              </p>
              <p className="text-xs text-[#4E5B53] dark:text-[#A3B0A7]">{metric.sub}</p>
            </div>
          );
        })}
      </div>
    </motion.section>
  );
}
