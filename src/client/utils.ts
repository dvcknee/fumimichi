import {
  useCallback,
  useState,
  type ChangeEvent,
  type CompositionEvent,
  type KeyboardEvent,
  type MutableRefObject,
} from 'react';
import {
  convertLiveRomajiToHiragana,
  finalizeLiveKanaInput,
  stepLiveRomajiInput,
  type LiveNasalState,
} from '../domain/romaji';
import { speakJapanese } from './storage';

export interface LiveKanaImeState {
  composing: boolean;
  nasal: LiveNasalState;
}

export function createLiveKanaImeState(): LiveKanaImeState {
  return { composing: false, nasal: 'none' };
}

/** Convert Romaji to Hiragana live inside an input (with instant `ん`) without breaking OS IME composition. */
export function applyLiveKanaChange(
  e: ChangeEvent<HTMLInputElement>,
  prevValue: string,
  imeRef: MutableRefObject<LiveKanaImeState>,
  onValueChange: (val: string) => void
): void {
  const target = e.target;
  const raw = target.value;
  if (imeRef.current.composing || (e.nativeEvent as InputEvent | undefined)?.isComposing) {
    imeRef.current.nasal = 'none';
    onValueChange(raw);
    return;
  }
  const sel = target.selectionStart;
  if (sel !== null && sel < raw.length) {
    imeRef.current.nasal = 'none';
    const prefix = convertLiveRomajiToHiragana(raw.slice(0, sel));
    const suffix = raw.slice(sel);
    onValueChange(prefix + suffix);
    requestAnimationFrame(() => {
      if (document.activeElement === target) {
        target.setSelectionRange(prefix.length, prefix.length);
      }
    });
    return;
  }
  const step = stepLiveRomajiInput(prevValue, raw, imeRef.current.nasal);
  imeRef.current.nasal = step.state;
  onValueChange(step.value);
}

/** Finalize live conversion once native OS IME composition ends. */
export function applyLiveKanaCompositionEnd(
  e: CompositionEvent<HTMLInputElement>,
  imeRef: MutableRefObject<LiveKanaImeState>,
  onValueChange: (val: string) => void
): void {
  imeRef.current.composing = false;
  imeRef.current.nasal = 'none';
  onValueChange(finalizeLiveKanaInput(e.currentTarget.value));
}

/** Prevent Enter from accidentally submitting a form while native OS Japanese IME is still composing. */
export function guardLiveKanaKeyDown(
  e: KeyboardEvent<HTMLInputElement>,
  imeRef: MutableRefObject<LiveKanaImeState>
): void {
  if (
    e.key === 'Enter' &&
    (imeRef.current.composing || e.nativeEvent.isComposing || e.keyCode === 229)
  ) {
    e.preventDefault();
  }
}

/** Format non-negative seconds as MM:SS for exam and timed drill clocks. */
export function formatClock(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/** Scroll viewport back to top on pagination or tab changes, respecting reduced-motion settings. */
export function scrollPageToTop(): void {
  if (typeof window === 'undefined' || typeof window.scrollTo !== 'function') return;
  const reducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
}

/** Play Japanese text via speech helper and track missing-voice state for UI notice. */
export function useJapaneseVoice() {
  const [voiceMissing, setVoiceMissing] = useState(false);
  const playAudio = useCallback((text: string) => {
    if (speakJapanese(text) === 'missing_voice') {
      setVoiceMissing(true);
    }
  }, []);
  return { voiceMissing, setVoiceMissing, playAudio };
}
