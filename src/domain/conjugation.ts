import { evaluateActiveRecallAttempt } from './romaji';
import type { DojoKataTierId } from './types';

export type ConjugatableKind = 'godan' | 'ichidan' | 'suru' | 'kuru' | 'i_adj' | 'na_adj';

export type ConjugationFormId =
  | 'polite_masu'
  | 'negative_nai'
  | 'te_form'
  | 'past_ta'
  | 'past_negative'
  | 'desire_tai'
  | 'adverbial'
  | 'potential'
  | 'volitional'
  | 'conditional_ba'
  | 'passive'
  | 'causative'
  | 'causative_passive'
  | 'imperative'
  | 'colloquial_chau'
  | 'zu_form'
  | 'zaru_wo_enai';

export type ConjugationTier = 'n5' | 'n4' | 'n3_n2';
export type ConjugationTierFilter = 'n5' | 'n4' | 'n3_n2' | 'all';
export type ConjugationPosFilter =
  | 'all'
  | 'verbs'
  | 'trap_godan_ru'
  | 'homophone_and_pairs'
  | 'irregular'
  | 'adjectives';

export interface KataTierSpec {
  id: DojoKataTierId;
  bouts: 10 | 20 | 30;
  timeLimitSec: number;
  rankJp: string;
  shortVi: string;
  titleVi: string;
  xpRewards: readonly [number, number, number, number];
}

export const KATA_TIER_SPECS: readonly KataTierSpec[] = [
  {
    id: '10_bouts',
    bouts: 10,
    timeLimitSec: 180,
    rankJp: '十本勝負',
    shortVi: 'Sơ đẳng · 10 hiệp (03:00)',
    titleVi: 'Sơ đẳng · 10 hiệp bấm giờ (Giới hạn 3 phút · Thưởng tối đa +80 XP)',
    xpRewards: [0, 40, 60, 80],
  },
  {
    id: '20_bouts',
    bouts: 20,
    timeLimitSec: 300,
    rankJp: '二十本勝負',
    shortVi: 'Trung đẳng · 20 hiệp (05:00)',
    titleVi: 'Trung đẳng · 20 hiệp bấm giờ (Giới hạn 5 phút · Thưởng tối đa +150 XP)',
    xpRewards: [0, 80, 110, 150],
  },
  {
    id: '30_bouts',
    bouts: 30,
    timeLimitSec: 420,
    rankJp: '三十本勝負',
    shortVi: 'Cao đẳng · 30 hiệp (07:00)',
    titleVi: 'Cao đẳng · 30 hiệp bấm giờ (Giới hạn 7 phút · Thưởng tối đa +220 XP)',
    xpRewards: [0, 120, 165, 220],
  },
] as const;

export function getKataTierSpec(tierId: DojoKataTierId): KataTierSpec {
  return KATA_TIER_SPECS.find((t) => t.id === tierId) ?? KATA_TIER_SPECS[0];
}

export interface ConjugatableWord {
  id: string;
  kanji: string;
  reading: string;
  meaningVi: string;
  sinoViet?: string;
  kind: ConjugatableKind;
  levelTag?: 'N5' | 'N4' | 'N3' | 'N2' | 'N1';
  transitivity?: 'intransitive' | 'transitive';
  pairKanji?: string;
  isHomophoneTrap?: boolean;
  isIkuException?: boolean;
  isIiException?: boolean;
  isTrapGodanRu?: boolean;
}

export interface ConjugationFormMeta {
  id: ConjugationFormId;
  tier: ConjugationTier;
  labelVi: string;
  labelJp: string;
  appliesToVerbs: boolean;
  appliesToAdjectives: boolean;
}

export interface ConjugationNudgeSpec {
  hiragana: string;
  messageVi: string;
}

export interface ConjugationResult {
  kanjiForm: string;
  hiraganaForm: string;
  altHiraganaForms: string[];
  raNukiColloquial?: string;
  nudges?: ConjugationNudgeSpec[];
  ruleVi: string;
}

