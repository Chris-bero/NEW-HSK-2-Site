import { useEffect, useState } from 'react';
import { CheckCircle2, Gauge, Volume2, XCircle } from 'lucide-react';
import { DrillQuestion, QuizMode } from '../../types';
import {
  initChineseVoices,
  isSpeechSupported,
  speakChinese,
  stopChineseSpeech,
} from '../../utils/speech';

interface ListeningDrillProps {
  question: DrillQuestion;
  mode: QuizMode;
  showPinyin: boolean;
  selectedOptionId?: string;
  isLocked: boolean;
  onSelectOption: (optionId: string, label: string, isCorrect: boolean) => void;
}

export function ListeningDrill({
  question,
  mode,
  showPinyin,
  selectedOptionId,
  isLocked,
  onSelectOption,
}: ListeningDrillProps) {
  const showFeedback = mode === 'practice' && isLocked;
  const [speechError, setSpeechError] = useState(false);
  const [activeSpeed, setActiveSpeed] = useState<'normal' | 'slow' | null>(null);
  const supported = isSpeechSupported();

  useEffect(() => {
    return initChineseVoices();
  }, []);

  useEffect(() => {
    setSpeechError(false);
    setActiveSpeed(null);
    return () => {
      stopChineseSpeech();
    };
  }, [question.id]);

  const handlePlay = (rate: number, speedKey: 'normal' | 'slow') => {
    if (!question.audioText) return;
    setActiveSpeed(speedKey);
    const ok = speakChinese(question.audioText, rate);
    if (!ok) {
      setSpeechError(true);
    }
    window.setTimeout(() => setActiveSpeed(null), 900);
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Browser Web Speech API listening panel */}
      <div className="neo-frame rounded-xl py-6 px-4 sm:py-8 sm:px-6 text-center space-y-4 bg-white dark:bg-[#141E18]">
        <p className="text-xs font-semibold text-[#57534E] dark:text-[#A8A29E]">
          Tap to listen to the Chinese pronunciation, then select the matching character
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5">
          <button
            type="button"
            disabled={!supported}
            onClick={() => handlePlay(1.0, 'normal')}
            className={`inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 min-h-[46px] sm:min-h-[48px] rounded-lg font-bold text-sm whitespace-nowrap transition-colors ${
              activeSpeed === 'normal'
                ? 'bg-[#0D3B20] dark:bg-[#14532D] text-white'
                : 'bg-[#14532D] hover:bg-[#0D3B20] dark:bg-[#166534] dark:hover:bg-[#14532D] text-white'
            } disabled:opacity-50`}
          >
            <Volume2 className="w-5 h-5 shrink-0" />
            <span>Normal Speed</span>
          </button>

          <button
            type="button"
            disabled={!supported}
            onClick={() => handlePlay(0.7, 'slow')}
            className={`inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 min-h-[46px] sm:min-h-[48px] rounded-lg border font-bold text-sm whitespace-nowrap transition-colors ${
              activeSpeed === 'slow'
                ? 'border-[#D97706] dark:border-[#F59E0B] bg-[#D97706]/15 dark:bg-[#F59E0B]/20 text-[#92400E] dark:text-[#F59E0B]'
                : 'border-[#1C1917]/15 dark:border-[#F5F2EB]/15 bg-[#EDF2EE] dark:bg-[#0B110D] hover:border-[#D97706]/60 text-[#1C1917] dark:text-[#F5F2EB]'
            } disabled:opacity-50`}
          >
            <Gauge className="w-4 h-4 text-[#D97706] dark:text-[#F59E0B] shrink-0" />
            <span>Slow (0.7×)</span>
          </button>
        </div>

        {(!supported || speechError) && (
          <p className="text-xs text-[#B91C1C] dark:text-[#EF4444]">
            Your current browser does not directly support Chinese speech synthesis.
          </p>
        )}

        {showFeedback && question.meaningDisplay && (
          <p className="text-sm text-[#57534E] dark:text-[#A8A29E]">
            Meaning:{' '}
            <strong className="text-[#1C1917] dark:text-[#F5F2EB]">{question.meaningDisplay}</strong>
          </p>
        )}
      </div>

      {/* Chinese character options */}
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
        {(question.options ?? []).map((opt) => {
          const isSelected = selectedOptionId === opt.id;
          const isCorrectOption = opt.id === question.correctOptionId;

          let cardClass =
            'border-[#1C1917]/12 dark:border-[#F5F2EB]/12 bg-white dark:bg-[#141E18] hover:border-[#14532D]/45 dark:hover:border-[#38B76E]/45 text-[#1C1917] dark:text-[#F5F2EB]';

          if (showFeedback) {
            if (isCorrectOption) {
              cardClass =
                'border-[#15803D] dark:border-[#22C55E] bg-[#15803D]/10 dark:bg-[#22C55E]/15 text-[#15803D] dark:text-[#22C55E]';
            } else if (isSelected && !isCorrectOption) {
              cardClass =
                'border-[#B91C1C] dark:border-[#EF4444] bg-[#B91C1C]/10 dark:bg-[#EF4444]/15 text-[#B91C1C] dark:text-[#EF4444]';
            } else {
              cardClass =
                'border-[#1C1917]/8 dark:border-[#F5F2EB]/8 bg-[#EDF2EE]/50 dark:bg-[#131C17] opacity-60 text-[#57534E] dark:text-[#A8A29E]';
            }
          } else if (isSelected) {
            cardClass =
              'border-[#14532D] dark:border-[#38B76E] bg-[#14532D]/8 dark:bg-[#38B76E]/14 text-[#1C1917] dark:text-[#F5F2EB] ring-1 ring-[#14532D]/30 dark:ring-[#38B76E]/30';
          }

          return (
            <button
              key={opt.id}
              type="button"
              disabled={showFeedback}
              onClick={() => onSelectOption(opt.id, opt.label, isCorrectOption)}
              className={`min-h-[68px] sm:min-h-[78px] px-3.5 py-3 sm:px-5 sm:py-4 rounded-xl border flex items-center justify-between gap-2 sm:gap-3 transition-all duration-150 ${cardClass}`}
            >
              <div className="flex flex-col items-start text-left min-w-0">
                <span className="font-hanzi text-2xl sm:text-3xl font-bold leading-tight">
                  {opt.label}
                </span>
                {showPinyin && opt.subLabel && (
                  <span className="font-pinyin text-xs sm:text-sm text-[#57534E] dark:text-[#A8A29E] mt-1 truncate max-w-full">
                    {opt.subLabel}
                  </span>
                )}
              </div>
              {showFeedback && isCorrectOption && <CheckCircle2 className="w-5 h-5 shrink-0" />}
              {showFeedback && isSelected && !isCorrectOption && (
                <XCircle className="w-5 h-5 shrink-0" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
