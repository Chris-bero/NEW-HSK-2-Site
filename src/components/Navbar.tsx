import { useState } from 'react';
import { Eye, EyeOff, LogOut, Moon, Sun, User } from 'lucide-react';
import { COURSE_CONFIG } from '../config/appConfig';
import { useApp } from '../context/AppContext';
import { AppView, ChapterData } from '../types';
import { StudentProfileModal } from './StudentProfileModal';

interface NavbarProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  onSelectChapter?: (chapter: ChapterData) => void;
  onStartMistakeReview?: () => void;
}

export function Navbar({
  currentView,
  onNavigate,
  onSelectChapter,
  onStartMistakeReview,
}: NavbarProps) {
  const { theme, toggleTheme, showPinyin, togglePinyin, currentStudent, logout, vaultCount } =
    useApp();
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  const navItems: { view: AppView; label: string; count?: number }[] = [
    { view: 'home', label: COURSE_CONFIG.labels.homeNav },
    { view: 'chapters', label: COURSE_CONFIG.labels.chaptersNav },
    ...(COURSE_CONFIG.features.enableFinalExams
      ? [{ view: 'final-exams' as AppView, label: COURSE_CONFIG.labels.finalExamsNav }]
      : []),
    ...(COURSE_CONFIG.features.enableStudyPacks
      ? [{ view: 'collections' as AppView, label: COURSE_CONFIG.labels.studyPacksNav }]
      : []),
    ...(COURSE_CONFIG.features.enableSkillsLabs
      ? [{ view: 'labs' as AppView, label: COURSE_CONFIG.labels.labsNav }]
      : []),
    ...(COURSE_CONFIG.features.enableVault
      ? [{ view: 'vault' as AppView, label: COURSE_CONFIG.labels.vaultNav, count: vaultCount }]
      : []),
    ...(COURSE_CONFIG.features.enableAnalytics
      ? [{ view: 'analytics' as AppView, label: COURSE_CONFIG.labels.analyticsNav }]
      : []),
  ];

  const isNavActive = (view: AppView) => {
    if (view === 'chapters') {
      return (
        currentView === 'chapters' ||
        currentView === 'chapter-hub' ||
        currentView === 'chapter-exam' ||
        currentView === 'custom-builder' ||
        currentView === 'drill'
      );
    }
    if (view === 'final-exams') {
      return currentView === 'final-exams' || currentView === 'final-exam-runner';
    }
    return currentView === view;
  };

  const handleNavClick = (view: AppView) => {
    onNavigate(view);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#143020]/14 dark:border-[#E8F0EA]/14 bg-[#EDF2EE]/95 dark:bg-[#0B110D]/95 backdrop-blur-sm">
        {/* Main Top Row */}
        <div className="mx-auto max-w-7xl px-3 sm:px-5 lg:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-3">
          {/* Brand */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2 sm:gap-2.5 text-left min-w-0 shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] dark:focus-visible:ring-[#38B76E] rounded-md py-1"
          >
            <span
              aria-hidden="true"
              className="cinnabar-seal font-hanzi w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center text-xs sm:text-sm font-bold rounded-[3px] shrink-0"
            >
              汉
            </span>
            <span className="text-sm sm:text-base font-bold tracking-tight text-[#1C1917] dark:text-[#F5F2EB] whitespace-nowrap">
              {COURSE_CONFIG.shortTitle}
            </span>
          </button>

          {/* Desktop Primary Navigation (lg+) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-3.5 xl:gap-5 text-xs xl:text-sm font-semibold min-w-0"
          >
            {navItems.map((item) => {
              const active = isNavActive(item.view);
              return (
                <button
                  key={item.view}
                  type="button"
                  onClick={() => handleNavClick(item.view)}
                  className={`relative py-2 inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] dark:focus-visible:ring-[#38B76E] rounded-sm ${
                    active
                      ? 'text-[#14532D] dark:text-[#38B76E]'
                      : 'text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#F5F2EB]'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.count !== undefined && item.count > 0 && (
                    <span className="text-[11px] font-bold tabular-nums text-[#D97706] dark:text-[#F59E0B]">
                      ({item.count})
                    </span>
                  )}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[13px] h-[2.5px] rounded-full bg-[#14532D] dark:bg-[#38B76E]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Side: Always-accessible Student Badge + Pinyin + Theme + Sign Out */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {currentStudent && (
              <button
                type="button"
                onClick={() => setProfileModalOpen(true)}
                title="Open Student Profile & Progress Modal"
                className="inline-flex items-center gap-1.5 sm:gap-2 pl-1.5 pr-2 sm:pl-2 sm:pr-3 py-1 min-h-[38px] sm:min-h-[40px] max-w-[104px] sm:max-w-[170px] lg:max-w-[155px] xl:max-w-[205px] rounded-lg border border-[#14532D]/35 dark:border-[#38B76E]/40 bg-white dark:bg-[#141E18] hover:border-[#14532D] dark:hover:border-[#38B76E] hover:bg-[#14532D]/6 dark:hover:bg-[#38B76E]/12 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] dark:focus-visible:ring-[#38B76E]"
              >
                <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-md bg-[#14532D]/12 dark:bg-[#38B76E]/16 text-[#14532D] dark:text-[#38B76E] flex items-center justify-center shrink-0">
                  <User className="w-3.5 h-3.5" />
                </span>
                <span className="text-xs font-bold text-[#1C1917] dark:text-[#F5F2EB] truncate whitespace-nowrap">
                  {currentStudent.name}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={togglePinyin}
              aria-pressed={showPinyin}
              aria-label={showPinyin ? 'Hide Pinyin' : 'Show Pinyin'}
              title={showPinyin ? 'Hide Pinyin across all views' : 'Show Pinyin across all views'}
              className={`inline-flex items-center justify-center gap-1.5 px-2 sm:px-2.5 min-w-[38px] min-h-[38px] sm:min-h-[40px] text-xs font-semibold rounded-md border transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] dark:focus-visible:ring-[#38B76E] ${
                showPinyin
                  ? 'border-[#D97706]/40 dark:border-[#F59E0B]/40 bg-[#D97706]/10 dark:bg-[#F59E0B]/15 text-[#92400E] dark:text-[#F59E0B]'
                  : 'border-[#1C1917]/15 dark:border-[#F5F2EB]/15 bg-white dark:bg-[#141E18] text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#F5F2EB]'
              }`}
            >
              {showPinyin ? (
                <Eye className="w-4 h-4 shrink-0" />
              ) : (
                <EyeOff className="w-4 h-4 shrink-0" />
              )}
              <span className="hidden sm:inline lg:hidden xl:inline">
                {showPinyin ? 'Hide Pinyin' : 'Show Pinyin'}
              </span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              title={theme === 'light' ? 'Dark Mode' : 'Light Mode'}
              className="inline-flex items-center justify-center w-[38px] h-[38px] sm:w-10 sm:h-10 rounded-md border border-[#1C1917]/15 dark:border-[#F5F2EB]/15 bg-white dark:bg-[#141E18] text-[#1C1917] dark:text-[#F5F2EB] hover:border-[#14532D]/40 dark:hover:border-[#38B76E]/40 transition-colors duration-150 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] dark:focus-visible:ring-[#38B76E]"
            >
              {theme === 'light' ? (
                <Moon className="w-4 h-4" />
              ) : (
                <Sun className="w-4 h-4 text-[#F59E0B]" />
              )}
            </button>

            {currentStudent && (
              <button
                type="button"
                onClick={logout}
                title="Sign Out"
                aria-label="Sign Out"
                className="inline-flex items-center justify-center gap-1.5 px-2 sm:px-2.5 min-w-[38px] min-h-[38px] sm:min-h-[40px] text-xs font-semibold rounded-md border border-[#1C1917]/15 dark:border-[#F5F2EB]/15 bg-white dark:bg-[#141E18] text-[#57534E] dark:text-[#A8A29E] hover:text-[#14532D] dark:hover:text-[#38B76E] hover:border-[#14532D]/40 dark:hover:border-[#38B76E]/40 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] dark:focus-visible:ring-[#38B76E]"
              >
                <LogOut className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline lg:hidden xl:inline">Sign Out</span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile & Tablet Horizontal Scrollable Navigation Strip (< lg) */}
        <nav
          aria-label="Mobile and Tablet Navigation"
          className="lg:hidden border-t border-[#143020]/10 dark:border-[#E8F0EA]/10 bg-[#EDF2EE]/85 dark:bg-[#0B110D]/85"
        >
          <div className="mx-auto max-w-7xl px-3 sm:px-5 flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar">
            {navItems.map((item) => {
              const active = isNavActive(item.view);
              return (
                <button
                  key={item.view}
                  type="button"
                  onClick={() => handleNavClick(item.view)}
                  className={`relative px-2.5 sm:px-3.5 py-2.5 min-h-[42px] inline-flex items-center gap-1 text-xs sm:text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] dark:focus-visible:ring-[#38B76E] rounded-sm ${
                    active
                      ? 'text-[#14532D] dark:text-[#38B76E]'
                      : 'text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#F5F2EB]'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.count !== undefined && item.count > 0 && (
                    <span className="text-[11px] font-bold tabular-nums text-[#D97706] dark:text-[#F59E0B]">
                      ({item.count})
                    </span>
                  )}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-1.5 bottom-0 h-[2.5px] rounded-full bg-[#14532D] dark:bg-[#38B76E]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      <StudentProfileModal
        isOpen={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
        onJumpToChapter={onSelectChapter}
        onStartMistakeReview={onStartMistakeReview}
      />
    </>
  );
}