export const CONJUGATION_FORMS: readonly ConjugationFormMeta[] = [
  // N5 Foundation (6 verb forms + 6 adjective forms)
  {
    id: 'polite_masu',
    tier: 'n5',
    labelVi: 'Thể lịch sự (〜ます / 〜です)',
    labelJp: '丁寧形',
    appliesToVerbs: true,
    appliesToAdjectives: true,
  },
  {
    id: 'negative_nai',
    tier: 'n5',
    labelVi: 'Thể phủ định ngắn (〜ない)',
    labelJp: 'ない形',
    appliesToVerbs: true,
    appliesToAdjectives: true,
  },
  {
    id: 'te_form',
    tier: 'n5',
    labelVi: 'Thể nối (〜て / 〜で)',
    labelJp: 'て形',
    appliesToVerbs: true,
    appliesToAdjectives: true,
  },
  {
    id: 'past_ta',
    tier: 'n5',
    labelVi: 'Thể quá khứ ngắn (〜た / 〜だった)',
    labelJp: 'た形',
    appliesToVerbs: true,
    appliesToAdjectives: true,
  },
  {
    id: 'past_negative',
    tier: 'n5',
    labelVi: 'Quá khứ phủ định (〜なかった)',
    labelJp: '過去否定形',
    appliesToVerbs: true,
    appliesToAdjectives: true,
  },
  {
    id: 'desire_tai',
    tier: 'n5',
    labelVi: 'Mong muốn hành động (〜たい)',
    labelJp: '希望形',
    appliesToVerbs: true,
    appliesToAdjectives: false,
  },
  {
    id: 'adverbial',
    tier: 'n5',
    labelVi: 'Phó từ hóa bổ nghĩa động từ (〜く / 〜に)',
    labelJp: '連用・副詞形',
    appliesToVerbs: false,
    appliesToAdjectives: true,
  },

  // N4 Core (6 verb forms + 1 adjective form)
  {
    id: 'potential',
    tier: 'n4',
    labelVi: 'Thể khả năng (Có thể làm...)',
    labelJp: '可能形',
    appliesToVerbs: true,
    appliesToAdjectives: false,
  },
  {
    id: 'volitional',
    tier: 'n4',
    labelVi: 'Thể ý chí (Định làm / Cùng làm...)',
    labelJp: '意向形',
    appliesToVerbs: true,
    appliesToAdjectives: false,
  },
  {
    id: 'conditional_ba',
    tier: 'n4',
    labelVi: 'Thể điều kiện giả định (〜ば / 〜なら)',
    labelJp: '仮定形',
    appliesToVerbs: true,
    appliesToAdjectives: true,
  },
  {
    id: 'passive',
    tier: 'n4',
    labelVi: 'Thể bị động (Bị / Được...)',
    labelJp: '受身形',
    appliesToVerbs: true,
    appliesToAdjectives: false,
  },
  {
    id: 'causative',
    tier: 'n4',
    labelVi: 'Thể sai khiến (Bắt / Cho phép làm...)',
    labelJp: '使役形',
    appliesToVerbs: true,
    appliesToAdjectives: false,
  },
  {
    id: 'causative_passive',
    tier: 'n4',
    labelVi: 'Thể bị động sai khiến (Bị bắt phải làm...)',
    labelJp: '使役受身形',
    appliesToVerbs: true,
    appliesToAdjectives: false,
  },

  // N3 & N2 Intermediate-Advanced (4 verb forms)
  {
    id: 'imperative',
    tier: 'n3_n2',
    labelVi: 'Thể mệnh lệnh trực tiếp (命令)',
    labelJp: '命令形',
    appliesToVerbs: true,
    appliesToAdjectives: false,
  },
  {
    id: 'colloquial_chau',
    tier: 'n3_n2',
    labelVi: 'Khẩu ngữ rút gọn của 〜てしまう (〜ちゃう / 〜じゃう)',
    labelJp: '縮約形',
    appliesToVerbs: true,
    appliesToAdjectives: false,
  },
  {
    id: 'zu_form',
    tier: 'n3_n2',
    labelVi: 'Cổ ngữ phủ định văn viết (〜ず)',
    labelJp: '古語否定（〜ず）',
    appliesToVerbs: true,
    appliesToAdjectives: false,
  },
  {
    id: 'zaru_wo_enai',
    tier: 'n3_n2',
    labelVi: 'Bất đắc dĩ đành phải làm (〜ざるを得ない)',
    labelJp: '〜ざるを得ない',
    appliesToVerbs: true,
    appliesToAdjectives: false,
  },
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
  う: {
    i: 'い',
    a: 'わ',
    e: 'え',
    o: 'お',
    te: 'って',
    ta: 'った',
    teRuleVi: 'đuôi う/つ/る biến âm ngắt thành って / った (riêng cột a của う phải đổi sang わ, không dùng あ)',
  },
  つ: {
    i: 'ち',
    a: 'た',
    e: 'て',
    o: 'と',
    te: 'って',
    ta: 'った',
    teRuleVi: 'đuôi う/つ/る biến âm ngắt thành って / った',
  },
  る: {
    i: 'り',
    a: 'ら',
    e: 'れ',
    o: 'ろ',
    te: 'って',
    ta: 'った',
    teRuleVi: 'động từ Nhóm 1 đuôi る biến âm ngắt thành って / った',
  },
  む: {
    i: 'み',
    a: 'ま',
    e: 'め',
    o: 'も',
    te: 'んで',
    ta: 'んだ',
    teRuleVi: 'đuôi む/ぶ/ぬ biến âm mũi đục thành んで / んだ',
  },
  ぶ: {
    i: 'び',
    a: 'ば',
    e: 'べ',
    o: 'ぼ',
    te: 'んで',
    ta: 'んだ',
    teRuleVi: 'đuôi む/ぶ/ぬ biến âm mũi đục thành んで / んだ',
  },
  ぬ: {
    i: 'に',
    a: 'な',
    e: 'ね',
    o: 'の',
    te: 'んで',
    ta: 'んだ',
    teRuleVi: 'đuôi む/ぶ/ぬ biến âm mũi đục thành んで / んだ',
  },
  く: {
    i: 'き',
    a: 'か',
    e: 'け',
    o: 'こ',
    te: 'いて',
    ta: 'いた',
    teRuleVi: 'đuôi く đổi thành いて / いた (ngoại lệ duy nhất: 行く -> いって / いった)',
  },
  ぐ: {
    i: 'ぎ',
    a: 'が',
    e: 'げ',
    o: 'ご',
    te: 'いで',
    ta: 'いだ',
    teRuleVi: 'đuôi ぐ giữ âm đục đổi thành いで / いだ',
  },
  す: {
    i: 'し',
    a: 'さ',
    e: 'せ',
    o: 'そ',
    te: 'して',
    ta: 'した',
    teRuleVi: 'đuôi す đổi thành して / した',
  },
};

