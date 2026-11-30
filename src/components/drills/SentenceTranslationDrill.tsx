import { CheckCircle2, XCircle } from 'lucide-react';
import { DrillQuestion, QuizMode } from '../../types';
import { SpeakChineseButton } from './SpeakChineseButton';

interface SentenceTranslationProps {
  question: DrillQuestion;
  mode: QuizMode;
  showPinyin: boolean;
  selectedOptionId?: string;
  isLocked: boolean;
  onSelectOption: (optionId: string, label: string, isCorrect: boolean) => void;
}

export function SentenceTranslationDrill({
  question,
  mode,
  showPinyin,
  selectedOptionId,
  isLocked,
  onSelectOption,
}: SentenceTranslationProps) {
  const showFeedback = mode === 'practice' && isLocked;
  const isHanziPrompt =
    question.drillType === 'sentence-hanzi-to-arabic' ||
    question.direction === 'hanzi-to-arabic';

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="neo-frame rounded-xl py-6 px-4 sm:py-8 sm:px-6 text-center space-y-2.5 sm:space-y-3 bg-white dark:bg-[#141E18]">
        <p className="text-xs font-semibold text-[#57534E] dark:text-[#A8A29E]">
          {isHanziPrompt
            ? 'Read the Chinese sentence and select the accurate translation'
            : 'Read the sentence and select the matching Chinese translation'}
        </p>

        <div
          className={
            isHanziPrompt
              ? 'font-hanzi text-xl sm:text-3xl font-bold text-[#1C1917] dark:text-[#F5F2EB] leading-relaxed break-words'
              : 'text-lg sm:text-2xl font-bold text-[#1C1917] dark:text-[#F5F2EB] leading-relaxed break-words'
          }
        >
          {question.promptPrimary}
        </div>

        {isHanziPrompt && showPinyin && question.promptPinyin && (
          <p className="font-pinyin text-sm sm:text-base text-[#D97706] dark:text-[#F59E0B] font-medium">
            {question.promptPinyin}
          </p>
        )}

        {isHanziPrompt && (
          <div className="pt-1.5 sm:pt-2">
            <SpeakChineseButton text={question.audioText ?? question.promptPrimary} />
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:gap-3">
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
              className={`min-h-[58px] sm:min-h-[66px] px-4 py-3.5 sm:px-5 sm:py-4 rounded-xl border flex items-center justify-between gap-3 transition-all duration-150 ${cardClass}`}
            >
              <div className="flex flex-col items-start text-left min-w-0">
                <span
                  className={
                    opt.isHanzi
                      ? 'font-hanzi text-lg sm:text-2xl font-bold leading-relaxed break-words'
                      : 'text-sm sm:text-base font-semibold leading-relaxed break-words'
                  }
                >
                  {opt.label}
                </span>
                {opt.isHanzi && showPinyin && opt.subLabel && (
                  <span className="font-pinyin text-xs sm:text-sm text-[#57534E] dark:text-[#A8A29E] mt-1">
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
