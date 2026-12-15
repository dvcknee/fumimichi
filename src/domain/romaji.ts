const ROMAJI_TABLE: Record<string, string> = {
  a: 'あ', i: 'い', u: 'う', e: 'え', o: 'お',
  ka: 'か', ki: 'き', ku: 'く', ke: 'け', ko: 'こ',
  kya: 'きゃ', kyu: 'きゅ', kyo: 'きょ',
  ga: 'が', gi: 'ぎ', gu: 'ぐ', ge: 'げ', go: 'ご',
  gya: 'ぎゃ', gyu: 'ぎゅ', gyo: 'ぎょ',
  sa: 'さ', shi: 'し', si: 'し', su: 'す', se: 'せ', so: 'そ',
  sha: 'しゃ', shu: 'しゅ', sho: 'しょ', she: 'しぇ',
  sya: 'しゃ', syu: 'しゅ', syo: 'しょ', sye: 'しぇ',
  za: 'ざ', ji: 'じ', zi: 'じ', zu: 'ず', ze: 'ぜ', zo: 'ぞ',
  ja: 'じゃ', ju: 'じゅ', jo: 'じょ', je: 'じぇ',
  jya: 'じゃ', jyu: 'じゅ', jyo: 'じょ', jye: 'じぇ',
  zya: 'じゃ', zyu: 'じゅ', zyo: 'じょ', zye: 'じぇ',
  ta: 'た', chi: 'ち', ti: 'ち', tsu: 'つ', tu: 'つ', te: 'て', to: 'と',
  thi: 'てぃ', thu: 'てゅ',
  tsa: 'つぁ', tsi: 'つぃ', tse: 'つぇ', tso: 'つぉ',
  cha: 'ちゃ', chu: 'ちゅ', cho: 'ちょ', che: 'ちぇ',
  tya: 'ちゃ', tyu: 'ちゅ', tyo: 'ちょ', tye: 'ちぇ',
  cya: 'ちゃ', cyu: 'ちゅ', cyo: 'ちょ', cye: 'ちぇ',
  da: 'だ', di: 'ぢ', du: 'づ', dzu: 'づ', de: 'で', do: 'ど',
  dhi: 'でぃ', dhu: 'でゅ',
  dya: 'ぢゃ', dyu: 'ぢゅ', dyo: 'ぢょ',
  na: 'な', ni: 'に', nu: 'ぬ', ne: 'ね', no: 'の',
  nya: 'にゃ', nyu: 'にゅ', nyo: 'にょ',
  ha: 'は', hi: 'ひ', fu: 'ふ', hu: 'ふ', he: 'へ', ho: 'ほ',
  hya: 'ひゃ', hyu: 'ひゅ', hyo: 'ひょ',
  fa: 'ふぁ', fi: 'ふぃ', fe: 'ふぇ', fo: 'ふぉ',
  ba: 'ば', bi: 'び', bu: 'ぶ', be: 'べ', bo: 'ぼ',
  bya: 'びゃ', byu: 'びゅ', byo: 'びょ',
  pa: 'ぱ', pi: 'ぴ', pu: 'ぷ', pe: 'ぺ', po: 'ぽ',
  pya: 'ぴゃ', pyu: 'ぴゅ', pyo: 'ぴょ',
  ma: 'ま', mi: 'み', mu: 'む', me: 'め', mo: 'も',
  mya: 'みゃ', myu: 'みゅ', myo: 'みょ',
  ya: 'や', yu: 'ゆ', yo: 'よ',
  ra: 'ら', ri: 'り', ru: 'る', re: 'れ', ro: 'ろ',
  rya: 'りゃ', ryu: 'りゅ', ryo: 'りょ',
  wa: 'わ', wi: 'うぃ', we: 'うぇ', wo: 'を',
  wha: 'うぁ', whi: 'うぃ', whe: 'うぇ', who: 'うぉ',
  va: 'ゔぁ', vi: 'ゔぃ', vu: 'ゔ', ve: 'ゔぇ', vo: 'ゔぉ',
  la: 'ぁ', li: 'ぃ', lu: 'ぅ', le: 'ぇ', lo: 'ぉ',
  xa: 'ぁ', xi: 'ぃ', xu: 'ぅ', xe: 'ぇ', xo: 'ぉ',
  ltsu: 'っ', xtsu: 'っ', ltu: 'っ', xtu: 'っ',
  '-': 'ー',
};

