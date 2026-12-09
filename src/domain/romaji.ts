const ROMAJI_TABLE: Record<string, string> = {
  a: 'あ', i: 'い', u: 'う', e: 'え', o: 'お',
  ka: 'か', ki: 'き', ku: 'く', ke: 'け', ko: 'こ',
  kya: 'きゃ', kyu: 'きゅ', kyo: 'きょ',
  ga: 'が', gi: 'ぎ', gu: 'ぐ', ge: 'げ', go: 'ご',
  gya: 'ぎゃ', gyu: 'ぎゅ', gyo: 'ぎょ',
  sa: 'さ', shi: 'し', si: 'し', su: 'す', se: 'せ', so: 'そ',
  sha: 'しゃ', shu: 'しゅ', sho: 'しょ',
  sya: 'しゃ', syu: 'しゅ', syo: 'しょ',
  za: 'ざ', ji: 'じ', zi: 'じ', zu: 'ず', ze: 'ぜ', zo: 'ぞ',
  ja: 'じゃ', ju: 'じゅ', jo: 'じょ',
  jya: 'じゃ', jyu: 'じゅ', jyo: 'じょ',
  zya: 'じゃ', zyu: 'じゅ', zyo: 'じょ',
  ta: 'た', chi: 'ち', ti: 'ち', tsu: 'つ', tu: 'つ', te: 'て', to: 'と',
  cha: 'ちゃ', chu: 'ちゅ', cho: 'ちょ',
  tya: 'ちゃ', tyu: 'ちゅ', tyo: 'ちょ',
  cya: 'ちゃ', cyu: 'ちゅ', cyo: 'ちょ',
  da: 'だ', di: 'ぢ', du: 'づ', dzu: 'づ', de: 'で', do: 'ど',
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

export function romajiToHiragana(rawInput: string, options?: { finalizeTrailingN?: boolean }): string {
  const finalizeN = options?.finalizeTrailingN ?? true;
  const input = katakanaToHiragana(rawInput.trim().toLowerCase());
  let out = '';
  let i = 0;

  while (i < input.length) {
    const ch = input[i];

    // Preserve whitespace
    if (/\s/.test(ch)) {
      out += ch;
      i += 1;
      continue;
    }

    // Already Japanese Hiragana or prolonged sound mark
    const code = ch.charCodeAt(0);
    if ((code >= 0x3040 && code <= 0x309f) || ch === 'ー') {
      out += ch;
      i += 1;
      continue;
    }

    // Handle 't' before 'ch' -> 'っ' (e.g., matcha -> まっちゃ)
    if (ch === 't' && input.slice(i + 1, i + 3) === 'ch') {
      out += 'っ';
      i += 1;
      continue;
    }

    // Handle moraic nasal 'n'
    if (ch === 'n') {
      const next = input[i + 1];
      if (next === "'" || next === '’') {
        out += 'ん';
        i += 2;
        continue;
      }
      if (!next) {
        if (finalizeN) {
          out += 'ん';
        } else {
          out += 'n';
        }
        i += 1;
        continue;
      }
      // If followed by vowel or 'y' + vowel, let normal syllable matching handle na..no / nya..nyo
      if (!VOWELS.has(next) && !(next === 'y' && VOWELS.has(input[i + 2] ?? ''))) {
        // 'nn' at very end of unfinalized live input: commit first 'n' as 'ん'
        if (next === 'n' && i + 1 === input.length - 1 && !finalizeN) {
          out += 'ん';
          i += 2;
          continue;
        }
        out += 'ん';
        i += 1;
        continue;
      }
    }

    // Handle double consonants (Sokuon 'っ'), e.g. kka, sshi, tte, ppu
    const next = input[i + 1];
    if (next && ch === next && SOKUON_CONSONANTS.has(ch)) {
      out += 'っ';
      i += 1;
      continue;
    }

    // Greedy match 4, 3, 2, 1 characters in ROMAJI_TABLE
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

export function checkActiveRecallAnswer(
  userInput: string,
  expectedReading: string,
  expectedRomaji?: string
): { correct: boolean; normalizedUser: string; normalizedExpected: string } {
  const cleanedUser = userInput.trim();
  if (!cleanedUser) {
    return {
      correct: false,
      normalizedUser: '',
      normalizedExpected: katakanaToHiragana(expectedReading.trim()),
    };
  }

  const normalizedExpected = romajiToHiragana(expectedReading, { finalizeTrailingN: true }).replace(/\s+/g, '');
  const normalizedUser = romajiToHiragana(cleanedUser, { finalizeTrailingN: true }).replace(/\s+/g, '');

  if (normalizedUser === normalizedExpected) {
    return { correct: true, normalizedUser, normalizedExpected };
  }

  if (expectedRomaji && cleanedUser.toLowerCase().replace(/\s+/g, '') === expectedRomaji.toLowerCase().replace(/\s+/g, '')) {
    return { correct: true, normalizedUser, normalizedExpected };
  }

  return { correct: false, normalizedUser, normalizedExpected };
}
