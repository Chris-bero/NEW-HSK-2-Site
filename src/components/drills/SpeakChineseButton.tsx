import { useEffect, useState } from 'react';
import { Gauge, Volume2 } from 'lucide-react';
import { initChineseVoices, isSpeechSupported, speakChinese } from '../../utils/speech';

interface SpeakChineseButtonProps {
  text: string;
  showSlow?: boolean;
  compact?: boolean;
}

export function SpeakChineseButton({
  text,
  showSlow = true,
  compact = false,
}: SpeakChineseButtonProps) {
  const [activeSpeed, setActiveSpeed] = useState<'normal' | 'slow' | null>(null);
  const supported = isSpeechSupported();

  useEffect(() => {
    if (!supported) return;
    return initChineseVoices();
  }, [supported]);

  if (!supported || !text.trim()) {
    return null;
  }

  const handleSpeak = (rate: number, key: 'normal' | 'slow') => {
    setActiveSpeed(key);
    speakChinese(text, rate);
    window.setTimeout(() => setActiveSpeed(null), 850);
  };

  return (
    <div className="inline-flex flex-wrap items-center justify-center gap-2">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          handleSpeak(1.0, 'normal');
        }}
        title="Listen to Chinese pronunciation at normal speed"
        aria-label="Listen to Chinese pronunciation"
        className={`inline-flex items-center justify-center gap-1.5 rounded-lg border whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] dark:focus-visible:ring-[#38B76E] ${
          compact
            ? 'px-2.5 py-1.5 min-h-[36px] text-xs'
            : 'px-3.5 sm:px-4 py-2 min-h-[42px] sm:min-h-[44px] text-xs sm:text-sm'
        } font-semibold ${
          activeSpeed === 'normal'
            ? 'border-[#14532D] dark:border-[#38B76E] bg-[#14532D]/12 dark:bg-[#38B76E]/18 text-[#14532D] dark:text-[#38B76E]'
            : 'border-[#1C1917]/15 dark:border-[#F5F2EB]/15 bg-[#EDF2EE] dark:bg-[#0B110D] text-[#1C1917] dark:text-[#F5F2EB] hover:border-[#14532D]/45 dark:hover:border-[#38B76E]/45'
        }`}
      >
        <Volume2 className="w-4 h-4 text-[#14532D] dark:text-[#38B76E] shrink-0" />
        {!compact && <span>Listen</span>}
      </button>

      {showSlow && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleSpeak(0.7, 'slow');
          }}
          title="Listen to Chinese pronunciation at slow speed (0.7×)"
          aria-label="Listen slowly to Chinese pronunciation"
          className={`inline-flex items-center justify-center gap-1.5 rounded-lg border whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706] dark:focus-visible:ring-[#F59E0B] ${
            compact
              ? 'px-2.5 py-1.5 min-h-[36px] text-xs'
              : 'px-3.5 sm:px-4 py-2 min-h-[42px] sm:min-h-[44px] text-xs sm:text-sm'
          } font-semibold ${
            activeSpeed === 'slow'
              ? 'border-[#D97706] dark:border-[#F59E0B] bg-[#D97706]/15 dark:bg-[#F59E0B]/20 text-[#92400E] dark:text-[#F59E0B]'
              : 'border-[#1C1917]/15 dark:border-[#F5F2EB]/15 bg-[#EDF2EE] dark:bg-[#0B110D] text-[#57534E] dark:text-[#A8A29E] hover:border-[#D97706]/50 hover:text-[#1C1917] dark:hover:text-[#F5F2EB]'
          }`}
        >
          <Gauge className="w-4 h-4 text-[#D97706] dark:text-[#F59E0B] shrink-0" />
          <span>Slow</span>
        </button>
      )}
    </div>
  );
}