const VOWELS = new Set(['a', 'i', 'u', 'e', 'o']);
const SOKUON_CONSONANTS = new Set([
  'k', 'g', 's', 'z', 't', 'd', 'h', 'f', 'b', 'p', 'm', 'y', 'r', 'w', 'c', 'j', 'v',
]);

const KANA_VOWEL_CLASS: Record<string, string> = {
  あ: 'あ', か: 'あ', が: 'あ', さ: 'あ', ざ: 'あ', た: 'あ', だ: 'あ', な: 'あ', は: 'あ', ば: 'あ', ぱ: 'あ', ま: 'あ', や: 'あ', ゃ: 'あ', ら: 'あ', わ: 'あ', ぁ: 'あ',
  い: 'い', き: 'い', ぎ: 'い', し: 'い', じ: 'い', ち: 'い', ぢ: 'い', に: 'い', ひ: 'い', び: 'い', ぴ: 'い', み: 'い', り: 'い', ぃ: 'い',
  う: 'う', く: 'う', ぐ: 'う', す: 'う', ず: 'う', つ: 'う', づ: 'う', ぬ: 'う', ふ: 'う', ぶ: 'う', ぷ: 'う', む: 'う', ゆ: 'う', ゅ: 'う', る: 'う', ぅ: 'う', ゔ: 'う',
  え: 'え', け: 'え', げ: 'え', せ: 'え', ぜ: 'え', て: 'え', で: 'え', ね: 'え', へ: 'え', べ: 'え', ぺ: 'え', め: 'え', れ: 'え', ぇ: 'え',
  お: 'お', こ: 'お', ご: 'お', そ: 'お', ぞ: 'お', と: 'お', ど: 'お', の: 'お', ほ: 'お', ぼ: 'お', ぽ: 'お', も: 'お', よ: 'お', ょ: 'お', ろ: 'お', を: 'お', ぉ: 'お',
};

const KANJI_CHAR_REGEX = /[\u4e00-\u9faf\u3400-\u4dbf]/;
const VIETNAMESE_DIACRITIC_REGEX =
  /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;

export function katakanaToHiragana(text: string): string {
  let out = '';
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    if (code >= 0x30a1 && code <= 0x30f6) {
      out += String.fromCharCode(code - 0x60);
    } else {
      out += text[i];
    }
  }
  return out;
}

function expandChoonpuEquivalents(hiragana: string): string[] {
  if (!hiragana.includes('ー')) {
    return [hiragana];
  }

  // Primary expansion (e.g. こーひー -> こおひい, のーと -> のおと)
  let exactVowel = '';
  // Secondary ou/ei expansion (e.g. こーひー -> こうひい)
  let secondaryVowel = '';

  for (let i = 0; i < hiragana.length; i++) {
    const ch = hiragana[i];
    if (ch === 'ー' && i > 0) {
      const prev = hiragana[i - 1];
      const v = KANA_VOWEL_CLASS[prev] ?? 'ー';
      exactVowel += v;
      secondaryVowel += v === 'お' ? 'う' : v === 'え' ? 'い' : v;
    } else {
      exactVowel += ch;
      secondaryVowel += ch;
    }
  }

  return Array.from(new Set([hiragana, exactVowel, secondaryVowel]));
}

