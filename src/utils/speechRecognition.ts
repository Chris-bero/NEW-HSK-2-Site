export interface SpeechRecognitionAlternativeLike {
  transcript: string;
  confidence: number;
}

export interface SpeechRecognitionResultLike {
  readonly isFinal: boolean;
  readonly length: number;
  [index: number]: SpeechRecognitionAlternativeLike;
}

export interface SpeechRecognitionEventLike {
  readonly resultIndex: number;
  readonly results: {
    readonly length: number;
    [index: number]: SpeechRecognitionResultLike;
  };
}

export interface SpeechRecognitionErrorEventLike {
  readonly error: string;
  readonly message?: string;
}

export interface SpeechRecognitionInstance {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onstart: (() => void) | null;
  onend: (() => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onnomatch?: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

export type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance;

interface WindowWithSpeechRecognition extends Window {
  SpeechRecognition?: SpeechRecognitionConstructor;
  webkitSpeechRecognition?: SpeechRecognitionConstructor;
}

export type MicFeedbackSeverity = 'error' | 'warning' | 'info';

export interface MicFeedbackMessage {
  code: string;
  title: string;
  detail: string;
  severity: MicFeedbackSeverity;
}

export interface SpeechEnvironmentInfo {
  isSupported: boolean;
  isSecureContext: boolean;
  isInIframe: boolean;
  constructor: SpeechRecognitionConstructor | null;
}

/**
 * Inspects browser support, secure-context availability, and iframe embedding
 * for Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition`).
 */
export function getSpeechEnvironment(): SpeechEnvironmentInfo {
  if (typeof window === 'undefined') {
    return {
      isSupported: false,
      isSecureContext: false,
      isInIframe: false,
      constructor: null,
    };
  }

  const w = window as WindowWithSpeechRecognition;
  const ctor = w.SpeechRecognition || w.webkitSpeechRecognition || null;

  let isInIframe = false;
  try {
    isInIframe = window.self !== window.top;
  } catch {
    isInIframe = true;
  }

  return {
    isSupported: Boolean(ctor),
    isSecureContext: Boolean(window.isSecureContext),
    isInIframe,
    constructor: ctor,
  };
}

/**
 * Queries the browser Permissions API for microphone state when available.
 * Returns null if the browser does not support querying microphone permissions.
 */
export async function queryMicrophonePermissionState(): Promise<PermissionState | null> {
  if (typeof navigator === 'undefined' || !navigator.permissions?.query) {
    return null;
  }
  try {
    const status = await navigator.permissions.query({
      name: 'microphone' as PermissionName,
    });
    return status.state;
  } catch {
    return null;
  }
}

/**
 * Maps Web Speech API error codes and environmental issues to clear,
 * actionable user-facing feedback messages.
 */
export function mapSpeechRecognitionError(
  errorCode: string,
  env: Pick<SpeechEnvironmentInfo, 'isInIframe' | 'isSecureContext'>
): MicFeedbackMessage | null {
  switch (errorCode) {
    case 'aborted':
      return null;

    case 'not-allowed':
    case 'service-not-allowed':
      return {
        code: errorCode,
        title: 'Microphone permission blocked',
        detail: env.isInIframe
          ? 'Microphone or speech recognition was blocked. Allow microphone access in your browser settings, or open this portal directly in its own Google Chrome or Microsoft Edge tab.'
          : 'Microphone access was denied. Click the lock/microphone icon in your browser address bar, allow microphone access, and try again.',
        severity: 'error',
      };

    case 'audio-capture':
      return {
        code: 'audio-capture',
        title: 'No microphone detected',
        detail:
          'No active microphone was found, or another app is currently using it. Connect or select a microphone in your device settings and try again.',
        severity: 'error',
      };

    case 'no-speech':
      return {
        code: 'no-speech',
        title: 'No speech detected',
        detail:
          'We could not hear a voice clearly. Tap "Start Speaking in Chinese" and pronounce the Mandarin phrase clearly near your microphone.',
        severity: 'warning',
      };

    case 'network':
      return {
        code: 'network',
        title: 'Speech service unavailable',
        detail:
          'Could not connect to the browser speech recognition service for Mandarin (zh-CN). Check your internet connection or try Google Chrome / Microsoft Edge.',
        severity: 'error',
      };

    case 'language-not-supported':
      return {
        code: 'language-not-supported',
        title: 'Mandarin (zh-CN) speech recognition unavailable',
        detail:
          'Your browser or device does not currently support Mandarin Chinese (zh-CN) voice recognition. Try Google Chrome or Microsoft Edge, or use the Listen buttons to practice.',
        severity: 'warning',
      };

    case 'nomatch':
    case 'bad-grammar':
      return {
        code: errorCode,
        title: 'Could not recognize Chinese speech',
        detail:
          'Speech was detected, but it did not match recognizable Mandarin Chinese. Listen to the slow audio (0.7x) and try speaking again.',
        severity: 'warning',
      };

    case 'insecure-context':
      return {
        code: 'insecure-context',
        title: 'HTTPS required for microphone',
        detail:
          'Browser security requires an HTTPS connection to use microphone voice input.',
        severity: 'error',
      };

    case 'unsupported':
      return {
        code: 'unsupported',
        title: 'Speech recognition not supported in this browser',
        detail:
          'Live Mandarin (zh-CN) speech recognition requires Google Chrome, Microsoft Edge, or a browser supporting the Web Speech API. You can still use the 1.0x and 0.7x audio playback.',
        severity: 'warning',
      };

    case 'start-timeout':
      return {
        code: 'start-timeout',
        title: 'Microphone did not respond',
        detail: env.isInIframe
          ? 'The browser speech recognition service did not start in time. Embedded preview frames sometimes block speech recognition — try opening the portal directly in Google Chrome or Microsoft Edge.'
          : 'The microphone took too long to initialize. Check that microphone permission is allowed and no other tab or app is blocking audio input.',
        severity: 'error',
      };

    case 'ended-early':
      return {
        code: 'ended-early',
        title: 'Voice input stopped immediately',
        detail: env.isInIframe
          ? 'Speech recognition closed right away without capturing audio. This browser or embedded frame may restrict Web Speech API (zh-CN) — try allowing microphone permissions or opening the portal in a full Chrome/Edge tab.'
          : 'Speech recognition closed before capturing audio. Check your microphone input device and browser permissions, then try again.',
        severity: 'warning',
      };

    default:
      return {
        code: errorCode || 'unknown',
        title: 'Voice input error',
        detail:
          'Unable to capture Chinese speech right now. Check your microphone connection and try again.',
        severity: 'error',
      };
  }
}

/**
 * Extracts all unique non-empty transcript candidates from a SpeechRecognitionEvent,
 * accumulating across result segments so multi-part utterances aren't dropped.
 */
export function extractRecognitionTranscripts(event: SpeechRecognitionEventLike): {
  isFinal: boolean;
  candidates: string[];
  interimPreview: string;
} {
  const resultsLen = event.results?.length ?? 0;
  if (resultsLen === 0) {
    return { isFinal: false, candidates: [], interimPreview: '' };
  }

  let allFinal = true;
  let combinedPrimary = '';
  const latest = event.results[resultsLen - 1];
  const latestAlternatives: string[] = [];

  for (let r = 0; r < resultsLen; r++) {
    const res = event.results[r];
    if (!res) continue;
    if (!res.isFinal) allFinal = false;
    const primary = res[0]?.transcript?.trim() ?? '';
    if (primary) {
      combinedPrimary += primary;
    }
  }

  if (latest) {
    for (let a = 0; a < latest.length; a++) {
      const text = latest[a]?.transcript?.trim();
      if (text) {
        // Combine earlier finalized prefix with each alternative of the latest segment
        let prefix = '';
        for (let r = 0; r < resultsLen - 1; r++) {
          prefix += event.results[r]?.[0]?.transcript?.trim() ?? '';
        }
        const full = `${prefix}${text}`.trim();
        if (full && !latestAlternatives.includes(full)) {
          latestAlternatives.push(full);
        }
      }
    }
  }

  if (combinedPrimary && !latestAlternatives.includes(combinedPrimary)) {
    latestAlternatives.unshift(combinedPrimary);
  }

  return {
    isFinal: Boolean(latest?.isFinal || allFinal),
    candidates: latestAlternatives,
    interimPreview: combinedPrimary,
  };
}
