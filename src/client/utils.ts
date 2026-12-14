import { useCallback, useState } from 'react';
import { speakJapanese } from './storage';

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
