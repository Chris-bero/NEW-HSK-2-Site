import { CheckCircle2, XCircle } from 'lucide-react';
import { DrillQuestion, QuizMode } from '../../types';

interface DrillEngineProps {
  question: DrillQuestion;
  mode: QuizMode;
  showPinyin: boolean;
  selectedOptionId?: string;
  isLocked: boolean;
  onSelectOption: (optionId: string, label: string, isCorrect: boolean) => void;
}

export function ArabicToHanziDrill({
  question,
  mode,
  showPinyin,
  selectedOptionId,
  isLocked,
  onSelectOption,
}: DrillEngineProps) {
  const showFeedback = mode === 'practice' && isLocked;

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Target meaning prompt */}
      <div className="neo-frame rounded-xl py-6 px-4 sm:py-8 sm:px-6 text-center space-y-2.5 sm:space-y-3 bg-white dark:bg-[#141E18]">
        <p className="text-xs font-semibold text-[#57534E] dark:text-[#A8A29E]">
          Select the Chinese character matching the following meaning
        </p>
        <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1C1917] dark:text-[#F5F2EB] leading-snug break-words">
          {question.promptPrimary}
        </div>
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
              className={`min-h-[68px] sm:min-h-[78px] px-3.5 py-3 sm:px-5 sm:py-4 rounded-xl border flex items-center justify-between gap-2 sm:gap-3 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] dark:focus-visible:ring-[#38B76E] ${cardClass}`}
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