export function romajiToHiragana(rawInput: string, options?: { finalizeTrailingN?: boolean }): string {
  const finalizeN = options?.finalizeTrailingN ?? true;
  const input = katakanaToHiragana(rawInput.trim().toLowerCase());
  let out = '';
  let i = 0;

  while (i < input.length) {
    const ch = input[i];

    if (/\s/.test(ch)) {
      out += ch;
      i += 1;
      continue;
    }

    const code = ch.charCodeAt(0);
    if ((code >= 0x3040 && code <= 0x309f) || ch === 'ー') {
      out += ch;
      i += 1;
      continue;
    }

    if (ch === 't' && input.slice(i + 1, i + 3) === 'ch') {
      out += 'っ';
      i += 1;
      continue;
    }

    if (ch === 'n') {
      const next = input[i + 1];
      if (next === "'" || next === '’') {
        out += 'ん';
        i += 2;
        continue;
      }
      if (!next) {
        out += finalizeN ? 'ん' : 'n';
        i += 1;
        continue;
      }
      if (!finalizeN && next === 'y' && input[i + 2] === undefined) {
        out += 'n';
        i += 1;
        continue;
      }
      if (next === 'n') {
        const afterNext = input[i + 2];
        // Explicit IME double-n ("nihonn", "shinbunn", "konnnichiwa", "honnto") emits a single ん
        if (!afterNext || (!VOWELS.has(afterNext) && afterNext !== 'y')) {
          out += 'ん';
          i += 2;
          continue;
        }
        // "annai", "shinnen", "hannya": first n is ん, second n pairs with the following vowel/y
        out += 'ん';
        i += 1;
        continue;
      }
      if (!VOWELS.has(next) && !(next === 'y' && VOWELS.has(input[i + 2] ?? ''))) {
        out += 'ん';
        i += 1;
        continue;
      }
    }

    const next = input[i + 1];
    if (next && ch === next && SOKUON_CONSONANTS.has(ch)) {
      out += 'っ';
      i += 1;
      continue;
    }

    let matched = false;
    for (const len of [4, 3, 2, 1]) {
      const chunk = input.slice(i, i + len);
      if (chunk.length === len && ROMAJI_TABLE[chunk]) {
        out += ROMAJI_TABLE[chunk];
        i += len;
        matched = true;
        break;
      }
    }

    if (!matched) {
      out += ch;
      i += 1;
    }
  }

  return out;
}

const HIRAGANA_DIGRAPH_TO_ROMAJI: Record<string, string> = {
  きゃ: 'kya', きゅ: 'kyu', きょ: 'kyo',
  ぎゃ: 'gya', ぎゅ: 'gyu', ぎょ: 'gyo',
  しゃ: 'sha', しゅ: 'shu', しょ: 'sho', しぇ: 'she',
  じゃ: 'ja', じゅ: 'ju', じょ: 'jo', じぇ: 'je',
  ちゃ: 'cha', ちゅ: 'chu', ちょ: 'cho', ちぇ: 'che',
  てぃ: 'thi', てゅ: 'thu',
  つぁ: 'tsa', つぃ: 'tsi', つぇ: 'tse', つぉ: 'tso',
  でぃ: 'dhi', でゅ: 'dhu',
  ぢゃ: 'dya', ぢゅ: 'dyu', ぢょ: 'dyo',
  にゃ: 'nya', にゅ: 'nyu', にょ: 'nyo',
  ひゃ: 'hya', ひゅ: 'hyu', ひょ: 'hyo',
  ふぁ: 'fa', ふぃ: 'fi', ふぇ: 'fe', ふぉ: 'fo',
  びゃ: 'bya', びゅ: 'byu', びょ: 'byo',
  ぴゃ: 'pya', ぴゅ: 'pyu', ぴょ: 'pyo',
  みゃ: 'mya', みゅ: 'myu', みょ: 'myo',
  りゃ: 'rya', りゅ: 'ryu', りょ: 'ryo',
  うぁ: 'wha', うぃ: 'wi', うぇ: 'we', うぉ: 'who',
  ゔぁ: 'va', ゔぃ: 'vi', ゔぇ: 've', ゔぉ: 'vo',
};

