import { evaluateActiveRecallAttempt } from './romaji';

export type ConjugatableKind = 'godan' | 'ichidan' | 'suru' | 'kuru' | 'i_adj' | 'na_adj';

export type ConjugationFormId =
  | 'polite_masu'
  | 'negative_nai'
  | 'te_form'
  | 'past_ta'
  | 'potential'
  | 'volitional'
  | 'conditional_ba'
  | 'passive';

export type ConjugationTierFilter = 'n5' | 'n4' | 'all';
export type ConjugationPosFilter = 'all' | 'verbs' | 'adjectives';

export interface ConjugatableWord {
  id: string;
  kanji: string;
  reading: string;
  meaningVi: string;
  sinoViet?: string;
  kind: ConjugatableKind;
  isIkuException?: boolean;
  isIiException?: boolean;
}

export interface ConjugationFormMeta {
  id: ConjugationFormId;
  tier: 'n5' | 'n4';
  labelVi: string;
  labelJp: string;
  appliesToAdjectives: boolean;
}

export interface ConjugationResult {
  kanjiForm: string;
  hiraganaForm: string;
  altHiraganaForms: string[];
  raNukiColloquial?: string;
  ruleVi: string;
}

export const CONJUGATION_FORMS: readonly ConjugationFormMeta[] = [
  { id: 'polite_masu', tier: 'n5', labelVi: 'Thể lịch sự (〜ます / 〜です)', labelJp: '丁寧形', appliesToAdjectives: true },
  { id: 'negative_nai', tier: 'n5', labelVi: 'Thể phủ định ngắn (〜ない)', labelJp: 'ない形', appliesToAdjectives: true },
  { id: 'te_form', tier: 'n5', labelVi: 'Thể nối (〜て / 〜で)', labelJp: 'て形', appliesToAdjectives: true },
  { id: 'past_ta', tier: 'n5', labelVi: 'Thể quá khứ ngắn (〜た / 〜だった)', labelJp: 'た形', appliesToAdjectives: true },
  { id: 'potential', tier: 'n4', labelVi: 'Thể khả năng (Có thể làm...)', labelJp: '可能形', appliesToAdjectives: false },
  { id: 'volitional', tier: 'n4', labelVi: 'Thể ý chí (Cùng làm / Định làm...)', labelJp: '意向形', appliesToAdjectives: false },
  { id: 'conditional_ba', tier: 'n4', labelVi: 'Thể điều kiện giả định (〜ば)', labelJp: '仮定形', appliesToAdjectives: true },
  { id: 'passive', tier: 'n4', labelVi: 'Thể bị động (Bị / Được...)', labelJp: '受身形', appliesToAdjectives: false },
] as const;

export const KIND_LABELS: Record<ConjugatableKind, string> = {
  godan: 'Động từ Nhóm 1 (五段)',
  ichidan: 'Động từ Nhóm 2 (一段)',
  suru: 'Động từ Nhóm 3 (する)',
  kuru: 'Động từ Nhóm 3 (来る)',
  i_adj: 'Tính từ đuôi い',
  na_adj: 'Tính từ đuôi な',
};

interface GodanShiftRow {
  i: string;
  a: string;
  e: string;
  o: string;
  te: string;
  ta: string;
  teRuleVi: string;
}