export function isAdjectiveKind(kind: ConjugatableKind): boolean {
  return kind === 'i_adj' || kind === 'na_adj';
}

export function matchesPosFilter(word: ConjugatableWord, filter: ConjugationPosFilter): boolean {
  const isAdj = isAdjectiveKind(word.kind);
  switch (filter) {
    case 'all':
      return true;
    case 'verbs':
      return !isAdj;
    case 'trap_godan_ru':
      return Boolean(word.isTrapGodanRu);
    case 'homophone_and_pairs':
      return Boolean(word.isHomophoneTrap || word.pairKanji);
    case 'irregular':
      return (
        word.kind === 'suru' ||
        word.kind === 'kuru' ||
        Boolean(word.isIkuException) ||
        Boolean(word.isIiException)
      );
    case 'adjectives':
      return isAdj;
  }
}

export function getApplicableForms(
  word: ConjugatableWord,
  tierFilter: ConjugationTierFilter
): ConjugationFormMeta[] {
  const isAdj = isAdjectiveKind(word.kind);
  return CONJUGATION_FORMS.filter((f) => {
    if (tierFilter !== 'all' && f.tier !== tierFilter) return false;
    if (isAdj && !f.appliesToAdjectives) return false;
    if (!isAdj && !f.appliesToVerbs) return false;
    return true;
  });
}