const HIRAGANA_SINGLE_TO_ROMAJI: Record<string, string> = {
  あ: 'a', い: 'i', う: 'u', え: 'e', お: 'o',
  か: 'ka', き: 'ki', く: 'ku', け: 'ke', こ: 'ko',
  が: 'ga', ぎ: 'gi', ぐ: 'gu', げ: 'ge', ご: 'go',
  さ: 'sa', し: 'shi', す: 'su', せ: 'se', そ: 'so',
  ざ: 'za', じ: 'ji', ず: 'zu', ぜ: 'ze', ぞ: 'zo',
  た: 'ta', ち: 'chi', つ: 'tsu', て: 'te', と: 'to',
  だ: 'da', ぢ: 'di', づ: 'du', で: 'de', ど: 'do',
  な: 'na', に: 'ni', ぬ: 'nu', ね: 'ne', の: 'no',
  は: 'ha', ひ: 'hi', ふ: 'fu', へ: 'he', ほ: 'ho',
  ば: 'ba', び: 'bi', ぶ: 'bu', べ: 'be', ぼ: 'bo',
  ぱ: 'pa', ぴ: 'pi', ぷ: 'pu', ぺ: 'pe', ぽ: 'po',
  ま: 'ma', み: 'mi', む: 'mu', め: 'me', も: 'mo',
  や: 'ya', ゆ: 'yu', よ: 'yo',
  ら: 'ra', り: 'ri', る: 'ru', れ: 're', ろ: 'ro',
  わ: 'wa', を: 'wo', ゔ: 'vu',
  ぁ: 'la', ぃ: 'li', ぅ: 'lu', ぇ: 'le', ぉ: 'lo',
  ゃ: 'lya', ゅ: 'lyu', ょ: 'lyo',
  'ー': '-',
};

function peekNextRomajiChunk(input: string, idx: number): string {
  const two = input.slice(idx, idx + 2);
  if (two.length === 2 && HIRAGANA_DIGRAPH_TO_ROMAJI[two]) {
    return HIRAGANA_DIGRAPH_TO_ROMAJI[two];
  }
  const one = input[idx];
  if (!one) return '';
  if (HIRAGANA_SINGLE_TO_ROMAJI[one]) {
    return HIRAGANA_SINGLE_TO_ROMAJI[one];
  }
  if (/^[a-z]$/i.test(one)) {
    return one.toLowerCase();
  }
  return '';
}

export type LiveNasalState = 'none' | 'softN' | 'doubleN';

/**
 * Advances the live Romaji-to-Hiragana input state machine one keystroke at a time.
 * Emits `ん` immediately upon typing `n`, then splits `n + vowel/y` into `な..の` / `ny`
 * unless confirmed as a standalone `ん` via `nn`, `'`, space, or consonant.
 */