const GODAN_TABLE: Record<string, GodanShiftRow> = {
  う: { i: 'い', a: 'わ', e: 'え', o: 'お', te: 'って', ta: 'った', teRuleVi: 'đuôi う/つ/る biến âm ngắt thành って / った (riêng phủ định う đổi sang わ, không phải あ)' },
  つ: { i: 'ち', a: 'た', e: 'て', o: 'と', te: 'って', ta: 'った', teRuleVi: 'đuôi う/つ/る biến âm ngắt thành って / った' },
  る: { i: 'り', a: 'ら', e: 'れ', o: 'ろ', te: 'って', ta: 'った', teRuleVi: 'động từ Nhóm 1 đuôi る biến âm ngắt thành って / った' },
  む: { i: 'み', a: 'ま', e: 'め', o: 'も', te: 'んで', ta: 'んだ', teRuleVi: 'đuôi む/ぶ/ぬ biến âm mũi đục thành んで / んだ' },
  ぶ: { i: 'び', a: 'ば', e: 'べ', o: 'ぼ', te: 'んで', ta: 'んだ', teRuleVi: 'đuôi む/ぶ/ぬ biến âm mũi đục thành んで / んだ' },
  ぬ: { i: 'に', a: 'な', e: 'ね', o: 'の', te: 'んで', ta: 'んだ', teRuleVi: 'đuôi む/ぶ/ぬ biến âm mũi đục thành んで / んだ' },
  く: { i: 'き', a: 'か', e: 'け', o: 'こ', te: 'いて', ta: 'いた', teRuleVi: 'đuôi く đổi thành いて / いた (ngoại lệ duy nhất: 行く -> いって / いった)' },
  ぐ: { i: 'ぎ', a: 'が', e: 'げ', o: 'ご', te: 'いで', ta: 'いだ', teRuleVi: 'đuôi ぐ giữ âm đục đổi thành いで / いだ' },
  す: { i: 'し', a: 'さ', e: 'せ', o: 'そ', te: 'して', ta: 'した', teRuleVi: 'đuôi す đổi thành して / した' },
};

export function isAdjectiveKind(kind: ConjugatableKind): boolean {
  return kind === 'i_adj' || kind === 'na_adj';
}

export function getApplicableForms(
  word: ConjugatableWord,
  tierFilter: ConjugationTierFilter
): ConjugationFormMeta[] {
  const isAdj = isAdjectiveKind(word.kind);
  return CONJUGATION_FORMS.filter((f) => {
    if (tierFilter !== 'all' && f.tier !== tierFilter) return false;
    if (isAdj && !f.appliesToAdjectives) return false;
    return true;
  });
}

