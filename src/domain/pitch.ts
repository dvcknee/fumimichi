import { katakanaToHiragana } from './romaji';

export interface PitchMora {
  text: string;
  high: boolean;
  dropAfter: boolean;
}

export interface PitchContour {
  morae: PitchMora[];
  downstep: number;
  patternCode: string;
  patternLabel: string;
}

const SMALL_GLIDES = new Set(['ゃ', 'ゅ', 'ょ', 'ぁ', 'ぃ', 'ぅ', 'ぇ', 'ぉ', 'ゎ']);

export function splitHiraganaMorae(reading: string): string[] {
  const hira = katakanaToHiragana(reading.trim()).replace(/\s+/g, '');
  const morae: string[] = [];
  for (let i = 0; i < hira.length; i++) {
    const ch = hira[i];
    if (SMALL_GLIDES.has(ch) && morae.length > 0) {
      morae[morae.length - 1] += ch;
    } else {
      morae.push(ch);
    }
  }
  return morae;
}

export function buildPitchContour(reading: string, downstep: number): PitchContour {
  const rawMorae = splitHiraganaMorae(reading);
  const count = rawMorae.length;
  const safeDownstep = Math.max(0, Math.min(Math.floor(downstep), count));

  if (count === 0) {
    return {
      morae: [],
      downstep: 0,
      patternCode: '平板 [0]',
      patternLabel: 'Không ngang',
    };
  }

  const morae: PitchMora[] = rawMorae.map((text, idx) => {
    const pos = idx + 1;
    if (safeDownstep === 0) {
      return {
        text,
        high: count === 1 ? false : pos >= 2,
        dropAfter: false,
      };
    }
    if (safeDownstep === 1) {
      return {
        text,
        high: pos === 1,
        dropAfter: pos === 1,
      };
    }
    return {
      text,
      high: pos >= 2 && pos <= safeDownstep,
      dropAfter: pos === safeDownstep,
    };
  });

  let patternCode = `平板 [0]`;
  let patternLabel = 'Ngang đều (Heiban)';

  if (safeDownstep === 1) {
    patternCode = `頭高 [1]`;
    patternLabel = 'Cao âm đầu (Atamadaka)';
  } else if (safeDownstep > 1 && safeDownstep < count) {
    patternCode = `中高 [${safeDownstep}]`;
    patternLabel = `Hạ sau phách ${safeDownstep} (Nakadaka)`;
  } else if (safeDownstep === count && count > 1) {
    patternCode = `尾高 [${safeDownstep}]`;
    patternLabel = 'Hạ ở trợ từ sau (Odaka)';
  }

  return {
    morae,
    downstep: safeDownstep,
    patternCode,
    patternLabel,
  };
}