export function stepLiveRomajiInput(
  prevValue: string,
  nextRaw: string,
  prevState: LiveNasalState
): { value: string; state: LiveNasalState } {
  if (!nextRaw) {
    return { value: '', state: 'none' };
  }
  if (KANJI_CHAR_REGEX.test(nextRaw) || VIETNAMESE_DIACRITIC_REGEX.test(nextRaw)) {
    return { value: nextRaw, state: 'none' };
  }
  if (nextRaw.length < prevValue.length) {
    return { value: nextRaw, state: 'none' };
  }

  if (nextRaw.length === prevValue.length + 1 && nextRaw.startsWith(prevValue)) {
    const ch = nextRaw[nextRaw.length - 1];
    const lower = ch.toLowerCase();

    if (prevState === 'softN' && prevValue.endsWith('ん')) {
      if (VOWELS.has(lower)) {
        return { value: prevValue.slice(0, -1) + ROMAJI_TABLE[`n${lower}`], state: 'none' };
      }
      if (lower === 'y') {
        return { value: prevValue.slice(0, -1) + 'ny', state: 'none' };
      }
      if (lower === 'n') {
        return { value: prevValue, state: 'doubleN' };
      }
      if (ch === "'" || ch === '’' || ch === ' ') {
        return { value: prevValue, state: 'none' };
      }
      return { value: prevValue + convertLiveRomajiToHiragana(ch), state: 'none' };
    }

    if (prevState === 'doubleN' && prevValue.endsWith('ん')) {
      if (VOWELS.has(lower)) {
        return { value: prevValue + ROMAJI_TABLE[`n${lower}`], state: 'none' };
      }
      if (lower === 'y') {
        return { value: prevValue + 'y', state: 'none' };
      }
      if (lower === 'n') {
        return { value: prevValue + 'n', state: 'none' };
      }
      if (ch === "'" || ch === '’' || ch === ' ') {
        return { value: prevValue, state: 'none' };
      }
      return { value: prevValue + convertLiveRomajiToHiragana(ch), state: 'none' };
    }

    const converted = convertLiveRomajiToHiragana(nextRaw);
    if (converted.endsWith('n') && !prevValue.endsWith('n')) {
      return { value: converted.slice(0, -1) + 'ん', state: 'softN' };
    }
    return { value: converted, state: 'none' };
  }

  const core = nextRaw.trim();
  if (!core) {
    return { value: nextRaw, state: 'none' };
  }
  const leading = nextRaw.match(/^\s*/)?.[0] ?? '';
  const trailing = nextRaw.match(/\s*$/)?.[0] ?? '';
  return {
    value: `${leading}${romajiToHiragana(core, { finalizeTrailingN: true })}${trailing}`,
    state: 'none',
  };
}

/**
 * Converts Romaji into Hiragana live while typing inside an input field.
 * Preserves trailing single `n`, surrounding spaces, Kanji, and Vietnamese text untouched.
 */
export function convertLiveRomajiToHiragana(rawInput: string): string {
  if (!rawInput) return '';
  if (KANJI_CHAR_REGEX.test(rawInput) || VIETNAMESE_DIACRITIC_REGEX.test(rawInput)) {
    return rawInput;
  }
  const core = rawInput.trim();
  if (!core) return rawInput;
  const leading = rawInput.match(/^\s*/)?.[0] ?? '';
  const trailing = rawInput.match(/\s*$/)?.[0] ?? '';
  return `${leading}${romajiToHiragana(core, { finalizeTrailingN: false })}${trailing}`;
}

/**
 * Finalizes a live Kana/Romaji input on submit (converting trailing `n` into `ん`).
 */
export function finalizeLiveKanaInput(rawInput: string): string {
  const trimmed = rawInput.trim();
  if (!trimmed) return '';
  if (KANJI_CHAR_REGEX.test(trimmed) || VIETNAMESE_DIACRITIC_REGEX.test(trimmed)) {
    return trimmed;
  }
  return romajiToHiragana(trimmed, { finalizeTrailingN: true });
}

/**
 * Returns true when the input currently ends with a pending ASCII `n` waiting for a vowel, `n`, or submit.
 */
export function hasPendingTrailingN(rawInput: string): boolean {
  if (KANJI_CHAR_REGEX.test(rawInput) || VIETNAMESE_DIACRITIC_REGEX.test(rawInput)) {
    return false;
  }
  return rawInput.trimEnd().toLowerCase().endsWith('n');
}

/**
 * Converts Hiragana/Katakana (plus any in-flight trailing ASCII Romaji) to readable Romaji.
 * Returns empty string for blank, Kanji, or Vietnamese inputs.
 */
