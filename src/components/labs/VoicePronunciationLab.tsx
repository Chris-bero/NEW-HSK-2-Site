import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  MessageSquareText,
  Mic,
  MicOff,
  RotateCcw,
  Volume2,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CHAPTERS_DATA } from '../../data/chaptersData';
import { ChapterData } from '../../types';
import { isChapterUnlocked } from '../../utils/accessControl';
import { speakChinese, stopChineseSpeech } from '../../utils/speech';
import {
  extractRecognitionTranscripts,
  getSpeechEnvironment,
  mapSpeechRecognitionError,
  MicFeedbackMessage,
  queryMicrophonePermissionState,
  SpeechRecognitionErrorEventLike,
  SpeechRecognitionEventLike,
  SpeechRecognitionInstance,
} from '../../utils/speechRecognition';
import { RubyChinese } from '../RubyChinese';

interface VoicePronunciationLabProps {
  initialChapterId?: number;
  onSelectLockedChapter: (chapter: ChapterData) => void;
}

type MicStatus = 'idle' | 'starting' | 'listening';

const START_TIMEOUT_MS = 4500;
const MAX_LISTEN_MS = 12000;
const STOP_FALLBACK_MS = 1000;
const EARLY_END_THRESHOLD_MS = 1200;

interface SpeakingTargetItem {
  id: string;
  hanzi: string;
  pinyin: string;
  arabic: string;
}

interface CharMatchResult {
  char: string;
  isPunctuation: boolean;
  matched: boolean;
}

interface PronunciationEvaluation {
  heardTranscript: string;
  matchPercent: number;
  charResults: CharMatchResult[];
}

const PUNCTUATION_REGEX = /[\s，。？！、；：“”‘’（）()《》【】,.?!;:—\-·～~]/g;

function normalizeChineseForCompare(text: string): string {
  return text.replace(PUNCTUATION_REGEX, '').trim();
}

/**
 * LCS alignment comparing spoken Chinese transcript against the target text,
 * highlighting each character as matched (green) or missed/mismatched (red).
 */
function evaluatePronunciation(
  targetHanzi: string,
  candidates: string[]
): PronunciationEvaluation {
  const targetCleanChars = Array.from(normalizeChineseForCompare(targetHanzi));

  const scoreCandidate = (heardRaw: string) => {
    const heardCleanChars = Array.from(normalizeChineseForCompare(heardRaw));
    const n = targetCleanChars.length;
    const m = heardCleanChars.length;

    // Longest Common Subsequence (LCS) DP table
    const dp: number[][] = Array.from({ length: n + 1 }, () =>
      Array<number>(m + 1).fill(0)
    );
    for (let i = n - 1; i >= 0; i--) {
      for (let j = m - 1; j >= 0; j--) {
        if (targetCleanChars[i] === heardCleanChars[j]) {
          dp[i][j] = 1 + dp[i + 1][j + 1];
        } else {
          dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
        }
      }
    }

    const matchedIndices = new Set<number>();
    let i = 0;
    let j = 0;
    while (i < n && j < m) {
      if (targetCleanChars[i] === heardCleanChars[j]) {
        matchedIndices.add(i);
        i += 1;
        j += 1;
      } else if (dp[i + 1][j] >= dp[i][j + 1]) {
        i += 1;
      } else {
        j += 1;
      }
    }

    const matchPercent = n === 0 ? 100 : Math.round((matchedIndices.size / n) * 100);

    let cleanCursor = 0;
    const charResults: CharMatchResult[] = Array.from(targetHanzi).map((ch) => {
      if (normalizeChineseForCompare(ch).length === 0) {
        return { char: ch, isPunctuation: true, matched: true };
      }
      const isMatched = matchedIndices.has(cleanCursor);
      cleanCursor += 1;
      return { char: ch, isPunctuation: false, matched: isMatched };
    });

    return {
      heardTranscript: heardRaw.trim(),
      matchPercent,
      charResults,
    };
  };

  let best = scoreCandidate(candidates[0] ?? '');
  for (let idx = 1; idx < candidates.length; idx++) {
    const next = scoreCandidate(candidates[idx]);
    if (next.matchPercent > best.matchPercent) {
      best = next;
    }
  }
  return best;
}