export function conjugateWord(word: ConjugatableWord, form: ConjugationFormId): ConjugationResult {
  if (word.kind === 'godan') {
    const lastKana = word.reading.slice(-1);
    const shift = GODAN_TABLE[lastKana];
    if (!shift) {
      throw new Error(`Unsupported Godan ending '${lastKana}' in '${word.reading}'`);
    }
    const kStem = word.kanji.slice(0, -1);
    const rStem = word.reading.slice(0, -1);

    switch (form) {
      case 'polite_masu':
        return {
          kanjiForm: `${kStem}${shift.i}ます`,
          hiraganaForm: `${rStem}${shift.i}ます`,
          altHiraganaForms: [],
          ruleVi: `Nhóm 1: chuyển âm cuối cột u (${lastKana}) sang cột i (${shift.i}) + ます.`,
        };
      case 'negative_nai':
        return {
          kanjiForm: `${kStem}${shift.a}ない`,
          hiraganaForm: `${rStem}${shift.a}ない`,
          altHiraganaForms: [],
          ruleVi: `Nhóm 1: chuyển âm cuối cột u (${lastKana}) sang cột a (${shift.a}) + ない.`,
        };
      case 'te_form': {
        const teTail = word.isIkuException ? 'って' : shift.te;
        return {
          kanjiForm: `${kStem}${teTail}`,
          hiraganaForm: `${rStem}${teTail}`,
          altHiraganaForms: [],
          ruleVi: word.isIkuException
            ? 'Ngoại lệ đặc biệt của Nhóm 1: 行く (いく) chia âm ngắt thành 行って (いって).'
            : `Nhóm 1: ${shift.teRuleVi}.`,
        };
      }
      case 'past_ta': {
        const taTail = word.isIkuException ? 'った' : shift.ta;
        return {
          kanjiForm: `${kStem}${taTail}`,
          hiraganaForm: `${rStem}${taTail}`,
          altHiraganaForms: [],
          ruleVi: word.isIkuException
            ? 'Ngoại lệ đặc biệt của Nhóm 1: 行く (いく) chia quá khứ thành 行った (いった).'
            : `Nhóm 1: ${shift.teRuleVi}.`,
        };
      }
      case 'potential':
        return {
          kanjiForm: `${kStem}${shift.e}る`,
          hiraganaForm: `${rStem}${shift.e}る`,
          altHiraganaForms: [],
          ruleVi: `Nhóm 1 (Khả năng): chuyển âm cuối cột u (${lastKana}) sang cột e (${shift.e}) + る.`,
        };
      case 'volitional':
        return {
          kanjiForm: `${kStem}${shift.o}う`,
          hiraganaForm: `${rStem}${shift.o}う`,
          altHiraganaForms: [],
          ruleVi: `Nhóm 1 (Ý chí): chuyển âm cuối cột u (${lastKana}) sang cột o (${shift.o}) + う.`,
        };
      case 'conditional_ba':
        return {
          kanjiForm: `${kStem}${shift.e}ば`,
          hiraganaForm: `${rStem}${shift.e}ば`,
          altHiraganaForms: [],
          ruleVi: `Nhóm 1 (Điều kiện ば): chuyển âm cuối cột u (${lastKana}) sang cột e (${shift.e}) + ば.`,
        };
      case 'passive':
        return {
          kanjiForm: `${kStem}${shift.a}れる`,
          hiraganaForm: `${rStem}${shift.a}れる`,
          altHiraganaForms: [],
          ruleVi: `Nhóm 1 (Bị động): chuyển âm cuối cột u (${lastKana}) sang cột a (${shift.a}) + れる.`,
        };
    }
  }

  if (word.kind === 'ichidan') {
    const kStem = word.kanji.slice(0, -1);
    const rStem = word.reading.slice(0, -1);
    switch (form) {
      case 'polite_masu':
        return { kanjiForm: `${kStem}ます`, hiraganaForm: `${rStem}ます`, altHiraganaForms: [], ruleVi: 'Nhóm 2: bỏ る thêm ます.' };
      case 'negative_nai':
        return { kanjiForm: `${kStem}ない`, hiraganaForm: `${rStem}ない`, altHiraganaForms: [], ruleVi: 'Nhóm 2: bỏ る thêm ない.' };
      case 'te_form':
        return { kanjiForm: `${kStem}て`, hiraganaForm: `${rStem}て`, altHiraganaForms: [], ruleVi: 'Nhóm 2: bỏ る thêm て.' };
      case 'past_ta':
        return { kanjiForm: `${kStem}た`, hiraganaForm: `${rStem}た`, altHiraganaForms: [], ruleVi: 'Nhóm 2: bỏ る thêm た.' };
      case 'potential':
        return {
          kanjiForm: `${kStem}られる`,
          hiraganaForm: `${rStem}られる`,
          altHiraganaForms: [],
          raNukiColloquial: `${rStem}れる`,
          ruleVi: 'Nhóm 2 (Khả năng): bỏ る thêm られる (trong văn viết & thi JLPT không lược chữ ら).',
        };
      case 'volitional':
        return { kanjiForm: `${kStem}よう`, hiraganaForm: `${rStem}よう`, altHiraganaForms: [], ruleVi: 'Nhóm 2 (Ý chí): bỏ る thêm よう.' };
      case 'conditional_ba':
        return { kanjiForm: `${kStem}れば`, hiraganaForm: `${rStem}れば`, altHiraganaForms: [], ruleVi: 'Nhóm 2 (Điều kiện ば): bỏ る thêm れば.' };
      case 'passive':
        return { kanjiForm: `${kStem}られる`, hiraganaForm: `${rStem}られる`, altHiraganaForms: [], ruleVi: 'Nhóm 2 (Bị động): bỏ る thêm られる.' };
    }
  }

  if (word.kind === 'suru') {
    const kPrefix = word.kanji.slice(0, -2);
    const rPrefix = word.reading.slice(0, -2);
    switch (form) {
      case 'polite_masu':
        return { kanjiForm: `${kPrefix}します`, hiraganaForm: `${rPrefix}します`, altHiraganaForms: [], ruleVi: 'Nhóm 3 (する): đổi する -> します.' };
      case 'negative_nai':
        return { kanjiForm: `${kPrefix}しない`, hiraganaForm: `${rPrefix}しない`, altHiraganaForms: [], ruleVi: 'Nhóm 3 (する): đổi する -> しない.' };
      case 'te_form':
        return { kanjiForm: `${kPrefix}して`, hiraganaForm: `${rPrefix}して`, altHiraganaForms: [], ruleVi: 'Nhóm 3 (する): đổi する -> して.' };
      case 'past_ta':
        return { kanjiForm: `${kPrefix}した`, hiraganaForm: `${rPrefix}した`, altHiraganaForms: [], ruleVi: 'Nhóm 3 (する): đổi する -> した.' };
      case 'potential':
        return { kanjiForm: `${kPrefix}できる`, hiraganaForm: `${rPrefix}できる`, altHiraganaForms: [], ruleVi: 'Nhóm 3 (Khả năng của する): đổi hoàn toàn する -> できる.' };
      case 'volitional':
        return { kanjiForm: `${kPrefix}しよう`, hiraganaForm: `${rPrefix}しよう`, altHiraganaForms: [], ruleVi: 'Nhóm 3 (Ý chí): đổi する -> しよう.' };
      case 'conditional_ba':
        return { kanjiForm: `${kPrefix}すれば`, hiraganaForm: `${rPrefix}すれば`, altHiraganaForms: [], ruleVi: 'Nhóm 3 (Điều kiện ば): đổi する -> すれば.' };
      case 'passive':
        return { kanjiForm: `${kPrefix}される`, hiraganaForm: `${rPrefix}される`, altHiraganaForms: [], ruleVi: 'Nhóm 3 (Bị động): đổi する -> される.' };
    }
  }

  if (word.kind === 'kuru') {
    switch (form) {
      case 'polite_masu':
        return { kanjiForm: '来ます', hiraganaForm: 'きます', altHiraganaForms: [], ruleVi: 'Bất quy tắc 来る (くる): sang ます đọc là きます (ki-masu).' };
      case 'negative_nai':
        return { kanjiForm: '来ない', hiraganaForm: 'こない', altHiraganaForms: [], ruleVi: 'Bất quy tắc 来る (くる): sang phủ định đọc là こない (ko-nai, chú ý âm ko!).' };
      case 'te_form':
        return { kanjiForm: '来て', hiraganaForm: 'きて', altHiraganaForms: [], ruleVi: 'Bất quy tắc 来る (くる): sang thể て đọc là きて (ki-te).' };
      case 'past_ta':
        return { kanjiForm: '来た', hiraganaForm: 'きた', altHiraganaForms: [], ruleVi: 'Bất quy tắc 来る (くる): sang quá khứ đọc là きた (ki-ta).' };
      case 'potential':
        return {
          kanjiForm: '来られる',
          hiraganaForm: 'こられる',
          altHiraganaForms: [],
          raNukiColloquial: 'これる',
          ruleVi: 'Bất quy tắc 来る (Khả năng): đọc là こられる (ko-rareru).',
        };
      case 'volitional':
        return { kanjiForm: '来よう', hiraganaForm: 'こよう', altHiraganaForms: [], ruleVi: 'Bất quy tắc 来る (Ý chí): đọc là こよう (ko-you).' };
      case 'conditional_ba':
        return { kanjiForm: '来れば', hiraganaForm: 'くれば', altHiraganaForms: [], ruleVi: 'Bất quy tắc 来る (Điều kiện ば): giữ âm ku -> くれば (ku-reba).' };
      case 'passive':
        return { kanjiForm: '来られる', hiraganaForm: 'こられる', altHiraganaForms: [], ruleVi: 'Bất quy tắc 来る (Bị động): đọc là こられる (ko-rareru).' };
    }
  }

  if (word.kind === 'i_adj') {
    const kStem = word.isIiException ? '良' : word.kanji.slice(0, -1);
    const rStem = word.isIiException ? 'よ' : word.reading.slice(0, -1);
    switch (form) {
      case 'polite_masu':
        return {
          kanjiForm: `${word.kanji}です`,
          hiraganaForm: `${word.reading}です`,
          altHiraganaForms: word.isIiException ? ['よいです'] : [],
          ruleVi: 'Tính từ đuôi い: giữ nguyên い thêm です.',
        };
      case 'negative_nai':
        return {
          kanjiForm: `${kStem}くない`,
          hiraganaForm: `${rStem}くない`,
          altHiraganaForms: [],
          ruleVi: word.isIiException
            ? 'Ngoại lệ いい (tốt): mọi dạng chia phải quay về gốc よ- -> よくない.'
            : 'Tính từ đuôi い: bỏ い cuối thêm くない.',
        };
      case 'te_form':
        return {
          kanjiForm: `${kStem}くて`,
          hiraganaForm: `${rStem}くて`,
          altHiraganaForms: [],
          ruleVi: word.isIiException
            ? 'Ngoại lệ いい (tốt): quay về gốc よ- -> よくて.'
            : 'Tính từ đuôi い: bỏ い cuối thêm くて.',
        };
      case 'past_ta':
        return {
          kanjiForm: `${kStem}かった`,
          hiraganaForm: `${rStem}かった`,
          altHiraganaForms: [],
          ruleVi: word.isIiException
            ? 'Ngoại lệ いい (tốt): quay về gốc よ- -> よかった.'
            : 'Tính từ đuôi い: bỏ い cuối thêm かった.',
        };
      case 'conditional_ba':
        return {
          kanjiForm: `${kStem}ければ`,
          hiraganaForm: `${rStem}ければ`,
          altHiraganaForms: [],
          ruleVi: word.isIiException
            ? 'Ngoại lệ いい (tốt): quay về gốc よ- -> よければ.'
            : 'Tính từ đuôi い (Điều kiện ば): bỏ い cuối thêm ければ.',
        };
      default:
        throw new Error(`Form '${form}' does not apply to i-adjective`);
    }
  }

  // na_adj
  switch (form) {
    case 'polite_masu':
      return {
        kanjiForm: `${word.kanji}です`,
        hiraganaForm: `${word.reading}です`,
        altHiraganaForms: [],
        ruleVi: 'Tính từ đuôi な: bỏ な thêm です.',
      };
    case 'negative_nai':
      return {
        kanjiForm: `${word.kanji}じゃない`,
        hiraganaForm: `${word.reading}じゃない`,
        altHiraganaForms: [`${word.reading}ではない`],
        ruleVi: 'Tính từ đuôi な (Phủ định): thêm じゃない (hoặc trang trọng ではない).',
      };
    case 'te_form':
      return {
        kanjiForm: `${word.kanji}で`,
        hiraganaForm: `${word.reading}で`,
        altHiraganaForms: [],
        ruleVi: 'Tính từ đuôi な (Thể nối): thêm で (không dùng くて).',
      };
    case 'past_ta':
      return {
        kanjiForm: `${word.kanji}だった`,
        hiraganaForm: `${word.reading}だった`,
        altHiraganaForms: [],
        ruleVi: 'Tính từ đuôi な (Quá khứ ngắn): thêm だった.',
      };
    case 'conditional_ba':
      return {
        kanjiForm: `${word.kanji}なら`,
        hiraganaForm: `${word.reading}なら`,
        altHiraganaForms: [`${word.reading}であれば`],
        ruleVi: 'Tính từ đuôi な (Điều kiện): thêm なら (hoặc trang trọng であれば).',
      };
    default:
      throw new Error(`Form '${form}' does not apply to na-adjective`);
  }
}