export function hiraganaToRomaji(rawInput: string): string {
  const trimmed = rawInput.trim();
  if (!trimmed || KANJI_CHAR_REGEX.test(trimmed) || VIETNAMESE_DIACRITIC_REGEX.test(trimmed)) {
    return '';
  }
  const input = katakanaToHiragana(trimmed);
  let out = '';
  let i = 0;

  while (i < input.length) {
    const ch = input[i];

    if (ch === 'っ') {
      const nextRomaji = peekNextRomajiChunk(input, i + 1);
      if (nextRomaji.startsWith('ch')) {
        out += 't';
      } else if (/^[b-df-hj-np-tv-z]/.test(nextRomaji)) {
        out += nextRomaji[0];
      } else {
        out += ch;
      }
      i += 1;
      continue;
    }

    if (ch === 'ん') {
      const nextRomaji = peekNextRomajiChunk(input, i + 1);
      out += /^[aeiouy]/.test(nextRomaji) ? "n'" : 'n';
      i += 1;
      continue;
    }

    const two = input.slice(i, i + 2);
    if (two.length === 2 && HIRAGANA_DIGRAPH_TO_ROMAJI[two]) {
      out += HIRAGANA_DIGRAPH_TO_ROMAJI[two];
      i += 2;
      continue;
    }

    if (HIRAGANA_SINGLE_TO_ROMAJI[ch]) {
      out += HIRAGANA_SINGLE_TO_ROMAJI[ch];
      i += 1;
      continue;
    }

    out += ch.toLowerCase();
    i += 1;
  }

  return out;
}

export interface RecallAttemptOutcome {
  status: 'correct' | 'wrong' | 'nudge';
  correct: boolean;
  nudgeMessage?: string;
  normalizedUser: string;
  normalizedExpected: string;
}

export function evaluateActiveRecallAttempt(
  userInput: string,
  expectedReading: string,
  expectedRomaji?: string
): RecallAttemptOutcome {
  const cleanedUser = userInput.trim();
  const normalizedExpected = romajiToHiragana(expectedReading, { finalizeTrailingN: true }).replace(/\s+/g, '');

  if (!cleanedUser) {
    return {
      status: 'nudge',
      correct: false,
      nudgeMessage: 'Hãy gõ cách đọc tiếng Nhật trước khi đối chiếu.',
      normalizedUser: '',
      normalizedExpected,
    };
  }

  // WaniKani-style gentle nudge when user accidentally enters Kanji or Vietnamese meaning
  if (!KANJI_CHAR_REGEX.test(expectedReading) && KANJI_CHAR_REGEX.test(cleanedUser)) {
    return {
      status: 'nudge',
      correct: false,
      nudgeMessage: 'Bạn vừa nhập chữ Hán. Ô này cần gõ cách đọc bằng Hiragana hoặc Romaji (chưa tính là sai).',
      normalizedUser: cleanedUser,
      normalizedExpected,
    };
  }

  if (VIETNAMESE_DIACRITIC_REGEX.test(cleanedUser)) {
    return {
      status: 'nudge',
      correct: false,
      nudgeMessage: 'Bạn vừa gõ chữ tiếng Việt có dấu. Hãy gõ cách đọc bằng Hiragana hoặc Romaji (chưa tính là sai).',
      normalizedUser: cleanedUser,
      normalizedExpected,
    };
  }

  const normalizedUser = romajiToHiragana(cleanedUser, { finalizeTrailingN: true }).replace(/\s+/g, '');
  const validTargets = expandChoonpuEquivalents(normalizedExpected);

  if (validTargets.includes(normalizedUser)) {
    return {
      status: 'correct',
      correct: true,
      normalizedUser,
      normalizedExpected,
    };
  }

  if (
    expectedRomaji &&
    cleanedUser.toLowerCase().replace(/\s+/g, '') === expectedRomaji.toLowerCase().replace(/\s+/g, '')
  ) {
    return {
      status: 'correct',
      correct: true,
      normalizedUser,
      normalizedExpected,
    };
  }

  return {
    status: 'wrong',
    correct: false,
    normalizedUser,
    normalizedExpected,
  };
}

export function checkActiveRecallAnswer(
  userInput: string,
  expectedReading: string,
  expectedRomaji?: string
): { correct: boolean; normalizedUser: string; normalizedExpected: string } {
  const res = evaluateActiveRecallAttempt(userInput, expectedReading, expectedRomaji);
  return {
    correct: res.correct,
    normalizedUser: res.normalizedUser,
    normalizedExpected: res.normalizedExpected,
  };
}