export function VoicePronunciationLab({
  initialChapterId,
  onSelectLockedChapter,
}: VoicePronunciationLabProps) {
  const { unlockedAccess, showPinyin, togglePinyin } = useApp();

  const unlockedChapters = useMemo(
    () => CHAPTERS_DATA.filter((ch) => isChapterUnlocked(unlockedAccess, ch.id)),
    [unlockedAccess]
  );

  const defaultChapterId = useMemo(() => {
    if (
      initialChapterId &&
      unlockedChapters.some((ch) => ch.id === initialChapterId)
    ) {
      return initialChapterId;
    }
    return unlockedChapters[0]?.id ?? 1;
  }, [initialChapterId, unlockedChapters]);

  const [selectedChapterId, setSelectedChapterId] = useState<number>(defaultChapterId);
  const [practiceType, setPracticeType] = useState<'vocab' | 'sentences'>('vocab');
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const [micStatus, setMicStatus] = useState<MicStatus>('idle');
  const [interimText, setInterimText] = useState('');
  const [evaluation, setEvaluation] = useState<PronunciationEvaluation | null>(null);
  const [micFeedback, setMicFeedback] = useState<MicFeedbackMessage | null>(null);
  const [micPermission, setMicPermission] = useState<PermissionState | null>(null);
  const [speakingRate, setSpeakingRate] = useState<1.0 | 0.7 | null>(null);

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const sessionIdRef = useRef<number>(0);
  const hasFinalResultRef = useRef<boolean>(false);
  const hasErrorRef = useRef<boolean>(false);
  const manualStopRef = useRef<boolean>(false);
  const sessionStartedAtRef = useRef<number>(0);
  const latestCandidatesRef = useRef<string[]>([]);
  const activeTargetHanziRef = useRef<string>('');

  const startTimerRef = useRef<number | null>(null);
  const maxListenTimerRef = useRef<number | null>(null);
  const stopFallbackTimerRef = useRef<number | null>(null);

  const speechEnv = useMemo(() => getSpeechEnvironment(), []);
  const speechApiSupported = speechEnv.isSupported && speechEnv.isSecureContext;
  const isListening = micStatus === 'listening';
  const isStarting = micStatus === 'starting';

  const clearTimers = useCallback(() => {
    if (startTimerRef.current !== null) {
      window.clearTimeout(startTimerRef.current);
      startTimerRef.current = null;
    }
    if (maxListenTimerRef.current !== null) {
      window.clearTimeout(maxListenTimerRef.current);
      maxListenTimerRef.current = null;
    }
    if (stopFallbackTimerRef.current !== null) {
      window.clearTimeout(stopFallbackTimerRef.current);
      stopFallbackTimerRef.current = null;
    }
  }, []);

  const detachAndAbortRecognition = useCallback(() => {
    clearTimers();
    sessionIdRef.current += 1;
    const rec = recognitionRef.current;
    recognitionRef.current = null;
    if (rec) {
      rec.onstart = null;
      rec.onresult = null;
      rec.onerror = null;
      rec.onend = null;
      rec.onnomatch = null;
      try {
        rec.abort();
      } catch {
        // ignore abort errors on already-stopped instances
      }
    }
    setMicStatus('idle');
    setInterimText('');
  }, [clearTimers]);

  useEffect(() => {
    let active = true;
    queryMicrophonePermissionState().then((state) => {
      if (active && state) {
        setMicPermission(state);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (
      initialChapterId &&
      unlockedChapters.some((ch) => ch.id === initialChapterId)
    ) {
      detachAndAbortRecognition();
      setSelectedChapterId(initialChapterId);
      setActiveIndex(0);
      setEvaluation(null);
      setMicFeedback(null);
    }
  }, [initialChapterId, unlockedChapters, detachAndAbortRecognition]);

  const activeChapter = useMemo(
    () =>
      unlockedChapters.find((ch) => ch.id === selectedChapterId) ??
      unlockedChapters[0] ??
      CHAPTERS_DATA[0],
    [selectedChapterId, unlockedChapters]
  );

  const items = useMemo<SpeakingTargetItem[]>(() => {
    if (practiceType === 'vocab') {
      return activeChapter.vocab.map((v) => ({
        id: v.id,
        hanzi: v.hanzi,
        pinyin: v.pinyin,
        arabic: v.arabic,
      }));
    }
    return activeChapter.sentences.map((s) => ({
      id: s.id,
      hanzi: s.hanzi,
      pinyin: s.pinyin,
      arabic: s.arabic,
    }));
  }, [activeChapter, practiceType]);

  const safeIndex = Math.min(activeIndex, Math.max(0, items.length - 1));
  const currentItem = items[safeIndex] ?? null;

  const requestGracefulStop = useCallback(() => {
    const rec = recognitionRef.current;
    if (!rec) {
      clearTimers();
      setMicStatus('idle');
      return;
    }

    manualStopRef.current = true;
    const activeSessionId = sessionIdRef.current;

    if (maxListenTimerRef.current !== null) {
      window.clearTimeout(maxListenTimerRef.current);
      maxListenTimerRef.current = null;
    }

    try {
      rec.stop();
    } catch {
      detachAndAbortRecognition();
      return;
    }

    // Guarantee UI cannot remain stuck if the browser fails to emit onend after stop()
    if (stopFallbackTimerRef.current !== null) {
      window.clearTimeout(stopFallbackTimerRef.current);
    }
    stopFallbackTimerRef.current = window.setTimeout(() => {
      if (sessionIdRef.current !== activeSessionId) return;
      const pendingCandidates = latestCandidatesRef.current;
      const targetHanzi = activeTargetHanziRef.current;
      const alreadyEvaluated = hasFinalResultRef.current;
      detachAndAbortRecognition();
      if (!alreadyEvaluated && pendingCandidates.length > 0 && targetHanzi) {
        setEvaluation(evaluatePronunciation(targetHanzi, pendingCandidates));
      }
    }, STOP_FALLBACK_MS);
  }, [clearTimers, detachAndAbortRecognition]);

  useEffect(() => {
    return () => {
      detachAndAbortRecognition();
      stopChineseSpeech();
    };
  }, [detachAndAbortRecognition]);

  const handleSelectChapter = (ch: ChapterData) => {
    if (!isChapterUnlocked(unlockedAccess, ch.id)) {
      onSelectLockedChapter(ch);
      return;
    }
    detachAndAbortRecognition();
    setSelectedChapterId(ch.id);
    setActiveIndex(0);
    setEvaluation(null);
    setMicFeedback(null);
  };

  const handleChangeType = (type: 'vocab' | 'sentences') => {
    detachAndAbortRecognition();
    setPracticeType(type);
    setActiveIndex(0);
    setEvaluation(null);
    setMicFeedback(null);
  };

  const handleSelectIndex = (idx: number) => {
    detachAndAbortRecognition();
    setActiveIndex(idx);
    setEvaluation(null);
    setMicFeedback(null);
  };

  const handlePlayTarget = (rate: 1.0 | 0.7) => {
    if (!currentItem) return;
    detachAndAbortRecognition();
    if (speakingRate === rate) {
      stopChineseSpeech();
      setSpeakingRate(null);
      return;
    }
    setSpeakingRate(rate);
    const ok = speakChinese(currentItem.hanzi, rate, {
      onEnd: () => setSpeakingRate(null),
      onError: () => setSpeakingRate(null),
    });
    if (!ok) setSpeakingRate(null);
  };

  const handleToggleMic = () => {
    if (!currentItem) return;

    if (micStatus === 'listening') {
      requestGracefulStop();
      return;
    }

    if (micStatus === 'starting') {
      detachAndAbortRecognition();
      return;
    }

    const env = getSpeechEnvironment();
    if (!env.isSecureContext) {
      setMicFeedback(mapSpeechRecognitionError('insecure-context', env));
      return;
    }
    if (!env.isSupported || !env.constructor) {
      setMicFeedback(mapSpeechRecognitionError('unsupported', env));
      return;
    }

    // Abort any lingering instance before starting a fresh session
    detachAndAbortRecognition();
    stopChineseSpeech();
    setSpeakingRate(null);
    setMicFeedback(null);
    setInterimText('');
    setEvaluation(null);

    const sessionId = sessionIdRef.current + 1;
    sessionIdRef.current = sessionId;
    hasFinalResultRef.current = false;
    hasErrorRef.current = false;
    manualStopRef.current = false;
    latestCandidatesRef.current = [];
    activeTargetHanziRef.current = currentItem.hanzi;
    sessionStartedAtRef.current = Date.now();

    const targetHanzi = currentItem.hanzi;

    try {
      const recognition = new env.constructor();
      recognition.lang = 'zh-CN';
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.maxAlternatives = 4;

      recognition.onstart = () => {
        if (sessionIdRef.current !== sessionId) return;
        if (startTimerRef.current !== null) {
          window.clearTimeout(startTimerRef.current);
          startTimerRef.current = null;
        }
        sessionStartedAtRef.current = Date.now();
        setMicPermission('granted');
        setMicStatus('listening');

        maxListenTimerRef.current = window.setTimeout(() => {
          if (sessionIdRef.current !== sessionId) return;
          try {
            recognition.stop();
          } catch {
            detachAndAbortRecognition();
          }
        }, MAX_LISTEN_MS);
      };

      recognition.onresult = (event: SpeechRecognitionEventLike) => {
        if (sessionIdRef.current !== sessionId) return;
        const { isFinal, candidates, interimPreview } = extractRecognitionTranscripts(event);
        if (candidates.length > 0) {
          latestCandidatesRef.current = candidates;
        }

        if (isFinal && candidates.length > 0) {
          hasFinalResultRef.current = true;
          setInterimText('');
          setMicFeedback(null);
          setEvaluation(evaluatePronunciation(targetHanzi, candidates));
        } else if (interimPreview) {
          setInterimText(interimPreview);
        }
      };

      recognition.onnomatch = () => {
        if (sessionIdRef.current !== sessionId) return;
        if (!hasFinalResultRef.current && latestCandidatesRef.current.length === 0) {
          hasErrorRef.current = true;
          setMicFeedback(mapSpeechRecognitionError('nomatch', env));
        }
      };

      recognition.onerror = (event: SpeechRecognitionErrorEventLike) => {
        if (sessionIdRef.current !== sessionId) return;
        clearTimers();
        hasErrorRef.current = true;
        setMicStatus('idle');
        setInterimText('');

        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setMicPermission('denied');
        }

        const mapped = mapSpeechRecognitionError(event.error, env);
        if (mapped) {
          setMicFeedback(mapped);
        }
      };

      recognition.onend = () => {
        if (sessionIdRef.current !== sessionId) return;
        clearTimers();
        recognitionRef.current = null;
        setMicStatus('idle');
        setInterimText('');

        if (!hasFinalResultRef.current && !hasErrorRef.current) {
          if (latestCandidatesRef.current.length > 0) {
            hasFinalResultRef.current = true;
            setMicFeedback(null);
            setEvaluation(evaluatePronunciation(targetHanzi, latestCandidatesRef.current));
          } else if (!manualStopRef.current) {
            const elapsedMs = Date.now() - sessionStartedAtRef.current;
            const code = elapsedMs < EARLY_END_THRESHOLD_MS ? 'ended-early' : 'no-speech';
            setMicFeedback(mapSpeechRecognitionError(code, env));
          }
        }
      };

      recognitionRef.current = recognition;
      setMicStatus('starting');

      startTimerRef.current = window.setTimeout(() => {
        if (sessionIdRef.current !== sessionId) return;
        detachAndAbortRecognition();
        setMicFeedback(mapSpeechRecognitionError('start-timeout', env));
      }, START_TIMEOUT_MS);

      recognition.start();
    } catch (err) {
      detachAndAbortRecognition();
      const errName = err instanceof Error ? err.name : '';
      if (errName === 'NotAllowedError' || errName === 'SecurityError') {
        setMicPermission('denied');
        setMicFeedback(mapSpeechRecognitionError('not-allowed', env));
      } else {
        setMicFeedback(mapSpeechRecognitionError('audio-capture', env));
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Browser / HTTPS compatibility notice if SpeechRecognition is unavailable */}
      {!speechApiSupported && (
        <div className="rounded-xl border border-[#D97706]/40 dark:border-[#F59E0B]/40 bg-[#D97706]/10 dark:bg-[#F59E0B]/15 p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-[#B45309] dark:text-[#F59E0B] shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs sm:text-sm text-[#78350F] dark:text-[#FDE68A]">
            <p className="font-bold">
              {!speechEnv.isSecureContext
                ? 'HTTPS is required for live Chinese speech recognition'
                : 'Your browser does not support live speech recognition (Web Speech API)'}
            </p>
            <p className="leading-relaxed">
              To use the microphone Speaking Voice Trainer for Mandarin (<code>zh-CN</code>), open
              the portal in <strong>Google Chrome</strong> or <strong>Microsoft Edge</strong> over
              HTTPS. You can still listen to native Chinese pronunciation at two speeds (1.0x and
              0.7x) below.
            </p>
          </div>
        </div>
      )}

      {/* Chapter selector + Vocabulary / Sentences toggle */}
      <div className="rounded-xl border border-[#1C1917]/12 dark:border-[#F5F2EB]/12 bg-white dark:bg-[#141E18] p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div
            role="radiogroup"
            aria-label="Speaking practice mode"
            className="inline-flex flex-wrap max-w-full p-1 rounded-lg border border-[#1C1917]/12 dark:border-[#F5F2EB]/12 bg-[#E3EBE5] dark:bg-[#101813] gap-1 self-start"
          >
            <button
              type="button"
              role="radio"
              aria-checked={practiceType === 'vocab'}
              onClick={() => handleChangeType('vocab')}
              className={`inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 min-h-[40px] rounded-md text-xs sm:text-sm font-bold transition-colors ${
                practiceType === 'vocab'
                  ? 'bg-white dark:bg-[#1C2921] text-[#14532D] dark:text-[#38B76E] shadow-xs'
                  : 'text-[#57534E] dark:text-[#A8A29E]'
              }`}
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>Chapter Vocabulary ({activeChapter.vocab.length})</span>
            </button>

            <button
              type="button"
              role="radio"
              aria-checked={practiceType === 'sentences'}
              onClick={() => handleChangeType('sentences')}
              className={`inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 min-h-[40px] rounded-md text-xs sm:text-sm font-bold transition-colors ${
                practiceType === 'sentences'
                  ? 'bg-white dark:bg-[#1C2921] text-[#15803D] dark:text-[#22C55E] shadow-xs'
                  : 'text-[#57534E] dark:text-[#A8A29E]'
              }`}
            >
              <MessageSquareText className="w-4 h-4 shrink-0" />
              <span>Sentences & Dialogues ({activeChapter.sentences.length})</span>
            </button>
          </div>

          <button
            type="button"
            onClick={togglePinyin}
            aria-pressed={showPinyin}
            className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg border text-xs font-bold transition-colors self-start sm:self-auto ${
              showPinyin
                ? 'border-[#D97706]/40 dark:border-[#F59E0B]/40 bg-[#D97706]/10 dark:bg-[#F59E0B]/15 text-[#92400E] dark:text-[#F59E0B]'
                : 'border-[#1C1917]/15 dark:border-[#F5F2EB]/15 bg-[#EDF2EE] dark:bg-[#101813] text-[#57534E] dark:text-[#A8A29E]'
            }`}
          >
            {showPinyin ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>{showPinyin ? 'Hide Pinyin' : 'Show Pinyin'}</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {CHAPTERS_DATA.map((ch) => {
            const unlocked = isChapterUnlocked(unlockedAccess, ch.id);
            const isActive = activeChapter.id === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => handleSelectChapter(ch)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-lg border text-xs font-bold transition-colors whitespace-nowrap tabular-nums ${
                  !unlocked
                    ? 'border-[#D97706]/25 dark:border-[#F59E0B]/25 bg-[#E3EBE5]/60 dark:bg-[#131C17] text-[#57534E] dark:text-[#A8A29E] hover:border-[#D97706]/55'
                    : isActive
                      ? 'border-[#14532D] dark:border-[#38B76E] bg-[#14532D] dark:bg-[#166534] text-white'
                      : 'border-[#1C1917]/12 dark:border-[#F5F2EB]/12 bg-[#EDF2EE] dark:bg-[#101813] text-[#1C1917] dark:text-[#F5F2EB] hover:border-[#14532D]/45'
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

      {/* Interactive speaking practice workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Quick item picker sidebar */}
        <aside className="order-2 lg:order-1 lg:col-span-4 rounded-xl border border-[#1C1917]/12 dark:border-[#F5F2EB]/12 bg-white dark:bg-[#141E18] overflow-hidden">
          <div className="px-4 py-3 bg-[#E3EBE5]/75 dark:bg-[#25221F] border-b border-[#1C1917]/10 dark:border-[#F5F2EB]/10 flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#1C1917] dark:text-[#F5F2EB]">
              {activeChapter.titleAr} {practiceType === 'vocab' ? 'Vocabulary' : 'Sentences'}
            </h3>
            <span className="text-xs font-semibold text-[#57534E] dark:text-[#A8A29E] tabular-nums">
              {safeIndex + 1} / {items.length}
            </span>
          </div>

          <div className="max-h-[220px] lg:max-h-[460px] overflow-y-auto divide-y divide-[#1C1917]/8 dark:divide-[#F5F2EB]/8">
            {items.map((item, idx) => {
              const isSelected = idx === safeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectIndex(idx)}
                  className={`w-full text-left px-4 py-3 flex items-center justify-between gap-2.5 transition-colors ${
                    isSelected
                      ? 'bg-[#14532D]/10 dark:bg-[#38B76E]/15 border-l-4 border-[#14532D] dark:border-[#38B76E]'
                      : 'hover:bg-[#EDF2EE] dark:hover:bg-[#25221F]'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-[11px] font-bold text-[#57534E] dark:text-[#A8A29E] tabular-nums w-5 shrink-0">
                      {idx + 1}
                    </span>
                    <span className="font-hanzi text-base font-bold text-[#1C1917] dark:text-[#F5F2EB] truncate">
                      {item.hanzi}
                    </span>
                  </div>
                  <span className="text-xs text-[#57534E] dark:text-[#A8A29E] truncate max-w-[115px]">
                    {item.arabic}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Pronunciation & microphone card */}
        {currentItem && (
          <div className="order-1 lg:order-2 lg:col-span-8 rounded-xl border border-[#1C1917]/12 dark:border-[#F5F2EB]/12 bg-white dark:bg-[#141E18] p-6 sm:p-8 space-y-6">
            {/* Top item pagination */}
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#1C1917]/10 dark:border-[#F5F2EB]/10">
              <span className="text-xs font-bold text-[#57534E] dark:text-[#A8A29E] tabular-nums">
                {activeChapter.titleAr} (第{activeChapter.id}课) · Item {safeIndex + 1} of{' '}
                {items.length}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={safeIndex === 0}
                  onClick={() => handleSelectIndex(safeIndex - 1)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 min-h-[36px] rounded-lg border border-[#1C1917]/15 dark:border-[#F5F2EB]/15 text-xs font-bold text-[#1C1917] dark:text-[#F5F2EB] disabled:opacity-40"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  disabled={safeIndex >= items.length - 1}
                  onClick={() => handleSelectIndex(safeIndex + 1)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 min-h-[36px] rounded-lg border border-[#1C1917]/15 dark:border-[#F5F2EB]/15 text-xs font-bold text-[#1C1917] dark:text-[#F5F2EB] disabled:opacity-40"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Target Chinese text + audio playback */}
            <div className="text-center space-y-4 py-2">
              <div className="text-2xl sm:text-4xl font-bold text-[#1C1917] dark:text-[#F5F2EB] flex justify-center">
                <RubyChinese
                  hanzi={currentItem.hanzi}
                  pinyin={currentItem.pinyin}
                  showPinyin={showPinyin}
                />
              </div>

              <p className="text-sm sm:text-base font-semibold text-[#57534E] dark:text-[#A8A29E]">
                {currentItem.arabic}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => handlePlayTarget(1.0)}
                  className={`inline-flex items-center gap-2 px-4 py-2 min-h-[42px] rounded-lg border text-xs sm:text-sm font-bold transition-colors ${
                    speakingRate === 1.0
                      ? 'border-[#14532D] dark:border-[#38B76E] bg-[#14532D] dark:bg-[#166534] text-white'
                      : 'border-[#1C1917]/15 dark:border-[#F5F2EB]/15 bg-[#EDF2EE] dark:bg-[#101813] text-[#1C1917] dark:text-[#F5F2EB] hover:border-[#14532D]/50'
                  }`}
                >
                  <Volume2 className="w-4 h-4 shrink-0" />
                  <span>Listen (1.0x)</span>
                </button>

                <button
                  type="button"
                  onClick={() => handlePlayTarget(0.7)}
                  className={`inline-flex items-center gap-2 px-4 py-2 min-h-[42px] rounded-lg border text-xs sm:text-sm font-bold transition-colors ${
                    speakingRate === 0.7
                      ? 'border-[#D97706] dark:border-[#F59E0B] bg-[#D97706] dark:bg-[#F59E0B] text-white dark:text-[#0B110D]'
                      : 'border-[#1C1917]/15 dark:border-[#F5F2EB]/15 bg-[#EDF2EE] dark:bg-[#101813] text-[#57534E] dark:text-[#A8A29E] hover:border-[#D97706]/50'
                  }`}
                >
                  <span>Slow Audio (0.7x)</span>
                </button>
              </div>
            </div>

            {/* Animated microphone trigger */}
            <div className="flex flex-col items-center justify-center gap-3 pt-2">
              <div className="relative">
                {isListening && (
                  <span
                    aria-hidden="true"
                    className="absolute -inset-2 rounded-full bg-[#14532D]/25 dark:bg-[#38B76E]/30 animate-ping"
                  />
                )}
                <button
                  type="button"
                  onClick={handleToggleMic}
                  aria-live="polite"
                  className={`relative z-10 inline-flex items-center justify-center gap-2.5 px-7 py-4 min-h-[56px] rounded-full text-sm sm:text-base font-bold transition-all shadow-sm ${
                    !speechApiSupported
                      ? 'bg-[#57534E]/80 dark:bg-[#44403C] text-white cursor-not-allowed opacity-80'
                      : isListening
                        ? 'bg-[#14532D] dark:bg-[#166534] text-white scale-105'
                        : isStarting
                          ? 'bg-[#14532D]/85 dark:bg-[#166534]/85 text-white'
                          : 'bg-[#1C1917] hover:bg-[#14532D] dark:bg-[#F5F2EB] dark:hover:bg-[#166534] text-white dark:text-[#0B110D] dark:hover:text-white'
                  }`}
                >
                  {isStarting ? (
                    <>
                      <Loader2 className="w-5 h-5 shrink-0 animate-spin" />
                      <span>Connecting Microphone...</span>
                    </>
                  ) : isListening ? (
                    <>
                      <MicOff className="w-5 h-5 shrink-0" />
                      <span>Listening... Tap to Stop</span>
                    </>
                  ) : (
                    <>
                      <Mic className="w-5 h-5 shrink-0" />
                      <span>Start Speaking in Chinese</span>
                    </>
                  )}
                </button>
              </div>

              {isStarting && (
                <p className="text-xs font-semibold text-[#57534E] dark:text-[#A8A29E] text-center">
                  Requesting microphone access for Mandarin (zh-CN)...
                </p>
              )}

              {isListening && (
                <p className="text-xs sm:text-sm font-semibold text-[#14532D] dark:text-[#38B76E] text-center">
                  {interimText
                    ? `Hearing: "${interimText}"`
                    : 'Speak clearly in Mandarin Chinese (zh-CN)...'}
                </p>
              )}

              {!isListening && !isStarting && !micFeedback && micPermission === 'denied' && speechApiSupported && (
                <p className="text-xs font-medium text-[#B45309] dark:text-[#F59E0B] text-center max-w-md">
                  Microphone permission is currently blocked in this browser. Allow microphone access
                  in site settings before speaking.
                </p>
              )}

              {micFeedback && (
                <div
                  role="alert"
                  className={`w-full max-w-lg rounded-xl border p-3.5 sm:p-4 flex items-start gap-3 text-left ${
                    micFeedback.severity === 'error'
                      ? 'border-[#B91C1C]/35 dark:border-[#EF4444]/40 bg-[#B91C1C]/8 dark:bg-[#EF4444]/12'
                      : 'border-[#D97706]/40 dark:border-[#F59E0B]/40 bg-[#D97706]/10 dark:bg-[#F59E0B]/12'
                  }`}
                >
                  {micFeedback.severity === 'error' ? (
                    <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#B91C1C] dark:text-[#EF4444] shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-[#B45309] dark:text-[#F59E0B] shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1 min-w-0 space-y-1">
                    <p
                      className={`text-xs sm:text-sm font-bold ${
                        micFeedback.severity === 'error'
                          ? 'text-[#991B1B] dark:text-[#FCA5A5]'
                          : 'text-[#92400E] dark:text-[#FDE68A]'
                      }`}
                    >
                      {micFeedback.title}
                    </p>
                    <p className="text-xs leading-relaxed text-[#44403C] dark:text-[#D6D3D1]">
                      {micFeedback.detail}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label="Dismiss microphone notice"
                    onClick={() => setMicFeedback(null)}
                    className="p-1 rounded-md text-[#57534E] hover:text-[#1C1917] dark:text-[#A8A29E] dark:hover:text-[#F5F2EB] shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Pronunciation evaluation & character diff card */}
            {evaluation && (
              <div
                className={`rounded-xl border p-5 space-y-4 ${
                  evaluation.matchPercent >= 80
                    ? 'border-[#15803D]/40 dark:border-[#22C55E]/40 bg-[#15803D]/8 dark:bg-[#22C55E]/12'
                    : evaluation.matchPercent >= 50
                      ? 'border-[#D97706]/40 dark:border-[#F59E0B]/40 bg-[#D97706]/8 dark:bg-[#F59E0B]/12'
                      : 'border-[#B91C1C]/40 dark:border-[#EF4444]/40 bg-[#B91C1C]/8 dark:bg-[#EF4444]/12'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle2
                      className={`w-5 h-5 shrink-0 ${
                        evaluation.matchPercent >= 80
                          ? 'text-[#15803D] dark:text-[#22C55E]'
                          : evaluation.matchPercent >= 50
                            ? 'text-[#B45309] dark:text-[#F59E0B]'
                            : 'text-[#B91C1C] dark:text-[#EF4444]'
                      }`}
                    />
                    <span className="text-sm sm:text-base font-bold text-[#1C1917] dark:text-[#F5F2EB]">
                      {evaluation.matchPercent >= 85
                        ? 'Excellent! Very clear and accurate pronunciation.'
                        : evaluation.matchPercent >= 60
                          ? 'Very good! Practice the characters highlighted in red.'
                          : 'Good effort! Listen to the slow audio (0.7x) and try again.'}
                    </span>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-lg text-sm font-bold tabular-nums ${
                      evaluation.matchPercent >= 80
                        ? 'bg-[#15803D] text-white'
                        : evaluation.matchPercent >= 50
                          ? 'bg-[#D97706] text-white'
                          : 'bg-[#B91C1C] text-white'
                    }`}
                  >
                    Match: {evaluation.matchPercent}%
                  </span>
                </div>

                {/* Character comparison: green = matched, red = retry */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-lg bg-white dark:bg-[#141E18] border border-[#1C1917]/10 dark:border-[#F5F2EB]/10 p-3.5 space-y-1.5">
                    <p className="text-[11px] font-bold text-[#57534E] dark:text-[#A8A29E]">
                      Target analysis (Green = matched · Red = needs practice):
                    </p>
                    <div className="font-hanzi text-2xl font-bold tracking-wide" dir="ltr">
                      {evaluation.charResults.map((res, i) => (
                        <span
                          key={i}
                          className={
                            res.isPunctuation
                              ? 'text-[#57534E] dark:text-[#A8A29E]'
                              : res.matched
                                ? 'text-[#15803D] dark:text-[#22C55E]'
                                : 'text-[#B91C1C] dark:text-[#EF4444] underline decoration-wavy underline-offset-4'
                          }
                        >
                          {res.char}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-lg bg-white dark:bg-[#141E18] border border-[#1C1917]/10 dark:border-[#F5F2EB]/10 p-3.5 space-y-1.5">
                    <p className="text-[11px] font-bold text-[#57534E] dark:text-[#A8A29E]">
                      Detected speech:
                    </p>
                    <p
                      className="font-hanzi text-2xl font-bold text-[#1C1917] dark:text-[#F5F2EB]"
                      dir="ltr"
                    >
                      {evaluation.heardTranscript || '—'}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={handleToggleMic}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#1C1917]/15 dark:border-[#F5F2EB]/15 bg-white dark:bg-[#141E18] text-xs font-bold text-[#1C1917] dark:text-[#F5F2EB] hover:border-[#14532D]/50"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Try Again</span>
                  </button>

                  {safeIndex < items.length - 1 && (
                    <button
                      type="button"
                      onClick={() => handleSelectIndex(safeIndex + 1)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#15803D] hover:bg-[#166534] dark:bg-[#22C55E] dark:text-[#0B110D] text-white text-xs font-bold"
                    >
                      <span>Next Item</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
