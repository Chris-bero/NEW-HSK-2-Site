import { CheckCircle2, XCircle } from 'lucide-react';
import { DrillQuestion, QuizMode } from '../../types';
import { SpeakChineseButton } from './SpeakChineseButton';

interface FillInBlankProps {
  question: DrillQuestion;
  mode: QuizMode;
  showPinyin: boolean;
  selectedOptionId?: string;
  isLocked: boolean;
  onSelectOption: (optionId: string, label: string, isCorrect: boolean) => void;
}

export function FillInBlankDrill({
  question,
  mode,
  showPinyin,
  selectedOptionId,
  isLocked,
  onSelectOption,
}: FillInBlankProps) {
  const showFeedback = mode === 'practice' && isLocked;
  const selectedOpt = (question.options ?? []).find((o) => o.id === selectedOptionId);
  const selectedLabel = selectedOpt?.label;
  const isCorrectSelected = selectedOptionId === question.correctOptionId;

  const targetBlank = question.targetBlank ?? question.correctDisplay;
  const blankTemplate = question.sentenceWithBlank ?? '';
  const parts = blankTemplate.split('____');
  const hasSplit = parts.length >= 2;

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Sentence card: translation hidden until answered to encourage context & grammar reading */}
      <div className="neo-frame rounded-xl py-6 px-4 sm:py-8 sm:px-6 text-center space-y-3 bg-white dark:bg-[#141E18]">
        <p className="text-xs font-semibold text-[#57534E] dark:text-[#A8A29E]">
          Select the appropriate Chinese word to complete the blank in the sentence
        </p>

        {/* Sentence preview highlighting correct answer in green and striking wrong choice in red */}
        <div
          dir="ltr"
          className="font-hanzi text-xl sm:text-3xl lg:text-4xl font-bold text-[#1C1917] dark:text-[#F5F2EB] leading-relaxed flex flex-wrap items-center justify-center gap-1"
        >
          {showFeedback && hasSplit ? (
            <>
              <span>{parts[0]}</span>
              <span className="inline-flex items-center gap-1.5 mx-1">
                {!isCorrectSelected && selectedLabel && (
                  <span className="line-through decoration-2 text-[#B91C1C] dark:text-[#EF4444] bg-[#B91C1C]/10 dark:bg-[#EF4444]/15 px-2 py-0.5 rounded-md">
                    {selectedLabel}
                  </span>
                )}
                <span className="text-[#15803D] dark:text-[#22C55E] bg-[#15803D]/12 dark:bg-[#22C55E]/18 px-2.5 py-0.5 rounded-md border border-[#15803D]/30 dark:border-[#22C55E]/35">
                  {targetBlank}
                </span>
              </span>
              <span>{parts.slice(1).join('____')}</span>
            </>
          ) : hasSplit ? (
            <>
              <span>{parts[0]}</span>
              <span className="mx-1 px-2.5 py-0.5 rounded-md border-b-2 border-[#14532D] dark:border-[#38B76E] text-[#14532D] dark:text-[#38B76E]">
                {selectedLabel ?? '____'}
              </span>
              <span>{parts.slice(1).join('____')}</span>
            </>
          ) : (
            <span>{selectedLabel ? blankTemplate.replace('____', selectedLabel) : blankTemplate}</span>
          )}
        </div>
      </div>

      {/* 4 Chinese options from [targetBlank, ...blankDistractors] */}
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
              className={`min-h-[66px] sm:min-h-[76px] px-3.5 py-3 sm:px-5 sm:py-4 rounded-xl border flex items-center justify-between gap-2 sm:gap-3 transition-all duration-150 ${cardClass}`}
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

      {/* Feedback panel: reveals full Chinese sentence, Pinyin, and meaning after answering */}
      {showFeedback && (
        <div
          className={`rounded-xl border p-3.5 sm:p-5 flex items-start gap-3 ${
            isCorrectSelected
              ? 'border-[#15803D]/35 dark:border-[#22C55E]/40 bg-[#15803D]/10 dark:bg-[#22C55E]/12'
              : 'border-[#B91C1C]/35 dark:border-[#EF4444]/40 bg-[#B91C1C]/10 dark:bg-[#EF4444]/12'
          }`}
        >
          {isCorrectSelected ? (
            <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0 text-[#15803D] dark:text-[#22C55E]" />
          ) : (
            <XCircle className="w-5 h-5 mt-0.5 shrink-0 text-[#B91C1C] dark:text-[#EF4444]" />
          )}

          <div className="flex-1 min-w-0 space-y-2 text-xs sm:text-sm">
            <p
              className={`font-bold ${
                isCorrectSelected
                  ? 'text-[#15803D] dark:text-[#22C55E]'
                  : 'text-[#B91C1C] dark:text-[#EF4444]'
              }`}
            >
              {isCorrectSelected
                ? 'Correct! Well done.'
                : `Incorrect — the correct word is: ${targetBlank}`}
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 pt-1">
              <div className="space-y-1 min-w-0">
                {question.sentenceFullHanzi && (
                  <p
                    dir="ltr"
                    className="font-hanzi text-lg sm:text-xl font-bold text-[#1C1917] dark:text-[#F5F2EB] text-left break-words"
                  >
                    {question.sentenceFullHanzi}
                  </p>
                )}

                {showPinyin && question.sentenceFullPinyin && (
                  <p className="font-pinyin text-xs sm:text-sm text-[#D97706] dark:text-[#F59E0B]">
                    {question.sentenceFullPinyin}
                  </p>
                )}

                <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#A8A29E] break-words">
                  Meaning:{' '}
                  <strong className="text-[#1C1917] dark:text-[#F5F2EB]">
                    {question.promptPrimary}
                  </strong>
                </p>

                {question.explanation && (
                  <p className="text-xs text-[#14532D] dark:text-[#6EE7B7] font-medium pt-0.5 break-words">
                    Grammar tip: {question.explanation}
                  </p>
                )}
              </div>

              {question.sentenceFullHanzi && (
                <div className="self-start sm:self-center shrink-0">
                  <SpeakChineseButton text={question.sentenceFullHanzi} compact />
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
