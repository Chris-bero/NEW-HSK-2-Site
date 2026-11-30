import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUp,
  Check,
  Columns2,
  Download,
  Eye,
  EyeOff,
  Lock,
  Maximize2,
  MessageSquareText,
  Printer,
  Rows3,
  Search,
  Volume2,
  X,
} from 'lucide-react';
import { COURSE_CONFIG } from '../../config/appConfig';
import { useApp } from '../../context/AppContext';
import { CHAPTERS_DATA } from '../../data/chaptersData';
import { ChapterData } from '../../types';
import { isChapterUnlocked } from '../../utils/accessControl';
import {
  DialoguesLayoutMode,
  downloadDialoguesWordDoc,
} from '../../utils/exportCollectionsDocs';
import { speakChinese, stopChineseSpeech } from '../../utils/speech';
import { BookmarkNoteControls } from '../BookmarkNoteControls';
import { RubyChinese } from '../RubyChinese';

interface DialoguesCollectionTabProps {
  onSelectLockedChapter: (chapter: ChapterData) => void;
}

export function DialoguesCollectionTab({
  onSelectLockedChapter,
}: DialoguesCollectionTabProps) {
  const { unlockedAccess, showPinyin, togglePinyin } = useApp();

  const [selectedChapterId, setSelectedChapterId] = useState<'all' | number>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [layoutMode, setLayoutMode] = useState<DialoguesLayoutMode>('standard');
  const [speakingKey, setSpeakingKey] = useState<string | null>(null);
  const [wordExported, setWordExported] = useState(false);

  const unlockedChapters = useMemo(
    () => CHAPTERS_DATA.filter((ch) => isChapterUnlocked(unlockedAccess, ch.id)),
    [unlockedAccess]
  );

  useEffect(() => {
    if (
      selectedChapterId !== 'all' &&
      !unlockedChapters.some((ch) => ch.id === selectedChapterId)
    ) {
      setSelectedChapterId('all');
    }
  }, [selectedChapterId, unlockedChapters]);

  useEffect(() => {
    return () => {
      stopChineseSpeech();
    };
  }, []);

  const totalCurriculumSentences = useMemo(
    () => CHAPTERS_DATA.reduce((sum, ch) => sum + ch.sentences.length, 0),
    []
  );

  const totalUnlockedSentences = useMemo(
    () => unlockedChapters.reduce((sum, ch) => sum + ch.sentences.length, 0),
    [unlockedChapters]
  );

  const scopedChapters = useMemo(() => {
    if (selectedChapterId === 'all') return unlockedChapters;
    return unlockedChapters.filter((ch) => ch.id === selectedChapterId);
  }, [selectedChapterId, unlockedChapters]);

  const filteredChapters = useMemo<ChapterData[]>(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return scopedChapters;
    return scopedChapters
      .map((ch) => ({
        ...ch,
        sentences: ch.sentences.filter(
          (s) =>
            s.hanzi.includes(q) ||
            s.pinyin.toLowerCase().includes(q) ||
            s.arabic.toLowerCase().includes(q)
        ),
      }))
      .filter((ch) => ch.sentences.length > 0);
  }, [scopedChapters, searchQuery]);

  const filteredSentenceCount = useMemo(
    () => filteredChapters.reduce((sum, ch) => sum + ch.sentences.length, 0),
    [filteredChapters]
  );

  const activeScopeLabelAr = useMemo(() => {
    if (selectedChapterId === 'all') {
      return unlockedChapters.length === CHAPTERS_DATA.length
        ? 'All Chapters (Chapter 1 – Chapter 15)'
        : `All Unlocked Chapters (${unlockedChapters.length} of 15)`;
    }
    const found = CHAPTERS_DATA.find((ch) => ch.id === selectedChapterId);
    return found ? `Chapter ${found.id} (第${found.id}课) — ${found.subtitleAr}` : `Chapter ${selectedChapterId}`;
  }, [selectedChapterId, unlockedChapters.length]);

  const fileScopeTag = useMemo(() => {
    if (selectedChapterId === 'all') {
      return unlockedChapters.length === CHAPTERS_DATA.length
        ? 'All_Ch1-15'
        : `Unlocked_${unlockedChapters.length}Ch`;
    }
    return `Ch${selectedChapterId}`;
  }, [selectedChapterId, unlockedChapters.length]);

  const handlePlaySentence = (sentenceId: string, hanzi: string, rate: 1.0 | 0.7) => {
    const key = `${sentenceId}-${rate}`;
    if (speakingKey === key) {
      stopChineseSpeech();
      setSpeakingKey(null);
      return;
    }
    setSpeakingKey(key);
    const ok = speakChinese(hanzi, rate, {
      onEnd: () => setSpeakingKey((cur) => (cur === key ? null : cur)),
      onError: () => setSpeakingKey((cur) => (cur === key ? null : cur)),
    });
    if (!ok) setSpeakingKey(null);
  };

  const handleExportWord = () => {
    if (filteredSentenceCount === 0) return;
    downloadDialoguesWordDoc({
      chapters: filteredChapters,
      totalSentences: filteredSentenceCount,
      scopeLabelAr: activeScopeLabelAr,
      fileScopeTag,
      layoutMode,
      showPinyin,
    });
    setWordExported(true);
    window.setTimeout(() => setWordExported(false), 2600);
  };

  const handlePrintPdf = () => {
    stopChineseSpeech();
    setSpeakingKey(null);
    window.print();
  };

  const handleSelectChapter = (ch: ChapterData) => {
    if (!isChapterUnlocked(unlockedAccess, ch.id)) {
      onSelectLockedChapter(ch);
      return;
    }
    setSelectedChapterId(ch.id);
  };

  const scrollToTopControls = () => {
    const el = document.getElementById('dialogues-top-controls');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="space-y-5">
      {/* Top control bar for Dialogues & Sentences */}
      <div
        id="dialogues-top-controls"
        className="no-print scroll-mt-24 rounded-xl border border-[#1C1917]/12 dark:border-[#F5F2EB]/12 bg-white dark:bg-[#141E18] p-5 sm:p-6 space-y-5"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#1C1917]/10 dark:border-[#F5F2EB]/10">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <MessageSquareText className="w-5 h-5 text-[#14532D] dark:text-[#38B76E]" />
              <h2 className="text-lg sm:text-xl font-bold text-[#1C1917] dark:text-[#F5F2EB]">
                Dialogues &amp; Applied Sentences Bank ({totalCurriculumSentences} Sentences)
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#A8A29E]">
              All curriculum sentences and dialogues organized by chapter with interactive Ruby
              Pinyin, dual-speed audio playback, and clean Word or PDF export.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-lg border border-[#D97706]/35 dark:border-[#F59E0B]/35 bg-[#D97706]/8 dark:bg-[#F59E0B]/12 text-[#92400E] dark:text-[#F59E0B] text-xs font-bold whitespace-nowrap shrink-0">
              <Maximize2 className="w-3.5 h-3.5 shrink-0" />
              <span>
                {layoutMode === 'compact-2col'
                  ? 'Print: A4 Portrait (2 / Line Compact)'
                  : 'Print: A4 Portrait (1 / Line)'}
              </span>
            </div>

            <button
              type="button"
              disabled={filteredSentenceCount === 0}
              onClick={handleExportWord}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-[#14532D] hover:bg-[#0D3B20] dark:bg-[#166534] dark:hover:bg-[#14532D] text-white text-xs sm:text-sm font-bold transition-colors disabled:opacity-45 whitespace-nowrap shrink-0"
            >
              {wordExported ? (
                <>
                  <Check className="w-4 h-4 shrink-0" />
                  <span>Word File Downloaded</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 shrink-0" />
                  <span>Download Word (.doc)</span>
                </>
              )}
            </button>

            <button
              type="button"
              disabled={filteredSentenceCount === 0}
              onClick={handlePrintPdf}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg border border-[#1C1917]/20 dark:border-[#F5F2EB]/20 bg-[#EDF2EE] dark:bg-[#0B110D] hover:border-[#14532D]/55 dark:hover:border-[#38B76E]/55 text-[#1C1917] dark:text-[#F5F2EB] text-xs sm:text-sm font-bold transition-colors disabled:opacity-45 whitespace-nowrap shrink-0"
            >
              <Printer className="w-4 h-4 text-[#D97706] dark:text-[#F59E0B] shrink-0" />
              <span>Print / Save PDF (B&amp;W)</span>
            </button>
          </div>
        </div>

        {/* Chapter filter + Ruby Pinyin toggle + Search */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold text-[#57534E] dark:text-[#A8A29E]">
              Filter sentences by chapter:
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Layout density switcher: 1 sentence/line vs 2 sentences/line compact */}
              <div
                role="group"
                aria-label="Sentence layout density"
                className="inline-flex items-center rounded-lg border border-[#1C1917]/15 dark:border-[#F5F2EB]/15 bg-[#EDF2EE] dark:bg-[#0B110D] p-0.5"
              >
                <button
                  type="button"
                  onClick={() => setLayoutMode('standard')}
                  aria-pressed={layoutMode === 'standard'}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 min-h-[34px] rounded-md text-xs font-bold transition-colors whitespace-nowrap ${
                    layoutMode === 'standard'
                      ? 'bg-[#14532D] dark:bg-[#166534] text-white shadow-xs'
                      : 'text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#F5F2EB]'
                  }`}
                >
                  <Rows3 className="w-3.5 h-3.5 shrink-0" />
                  <span>1 / Line</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLayoutMode('compact-2col')}
                  aria-pressed={layoutMode === 'compact-2col'}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 min-h-[34px] rounded-md text-xs font-bold transition-colors whitespace-nowrap ${
                    layoutMode === 'compact-2col'
                      ? 'bg-[#14532D] dark:bg-[#166534] text-white shadow-xs'
                      : 'text-[#57534E] dark:text-[#A8A29E] hover:text-[#1C1917] dark:hover:text-[#F5F2EB]'
                  }`}
                >
                  <Columns2 className="w-3.5 h-3.5 shrink-0" />
                  <span>2 / Line</span>
                </button>
              </div>

              <button
                type="button"
                onClick={togglePinyin}
                aria-pressed={showPinyin}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[38px] rounded-lg border text-xs font-bold transition-colors whitespace-nowrap ${
                  showPinyin
                    ? 'border-[#D97706]/40 dark:border-[#F59E0B]/40 bg-[#D97706]/10 dark:bg-[#F59E0B]/15 text-[#92400E] dark:text-[#F59E0B]'
                    : 'border-[#1C1917]/15 dark:border-[#F5F2EB]/15 bg-[#EDF2EE] dark:bg-[#0B110D] text-[#57534E] dark:text-[#A8A29E]'
                }`}
              >
                {showPinyin ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                <span>{showPinyin ? 'Hide Pinyin (Ruby)' : 'Show Pinyin (Ruby)'}</span>
              </button>

              <div className="relative w-56 sm:w-64">
                <Search className="w-3.5 h-3.5 text-[#57534E] dark:text-[#A8A29E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Hanzi, Pinyin, or meaning..."
                  className="w-full pl-9 pr-8 py-1.5 min-h-[38px] rounded-lg border border-[#1C1917]/15 dark:border-[#F5F2EB]/15 bg-[#EDF2EE] dark:bg-[#0B110D] text-xs text-[#1C1917] dark:text-[#F5F2EB] placeholder:text-[#57534E]/75 dark:placeholder:text-[#A8A29E]/75 focus:outline-none focus:border-[#14532D] dark:focus:border-[#38B76E]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-[#57534E] hover:text-[#14532D]"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedChapterId('all')}
              className={`px-3.5 py-2 min-h-[38px] rounded-lg border text-xs font-bold transition-colors whitespace-nowrap tabular-nums ${
                selectedChapterId === 'all'
                  ? 'border-[#14532D] dark:border-[#38B76E] bg-[#14532D] dark:bg-[#166534] text-white'
                  : 'border-[#1C1917]/12 dark:border-[#F5F2EB]/12 bg-[#EDF2EE] dark:bg-[#0B110D] text-[#1C1917] dark:text-[#F5F2EB] hover:border-[#14532D]/45'
              }`}
            >
              All Unlocked Chapters ({totalUnlockedSentences} sentences)
            </button>

            {CHAPTERS_DATA.map((ch) => {
              const unlocked = isChapterUnlocked(unlockedAccess, ch.id);
              const isActive = selectedChapterId === ch.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  title={`Chapter ${ch.id}: ${ch.subtitleAr} (${ch.sentences.length} sentences)`}
                  onClick={() => handleSelectChapter(ch)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-lg border text-xs font-bold transition-colors whitespace-nowrap tabular-nums ${
                    !unlocked
                      ? 'border-[#D97706]/25 dark:border-[#F59E0B]/25 bg-[#E3EBE5]/60 dark:bg-[#131C17] text-[#57534E] dark:text-[#A8A29E] hover:border-[#D97706]/55'
                      : isActive
                        ? 'border-[#14532D] dark:border-[#38B76E] bg-[#14532D] dark:bg-[#166534] text-white'
                        : 'border-[#1C1917]/12 dark:border-[#F5F2EB]/12 bg-white dark:bg-[#141E18] text-[#1C1917] dark:text-[#F5F2EB] hover:border-[#14532D]/45'
                  }`}
                >
                  {!unlocked && (
                    <Lock className="w-3 h-3 text-[#B45309] dark:text-[#F59E0B] shrink-0" />
                  )}
                  <span className="font-hanzi">第{ch.id}课</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#1C1917]/8 dark:border-[#F5F2EB]/8 text-xs text-[#57534E] dark:text-[#A8A29E]">
          <div className="flex flex-wrap items-center gap-2 tabular-nums">
            <span className="font-bold text-[#1C1917] dark:text-[#F5F2EB]">
              {activeScopeLabelAr}
            </span>
            <span aria-hidden="true">·</span>
            <span>Showing: {filteredSentenceCount} sentences</span>
          </div>
          <span>Click any sentence or audio button to listen (1.0x normal · 0.7x slow)</span>
        </div>
      </div>

      {/* On-screen grouped sentences */}
      <div className="no-print space-y-6">
        {filteredChapters.length === 0 ? (
          <div className="rounded-xl border border-[#1C1917]/12 dark:border-[#F5F2EB]/12 bg-white dark:bg-[#141E18] py-12 text-center space-y-2">
            <p className="text-base font-bold text-[#1C1917] dark:text-[#F5F2EB]">
              No matching sentences found
            </p>
            <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">
              Try clearing your search or selecting &ldquo;All Unlocked Chapters&rdquo;.
            </p>
          </div>
        ) : (
          filteredChapters.map((ch) => (
            <section
              key={ch.id}
              className="rounded-xl border border-[#1C1917]/12 dark:border-[#F5F2EB]/12 bg-white dark:bg-[#141E18] overflow-hidden shadow-xs"
            >
              <div className="px-4 sm:px-5 py-3.5 bg-[#E3EBE5]/75 dark:bg-[#25221F] border-b border-[#1C1917]/12 dark:border-[#F5F2EB]/12 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md border border-[#15803D]/30 dark:border-[#22C55E]/35 bg-[#15803D]/8 dark:bg-[#22C55E]/15 text-[#15803D] dark:text-[#22C55E] text-xs font-bold font-hanzi">
                    第{ch.id}课
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-[#1C1917] dark:text-[#F5F2EB]">
                    Chapter {ch.id}:{' '}
                    <span className="font-semibold text-[#57534E] dark:text-[#A8A29E]">
                      {ch.subtitleAr}
                    </span>
                  </h3>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xs font-bold text-[#57534E] dark:text-[#A8A29E] tabular-nums">
                    {ch.sentences.length} sentences
                  </span>
                  <button
                    type="button"
                    onClick={scrollToTopControls}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[#1C1917]/15 dark:border-[#F5F2EB]/15 bg-white dark:bg-[#141E18] hover:border-[#14532D]/50 text-[11px] font-bold text-[#57534E] dark:text-[#A8A29E] hover:text-[#14532D] dark:hover:text-[#38B76E] transition-colors whitespace-nowrap"
                  >
                    <span>Back to Top</span>
                    <ArrowUp className="w-3 h-3 shrink-0" />
                  </button>
                </div>
              </div>

              <div
                className={
                  layoutMode === 'compact-2col'
                    ? 'grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:gap-px bg-[#1C1917]/10 dark:bg-[#F5F2EB]/10'
                    : 'divide-y divide-[#1C1917]/10 dark:divide-[#F5F2EB]/10'
                }
              >
                {ch.sentences.map((s, idx) => {
                  const activeNormal = speakingKey === `${s.id}-1`;
                  const activeSlow = speakingKey === `${s.id}-0.7`;
                  return (
                    <div
                      key={s.id}
                      onClick={() => handlePlaySentence(s.id, s.hanzi, 1.0)}
                      className={`cursor-pointer transition-colors flex ${
                        layoutMode === 'compact-2col'
                          ? 'flex-col justify-between gap-2.5 px-3.5 py-3 bg-white dark:bg-[#141E18]'
                          : 'flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 sm:px-5 py-3.5'
                      } ${
                        activeNormal || activeSlow
                          ? '!bg-[#14532D]/8 dark:!bg-[#38B76E]/14'
                          : 'hover:bg-[#EDF2EE]/75 dark:hover:bg-[#25221F]/65'
                      }`}
                    >
                      <div className="flex items-start gap-2.5 sm:gap-3 min-w-0">
                        <span className="w-6 h-6 sm:w-7 sm:h-7 mt-0.5 rounded-md bg-[#E3EBE5] dark:bg-[#1C2921] text-[#57534E] dark:text-[#A8A29E] text-xs font-bold tabular-nums flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <div className="space-y-1 min-w-0">
                          <div
                            className={`font-bold text-[#1C1917] dark:text-[#F5F2EB] ${
                              layoutMode === 'compact-2col'
                                ? 'text-sm sm:text-base'
                                : 'text-base sm:text-lg'
                            }`}
                          >
                            <RubyChinese
                              hanzi={s.hanzi}
                              pinyin={s.pinyin}
                              showPinyin={showPinyin}
                            />
                          </div>
                          <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#A8A29E]">
                            {s.arabic}
                          </p>
                        </div>
                      </div>

                      <div
                        className={`flex items-center gap-1.5 shrink-0 ${
                          layoutMode === 'compact-2col'
                            ? 'self-end'
                            : 'self-end sm:self-center'
                        }`}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          onClick={() => handlePlaySentence(s.id, s.hanzi, 1.0)}
                          title="Listen at normal speed"
                          className={`inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[34px] rounded-md border text-xs font-bold tabular-nums transition-colors ${
                            activeNormal
                              ? 'border-[#14532D] dark:border-[#38B76E] bg-[#14532D] dark:bg-[#166534] text-white'
                              : 'border-[#1C1917]/15 dark:border-[#F5F2EB]/15 bg-[#EDF2EE] dark:bg-[#101813] text-[#1C1917] dark:text-[#F5F2EB] hover:border-[#14532D]/50'
                          }`}
                        >
                          <Volume2 className="w-3.5 h-3.5 shrink-0" />
                          <span>1.0x</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handlePlaySentence(s.id, s.hanzi, 0.7)}
                          title="Listen at slow speed"
                          className={`inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[34px] rounded-md border text-xs font-bold tabular-nums transition-colors ${
                            activeSlow
                              ? 'border-[#D97706] dark:border-[#F59E0B] bg-[#D97706] dark:bg-[#F59E0B] text-white dark:text-[#0B110D]'
                              : 'border-[#1C1917]/15 dark:border-[#F5F2EB]/15 bg-[#EDF2EE] dark:bg-[#101813] text-[#57534E] dark:text-[#A8A29E] hover:border-[#D97706]/50'
                          }`}
                        >
                          <span>0.7x</span>
                        </button>

                        <BookmarkNoteControls
                          itemType="sentence"
                          itemId={s.id}
                          chapterId={ch.id}
                          hanzi={s.hanzi}
                          pinyin={s.pinyin}
                          arabic={s.arabic}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))
        )}
      </div>

      {/* Black-and-white printable A4 Portrait sheet */}
      {filteredSentenceCount > 0 && (
        <div className="hidden print-only vocab-cat-print-sheet">
          <div className="vocab-cat-print-header">
            <h2>
              {COURSE_CONFIG.levelTitle} Dialogues &amp; Sentences Compilation —{' '}
              {COURSE_CONFIG.instructorName}
            </h2>
            <p>
              {activeScopeLabelAr} · Total Sentences: {filteredSentenceCount}
              {layoutMode === 'compact-2col' ? ' · Compact 2 Sentences / Line' : ''}
            </p>
          </div>

          {filteredChapters.map((ch) => {
            if (layoutMode === 'compact-2col') {
              const pairs: Array<[(typeof ch.sentences)[number], (typeof ch.sentences)[number] | null, number]> = [];
              for (let i = 0; i < ch.sentences.length; i += 2) {
                pairs.push([ch.sentences[i], ch.sentences[i + 1] ?? null, i + 1]);
              }

              return (
                <div key={`pdlg-${ch.id}`} className="vocab-cat-print-section">
                  <div className="vocab-cat-print-section-head">
                    <span className="font-hanzi" dir="ltr">
                      第{ch.id}课
                    </span>{' '}
                    — Chapter {ch.id}: {ch.subtitleAr} ({ch.sentences.length} sentences)
                  </div>
                  <table className="vocab-cat-print-table dlg-compact-print-table">
                    <thead>
                      <tr>
                        <th style={{ width: '5%' }}>#</th>
                        <th style={{ width: '45%' }}>
                          Chinese Sentence{showPinyin ? ', Pinyin' : ''} &amp; Meaning
                        </th>
                        <th style={{ width: '5%' }}>#</th>
                        <th style={{ width: '45%' }}>
                          Chinese Sentence{showPinyin ? ', Pinyin' : ''} &amp; Meaning
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {pairs.map(([left, right, leftNum]) => (
                        <tr key={`ps-pair-${left.id}`}>
                          <td className="cat-p-num tabular-nums">{leftNum}</td>
                          <td className="dlg-compact-cell" dir="ltr">
                            <div className="font-hanzi dlg-compact-hanzi">{left.hanzi}</div>
                            {showPinyin && (
                              <div className="font-pinyin dlg-compact-pinyin">{left.pinyin}</div>
                            )}
                            <div className="dlg-compact-meaning">{left.arabic}</div>
                          </td>
                          <td className="cat-p-num tabular-nums">{right ? leftNum + 1 : ''}</td>
                          <td className="dlg-compact-cell" dir="ltr">
                            {right ? (
                              <>
                                <div className="font-hanzi dlg-compact-hanzi">{right.hanzi}</div>
                                {showPinyin && (
                                  <div className="font-pinyin dlg-compact-pinyin">
                                    {right.pinyin}
                                  </div>
                                )}
                                <div className="dlg-compact-meaning">{right.arabic}</div>
                              </>
                            ) : null}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            }

            return (
              <div key={`pdlg-${ch.id}`} className="vocab-cat-print-section">
                <div className="vocab-cat-print-section-head">
                  <span className="font-hanzi" dir="ltr">
                    第{ch.id}课
                  </span>{' '}
                  — Chapter {ch.id}: {ch.subtitleAr} ({ch.sentences.length} sentences)
                </div>
                <table className="vocab-cat-print-table">
                  <thead>
                    <tr>
                      <th style={{ width: '6%' }}>#</th>
                      <th style={{ width: '52%' }}>
                        Chinese Sentence{showPinyin ? ' & Pinyin' : ''}
                      </th>
                      <th style={{ width: '42%' }}>Meaning / Translation</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ch.sentences.map((s, idx) => (
                      <tr key={`ps-${s.id}`}>
                        <td className="cat-p-num tabular-nums">{idx + 1}</td>
                        <td dir="ltr" style={{ textAlign: 'left' }}>
                          <div className="font-hanzi" style={{ fontWeight: 700, fontSize: '10.5pt' }}>
                            {s.hanzi}
                          </div>
                          {showPinyin && (
                            <div className="font-pinyin" style={{ fontSize: '8.5pt', color: '#111' }}>
                              {s.pinyin}
                            </div>
                          )}
                        </td>
                        <td className="cat-p-arabic">{s.arabic}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          })}

          <div className="vocab-cat-print-footer">
            {COURSE_CONFIG.displayTitle} · Prepared by {COURSE_CONFIG.instructorName} · Dialogues
            &amp; Sentences Bank
          </div>
        </div>
      )}
    </div>
  );
}