function trapNoteSuffix(word: ConjugatableWord): string {
  return word.isTrapGodanRu
    ? ' Lưu ý: Tuy kết thúc bằng âm i/e + る nhưng đây là động từ bẫy Nhóm 1 (五段), không được bỏ る như Nhóm 2!'
    : '';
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
    const trapTip = trapNoteSuffix(word);

    switch (form) {
      case 'polite_masu':
        return {
          kanjiForm: `${kStem}${shift.i}ます`,
          hiraganaForm: `${rStem}${shift.i}ます`,
          altHiraganaForms: [],
          ruleVi: `Nhóm 1: chuyển âm cuối cột u (${lastKana}) sang cột i (${shift.i}) + ます.${trapTip}`,
        };
      case 'negative_nai':
        return {
          kanjiForm: `${kStem}${shift.a}ない`,
          hiraganaForm: `${rStem}${shift.a}ない`,
          altHiraganaForms: [],
          ruleVi: `Nhóm 1: chuyển âm cuối cột u (${lastKana}) sang cột a (${shift.a}) + ない.${trapTip}`,
        };
      case 'te_form': {
        const teTail = word.isIkuException ? 'って' : shift.te;
        return {
          kanjiForm: `${kStem}${teTail}`,
          hiraganaForm: `${rStem}${teTail}`,
          altHiraganaForms: [],
          ruleVi: word.isIkuException
            ? 'Ngoại lệ đặc biệt của Nhóm 1: 行く (いく) chia âm ngắt thành 行って (いって).'
            : `Nhóm 1: ${shift.teRuleVi}.${trapTip}`,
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
            : `Nhóm 1: ${shift.teRuleVi}.${trapTip}`,
        };
      }
      case 'past_negative':
        return {
          kanjiForm: `${kStem}${shift.a}なかった`,
          hiraganaForm: `${rStem}${shift.a}なかった`,
          altHiraganaForms: [],
          ruleVi: `Nhóm 1 (Quá khứ phủ định): chuyển sang cột a (${shift.a}) + なかった.${trapTip}`,
        };
      case 'desire_tai':
        return {
          kanjiForm: `${kStem}${shift.i}たい`,
          hiraganaForm: `${rStem}${shift.i}たい`,
          altHiraganaForms: [],
          ruleVi: `Nhóm 1 (Mong muốn): bỏ ます ở gốc cột i (${shift.i}) + たい.${trapTip}`,
        };
      case 'potential':
        return {
          kanjiForm: `${kStem}${shift.e}る`,
          hiraganaForm: `${rStem}${shift.e}る`,
          altHiraganaForms: [],
          ruleVi: `Nhóm 1 (Khả năng): chuyển âm cuối cột u (${lastKana}) sang cột e (${shift.e}) + る.${trapTip}`,
        };
      case 'volitional':
        return {
          kanjiForm: `${kStem}${shift.o}う`,
          hiraganaForm: `${rStem}${shift.o}う`,
          altHiraganaForms: [],
          ruleVi: `Nhóm 1 (Ý chí): chuyển âm cuối cột u (${lastKana}) sang cột o (${shift.o}) + う.${trapTip}`,
        };
      case 'conditional_ba':
        return {
          kanjiForm: `${kStem}${shift.e}ば`,
          hiraganaForm: `${rStem}${shift.e}ば`,
          altHiraganaForms: [],
          ruleVi: `Nhóm 1 (Điều kiện ば): chuyển âm cuối cột u (${lastKana}) sang cột e (${shift.e}) + ば.${trapTip}`,
        };
      case 'passive':
        return {
          kanjiForm: `${kStem}${shift.a}れる`,
          hiraganaForm: `${rStem}${shift.a}れる`,
          altHiraganaForms: [],
          ruleVi: `Nhóm 1 (Bị động): chuyển âm cuối cột u (${lastKana}) sang cột a (${shift.a}) + れる.${trapTip}`,
        };
      case 'causative':
        return {
          kanjiForm: `${kStem}${shift.a}せる`,
          hiraganaForm: `${rStem}${shift.a}せる`,
          altHiraganaForms: [],
          nudges:
            lastKana !== 'す'
              ? [
                  {
                    hiragana: `${rStem}${shift.a}させる`,
                    messageVi: `Bạn vừa chèn dư âm さ (さ入れ言葉: ${rStem}${shift.a}させる). Động từ Nhóm 1 chỉ nối cột a (${shift.a}) + せる -> hãy gõ lại chuẩn xác nhé!`,
                  },
                ]
              : undefined,
          ruleVi: `Nhóm 1 (Sai khiến): chuyển âm cuối cột u (${lastKana}) sang cột a (${shift.a}) + せる (không chèn dư さ).${trapTip}`,
        };
      case 'causative_passive': {
        if (lastKana === 'す') {
          return {
            kanjiForm: `${kStem}させられる`,
            hiraganaForm: `${rStem}させられる`,
            altHiraganaForms: [],
            nudges: [
              {
                hiragana: `${rStem}さされる`,
                messageVi: `Riêng động từ Nhóm 1 kết thúc bằng す (như ${word.kanji}) KHÔNG rút gọn thành *さされる vì trùng âm, bắt buộc giữ đầy đủ させられる -> hãy gõ lại nhé!`,
              },
            ],
            ruleVi: 'Ngoại lệ đuôi す Nhóm 1 (Bị động sai khiến): bắt buộc giữ nguyên さ + せられる (không rút gọn thành *さされる).',
          };
        }
        return {
          kanjiForm: `${kStem}${shift.a}される`,
          hiraganaForm: `${rStem}${shift.a}される`,
          altHiraganaForms: [`${rStem}${shift.a}せられる`],
          ruleVi: `Nhóm 1 (Bị động sai khiến): chuyển sang cột a (${shift.a}) + される (dạng rút gọn chuẩn; dạng đầy đủ ${shift.a}せられる cũng được chấp nhận).${trapTip}`,
        };
      }
      case 'imperative':
        return {
          kanjiForm: `${kStem}${shift.e}`,
          hiraganaForm: `${rStem}${shift.e}`,
          altHiraganaForms: [],
          ruleVi: `Nhóm 1 (Mệnh lệnh): chuyển thẳng âm cuối cột u (${lastKana}) sang cột e (${shift.e}).${trapTip}`,
        };
      case 'colloquial_chau': {
        const teTail = word.isIkuException ? 'って' : shift.te;
        const chauTail = teTail.endsWith('で')
          ? `${teTail.slice(0, -1)}じゃう`
          : `${teTail.slice(0, -1)}ちゃう`;
        return {
          kanjiForm: `${kStem}${chauTail}`,
          hiraganaForm: `${rStem}${chauTail}`,
          altHiraganaForms: [],
          ruleVi: teTail.endsWith('で')
            ? `Khẩu ngữ N3: 〜でしまう biến âm đục thành 〜じゃう (${teTail}しまう -> ${chauTail}).`
            : `Khẩu ngữ N3: 〜てしまう rút gọn thành 〜ちゃう (${teTail}しまう -> ${chauTail}).`,
        };
      }
      case 'zu_form':
        return {
          kanjiForm: `${kStem}${shift.a}ず`,
          hiraganaForm: `${rStem}${shift.a}ず`,
          altHiraganaForms: [],
          ruleVi: `Nhóm 1 (Cổ ngữ phủ định 〜ず): chuyển sang cột a (${shift.a}) + ず (tương đương 〜ないで trong văn viết).${trapTip}`,
        };
      case 'zaru_wo_enai':
        return {
          kanjiForm: `${kStem}${shift.a}ざるを得ない`,
          hiraganaForm: `${rStem}${shift.a}ざるをえない`,
          altHiraganaForms: [],
          ruleVi: `Nhóm 1 (〜ざるを得ない N2): chuyển sang cột a (${shift.a}) + ざるを得ない (đành phải làm dù không muốn).${trapTip}`,
        };
      default:
        throw new Error(`Form '${form}' does not apply to Godan verb`);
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
      case 'past_negative':
        return { kanjiForm: `${kStem}なかった`, hiraganaForm: `${rStem}なかった`, altHiraganaForms: [], ruleVi: 'Nhóm 2 (Quá khứ phủ định): bỏ る thêm なかった.' };
      case 'desire_tai':
        return { kanjiForm: `${kStem}たい`, hiraganaForm: `${rStem}たい`, altHiraganaForms: [], ruleVi: 'Nhóm 2 (Mong muốn): bỏ る thêm たい.' };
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
      case 'causative':
        return { kanjiForm: `${kStem}させる`, hiraganaForm: `${rStem}させる`, altHiraganaForms: [], ruleVi: 'Nhóm 2 (Sai khiến): bỏ る thêm させる.' };
      case 'causative_passive':
        return {
          kanjiForm: `${kStem}させられる`,
          hiraganaForm: `${rStem}させられる`,
          altHiraganaForms: [],
          ruleVi: 'Nhóm 2 (Bị động sai khiến): bỏ る thêm させられる (không rút gọn thành *される).',
        };
      case 'imperative':
        return {
          kanjiForm: `${kStem}ろ`,
          hiraganaForm: `${rStem}ろ`,
          altHiraganaForms: [`${rStem}よ`],
          ruleVi: 'Nhóm 2 (Mệnh lệnh): bỏ る thêm ろ (trong văn viết trang trọng có thể gặp 〜よ).',
        };
      case 'colloquial_chau':
        return {
          kanjiForm: `${kStem}ちゃう`,
          hiraganaForm: `${rStem}ちゃう`,
          altHiraganaForms: [],
          ruleVi: 'Nhóm 2 (Khẩu ngữ N3): bỏ る + てしまう rút gọn thành 〜ちゃう.',
        };
      case 'zu_form':
        return {
          kanjiForm: `${kStem}ず`,
          hiraganaForm: `${rStem}ず`,
          altHiraganaForms: [],
          ruleVi: 'Nhóm 2 (Cổ ngữ phủ định): bỏ る thêm ず.',
        };
      case 'zaru_wo_enai':
        return {
          kanjiForm: `${kStem}ざるを得ない`,
          hiraganaForm: `${rStem}ざるをえない`,
          altHiraganaForms: [],
          ruleVi: 'Nhóm 2 (〜ざるを得ない N2): bỏ る thêm ざるを得ない.',
        };
      default:
        throw new Error(`Form '${form}' does not apply to Ichidan verb`);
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
      case 'past_negative':
        return { kanjiForm: `${kPrefix}しなかった`, hiraganaForm: `${rPrefix}しなかった`, altHiraganaForms: [], ruleVi: 'Nhóm 3 (する): đổi する -> しなかった.' };
      case 'desire_tai':
        return { kanjiForm: `${kPrefix}したい`, hiraganaForm: `${rPrefix}したい`, altHiraganaForms: [], ruleVi: 'Nhóm 3 (する): đổi する -> したい.' };
      case 'potential':
        return { kanjiForm: `${kPrefix}できる`, hiraganaForm: `${rPrefix}できる`, altHiraganaForms: [], ruleVi: 'Nhóm 3 (Khả năng của する): đổi hoàn toàn する -> できる.' };
      case 'volitional':
        return { kanjiForm: `${kPrefix}しよう`, hiraganaForm: `${rPrefix}しよう`, altHiraganaForms: [], ruleVi: 'Nhóm 3 (Ý chí): đổi する -> しよう.' };
      case 'conditional_ba':
        return { kanjiForm: `${kPrefix}すれば`, hiraganaForm: `${rPrefix}すれば`, altHiraganaForms: [], ruleVi: 'Nhóm 3 (Điều kiện ば): đổi する -> すれば.' };
      case 'passive':
        return { kanjiForm: `${kPrefix}される`, hiraganaForm: `${rPrefix}される`, altHiraganaForms: [], ruleVi: 'Nhóm 3 (Bị động): đổi する -> される.' };
      case 'causative':
        return { kanjiForm: `${kPrefix}させる`, hiraganaForm: `${rPrefix}させる`, altHiraganaForms: [], ruleVi: 'Nhóm 3 (Sai khiến): đổi する -> させる.' };
      case 'causative_passive':
        return { kanjiForm: `${kPrefix}させられる`, hiraganaForm: `${rPrefix}させられる`, altHiraganaForms: [], ruleVi: 'Nhóm 3 (Bị động sai khiến): đổi する -> させられる.' };
      case 'imperative':
        return {
          kanjiForm: `${kPrefix}しろ`,
          hiraganaForm: `${rPrefix}しろ`,
          altHiraganaForms: [`${rPrefix}せよ`],
          ruleVi: 'Nhóm 3 (Mệnh lệnh của する): đổi する -> しろ (hoặc cổ văn trang trọng せよ).',
        };
      case 'colloquial_chau':
        return {
          kanjiForm: `${kPrefix}しちゃう`,
          hiraganaForm: `${rPrefix}しちゃう`,
          altHiraganaForms: [],
          ruleVi: 'Nhóm 3 (Khẩu ngữ N3): してしまう rút gọn thành しちゃう.',
        };
      case 'zu_form':
        return {
          kanjiForm: `${kPrefix}せず`,
          hiraganaForm: `${rPrefix}せず`,
          altHiraganaForms: [],
          nudges: [
            {
              hiragana: `${rPrefix}しず`,
              messageVi: `Bẫy cổ ngữ Nhóm 3: する KHÔNG chia thành *しず, mà bắt buộc đổi sang せず (${rPrefix}せず) -> hãy gõ lại nhé!`,
            },
          ],
          ruleVi: 'Bất quy tắc đặc biệt của する với 〜ず: bắt buộc đổi する -> せず (tuyệt đối không dùng *しず).',
        };
      case 'zaru_wo_enai':
        return {
          kanjiForm: `${kPrefix}せざるを得ない`,
          hiraganaForm: `${rPrefix}せざるをえない`,
          altHiraganaForms: [],
          nudges: [
            {
              hiragana: `${rPrefix}しざるをえない`,
              messageVi: `Bẫy kinh điển JLPT N2: する đi với 〜ざるを得ない bắt buộc đổi sang せざるを得ない (${rPrefix}せざるをえない), không dùng *しざる -> hãy gõ lại nhé!`,
            },
          ],
          ruleVi: 'Bẫy số 1 đề thi N2: する + ざるを得ない bắt buộc chia thành せざるを得ない (không dùng *しざるを得ない).',
        };
      default:
        throw new Error(`Form '${form}' does not apply to Suru verb`);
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
      case 'past_negative':
        return { kanjiForm: '来なかった', hiraganaForm: 'こなかった', altHiraganaForms: [], ruleVi: 'Bất quy tắc 来る (Quá khứ phủ định): giữ âm ko của こない -> こなかった.' };
      case 'desire_tai':
        return { kanjiForm: '来たい', hiraganaForm: 'きたい', altHiraganaForms: [], ruleVi: 'Bất quy tắc 来る (Mong muốn): dựa trên gốc きます -> きたい (ki-tai).' };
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
      case 'causative':
        return { kanjiForm: '来させる', hiraganaForm: 'こさせる', altHiraganaForms: [], ruleVi: 'Bất quy tắc 来る (Sai khiến): chuyển sang âm ko -> こさせる (ko-saseru).' };
      case 'causative_passive':
        return { kanjiForm: '来させられる', hiraganaForm: 'こさせられる', altHiraganaForms: [], ruleVi: 'Bất quy tắc 来る (Bị động sai khiến): đọc là こさせられる (ko-saserareru).' };
      case 'imperative':
        return { kanjiForm: '来い', hiraganaForm: 'こい', altHiraganaForms: [], ruleVi: 'Bất quy tắc đặc biệt 来る (Mệnh lệnh): đọc là こい (ko-i).' };
      case 'colloquial_chau':
        return { kanjiForm: '来ちゃう', hiraganaForm: 'きちゃう', altHiraganaForms: [], ruleVi: 'Bất quy tắc 来る (Khẩu ngữ N3): きてしまう rút gọn thành きちゃう.' };
      case 'zu_form':
        return { kanjiForm: '来ず', hiraganaForm: 'こず', altHiraganaForms: [], ruleVi: 'Bất quy tắc 来る (Cổ ngữ phủ định): dựa trên こない -> こず (ko-zu).' };
      case 'zaru_wo_enai':
        return { kanjiForm: '来ざるを得ない', hiraganaForm: 'こざるをえない', altHiraganaForms: [], ruleVi: 'Bất quy tắc 来る (〜ざるを得ない N2): dựa trên こない -> こざるを得ない.' };
      default:
        throw new Error(`Form '${form}' does not apply to Kuru verb`);
    }
  }

  if (word.kind === 'i_adj') {
    const kPrefix = word.kanji.slice(0, -2);
    const rPrefix = word.reading.slice(0, -2);
    const kStem = word.isIiException ? (kPrefix ? `${kPrefix}よ` : '良') : word.kanji.slice(0, -1);
    const rStem = word.isIiException ? `${rPrefix}よ` : word.reading.slice(0, -1);
    switch (form) {
      case 'polite_masu':
        return {
          kanjiForm: `${word.kanji}です`,
          hiraganaForm: `${word.reading}です`,
          altHiraganaForms: word.isIiException ? [`${rPrefix}よいです`] : [],
          ruleVi: 'Tính từ đuôi い: giữ nguyên い thêm です.',
        };
      case 'negative_nai':
        return {
          kanjiForm: `${kStem}くない`,
          hiraganaForm: `${rStem}くない`,
          altHiraganaForms: [],
          ruleVi: word.isIiException
            ? `Ngoại lệ gốc いい: mọi dạng biến đổi đều phải quay về gốc よ- -> ${rStem}くない.`
            : 'Tính từ đuôi い: bỏ い cuối thêm くない.',
        };
      case 'te_form':
        return {
          kanjiForm: `${kStem}くて`,
          hiraganaForm: `${rStem}くて`,
          altHiraganaForms: [],
          ruleVi: word.isIiException
            ? `Ngoại lệ gốc いい: quay về gốc よ- -> ${rStem}くて.`
            : 'Tính từ đuôi い: bỏ い cuối thêm くて.',
        };
      case 'past_ta':
        return {
          kanjiForm: `${kStem}かった`,
          hiraganaForm: `${rStem}かった`,
          altHiraganaForms: [],
          ruleVi: word.isIiException
            ? `Ngoại lệ gốc いい: quay về gốc よ- -> ${rStem}かった.`
            : 'Tính từ đuôi い: bỏ い cuối thêm かった.',
        };
      case 'past_negative':
        return {
          kanjiForm: `${kStem}くなかった`,
          hiraganaForm: `${rStem}くなかった`,
          altHiraganaForms: [],
          ruleVi: word.isIiException
            ? `Ngoại lệ gốc いい (Quá khứ phủ định): quay về gốc よ- -> ${rStem}くなかった.`
            : 'Tính từ đuôi い (Quá khứ phủ định): bỏ い cuối thêm くなかった.',
        };
      case 'adverbial':
        return {
          kanjiForm: `${kStem}く`,
          hiraganaForm: `${rStem}く`,
          altHiraganaForms: [],
          ruleVi: word.isIiException
            ? `Ngoại lệ gốc いい (Phó từ hóa): quay về gốc よ- -> ${rStem}く (ví dụ: よく分かる).`
            : 'Tính từ đuôi い (Phó từ hóa bổ nghĩa động từ): đổi い cuối thành く.',
        };
      case 'conditional_ba':
        return {
          kanjiForm: `${kStem}ければ`,
          hiraganaForm: `${rStem}ければ`,
          altHiraganaForms: [],
          ruleVi: word.isIiException
            ? `Ngoại lệ gốc いい: quay về gốc よ- -> ${rStem}ければ.`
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
    case 'past_negative':
      return {
        kanjiForm: `${word.kanji}じゃなかった`,
        hiraganaForm: `${word.reading}じゃなかった`,
        altHiraganaForms: [`${word.reading}ではなかった`],
        ruleVi: 'Tính từ đuôi な (Quá khứ phủ định): thêm じゃなかった (hoặc trang trọng ではなかった).',
      };
    case 'adverbial':
      return {
        kanjiForm: `${word.kanji}に`,
        hiraganaForm: `${word.reading}に`,
        altHiraganaForms: [],
        ruleVi: 'Tính từ đuôi な (Phó từ hóa bổ nghĩa động từ): đổi な thành に (ví dụ: 静かに歩く).',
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

  if (expected.nudges) {
    for (const nudgeSpec of expected.nudges) {
      const nudgeCheck = evaluateActiveRecallAttempt(rawInput, nudgeSpec.hiragana);
      if (nudgeCheck.correct) {
        return {
          status: 'nudge',
          messageVi: nudgeSpec.messageVi,
        };
      }
    }
  }

  return {
    status: 'wrong',
    messageVi: `Đáp án chuẩn: ${expected.kanjiForm} (${expected.hiraganaForm})`,
  };
}

export type PairTrapCategory = 'homophone' | 'transitivity';

export interface VerbPairTrapChallenge {
  id: string;
  category: PairTrapCategory;
  levelTag: 'N5' | 'N4' | 'N3' | 'N2' | 'N1';
  leftWordId: string;
  rightWordId: string;
  targetWordId: string;
  targetForm: ConjugationFormId;
  sentenceBeforeBlankJp: string;
  sentenceAfterBlankJp: string;
  sentenceVi: string;
  particleCue: string;
  contrastExplanationVi: string;
}

export function evaluatePairTrapAttempt(
  rawInput: string,
  challenge: VerbPairTrapChallenge,
  wordMap: ReadonlyMap<string, ConjugatableWord>
): {
  status: 'correct' | 'nudge' | 'wrong';
  messageVi: string;
  targetWord: ConjugatableWord;
  partnerWord: ConjugatableWord;
  targetExpected: ConjugationResult;
} {
  const left = wordMap.get(challenge.leftWordId);
  const right = wordMap.get(challenge.rightWordId);
  if (!left || !right) {
    throw new Error(`Missing pair words for challenge '${challenge.id}'`);
  }

  const targetWord = challenge.targetWordId === left.id ? left : right;
  const partnerWord = challenge.targetWordId === left.id ? right : left;
  const targetExpected = conjugateWord(targetWord, challenge.targetForm);
  const partnerExpected = conjugateWord(partnerWord, challenge.targetForm);
  const formMeta = CONJUGATION_FORMS.find((f) => f.id === challenge.targetForm)!;

  const targetCheck = checkConjugationAnswer(rawInput, targetExpected);
  if (targetCheck.status === 'correct' || targetCheck.status === 'nudge') {
    return {
      status: targetCheck.status,
      messageVi: targetCheck.messageVi,
      targetWord,
      partnerWord,
      targetExpected,
    };
  }

  // Check if learner chose the wrong partner verb in the pair!
  const partnerCheck = checkConjugationAnswer(rawInput, partnerExpected);
  if (partnerCheck.status === 'correct' || partnerCheck.status === 'nudge') {
    const nudgeMsg =
      challenge.category === 'transitivity'
        ? `Bạn vừa chia theo động từ cặp ${partnerWord.kanji} (${partnerExpected.hiraganaForm})! Hãy nhìn dấu hiệu "${challenge.particleCue}" trong câu: ở đây phải chọn ${targetWord.kanji} (${targetWord.reading}) rồi chia sang ${formMeta.labelJp} -> hãy gõ lại nhé!`
        : `Bạn vừa chia theo từ đồng âm ${partnerWord.kanji} (${KIND_LABELS[partnerWord.kind]}: ${partnerExpected.hiraganaForm})! Trong câu này nghĩa là "${targetWord.meaningVi}" nên phải chia ${targetWord.kanji} theo ${KIND_LABELS[targetWord.kind]} -> hãy gõ lại nhé!`;
    return {
      status: 'nudge',
      messageVi: nudgeMsg,
      targetWord,
      partnerWord,
      targetExpected,
    };
  }

  return {
    status: 'wrong',
    messageVi: `Đáp án chuẩn: ${targetExpected.kanjiForm} (${targetExpected.hiraganaForm}) [Từ gốc: ${targetWord.kanji} · ${KIND_LABELS[targetWord.kind]}]`,
    targetWord,
    partnerWord,
    targetExpected,
  };
}
