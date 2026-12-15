import {
  useCallback,
  useState,
  type ChangeEvent,
  type CompositionEvent,
  type MutableRefObject,
} from 'react';
import { convertLiveRomajiToHiragana } from '../domain/romaji';
import { speakJapanese } from './storage';

/** Convert Romaji to Hiragana live inside an input without breaking OS IME composition or mid-string cursor. */
export function applyLiveKanaChange(
  e: ChangeEvent<HTMLInputElement>,
  composingRef: MutableRefObject<boolean>,
  onValueChange: (val: string) => void
): void {
  const target = e.target;
  const raw = target.value;
  if (composingRef.current || (e.nativeEvent as InputEvent | undefined)?.isComposing) {
    onValueChange(raw);
    return;
  }
  const sel = target.selectionStart;
  if (sel !== null && sel < raw.length) {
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
  onValueChange(convertLiveRomajiToHiragana(raw));
}

/** Finalize pending live conversion once native OS IME composition ends. */
export function applyLiveKanaCompositionEnd(
  e: CompositionEvent<HTMLInputElement>,
  composingRef: MutableRefObject<boolean>,
  onValueChange: (val: string) => void
): void {
  composingRef.current = false;
  onValueChange(convertLiveRomajiToHiragana(e.currentTarget.value));
}

/** Format non-negative seconds as MM:SS for exam and timed drill clocks. */
export function formatClock(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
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