export function checkConjugationAnswer(
  rawInput: string,
  expected: ConjugationResult
): { status: 'correct' | 'nudge' | 'wrong'; messageVi: string } {
  const primary = evaluateActiveRecallAttempt(rawInput, expected.hiraganaForm);
  if (primary.status === 'nudge') {
    return {
      status: 'nudge',
      messageVi: primary.nudgeMessage ?? 'Hãy gõ bằng Hiragana hoặc Romaji.',
    };
  }
  if (primary.correct) {
    return {
      status: 'correct',
      messageVi: `Chính xác: ${expected.kanjiForm} (${expected.hiraganaForm})`,
    };
  }

  for (const alt of expected.altHiraganaForms) {
    const altCheck = evaluateActiveRecallAttempt(rawInput, alt);
    if (altCheck.correct) {
      return {
        status: 'correct',
        messageVi: `Chính xác: ${expected.kanjiForm} (${alt})`,
      };
    }
  }

  if (expected.raNukiColloquial) {
    const raCheck = evaluateActiveRecallAttempt(rawInput, expected.raNukiColloquial);
    if (raCheck.correct) {
      return {
        status: 'nudge',
        messageVi: `Bạn vừa gõ dạng lược ら trong khẩu ngữ (${expected.raNukiColloquial}). Chuẩn ngữ pháp thi JLPT bắt buộc giữ đủ chữ ら -> hãy gõ lại đầy đủ nhé!`,
      };
    }
  }

  return {
    status: 'wrong',
    messageVi: `Đáp án chuẩn: ${expected.kanjiForm} (${expected.hiraganaForm})`,
  };
}
