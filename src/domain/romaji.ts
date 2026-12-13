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

export function expandChoonpuEquivalents(hiragana: string): string[] {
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
