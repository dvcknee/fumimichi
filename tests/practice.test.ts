import { describe, expect, it } from 'vitest';
import {
  buildGrammarClozeQuestion,
  buildKanjiThreeTierQuestion,
  buildSentenceAssemblyQuestion,
  buildVocabContextQuestion,
  evaluateSentenceAssembly,
  PRACTICE_LEVEL_RANK,
  selectAdaptivePracticeRound,
  sliceSrsMicroSession,
  type GrammarPracticeItem,
  type KanjiPracticeItem,
  type VocabPracticeItem,
} from '../src/domain/practice';
import { createEmptyProgress } from '../src/domain/progress';

describe('Adaptive & Level-Locked Practice Engine (Vocab 2-Way, Kanji 3-Tier, Grammar Cloze)', () => {
  const fixedRng = () => 0.37;

  it('locks Kanji 3-tier distractors and compound examples strictly at or below learner level ceiling and prioritizes shared radicals/strokes', () => {
    const pool: KanjiPracticeItem[] = [
      {
        kanji: '待',
        sinoViet: 'ĐÃI',
        strokes: 9,
        components: '彳 + 寺 (9 nét)',
        level: 'n4',
        unitId: 'n4-u1',
        compounds: [
          { headword: '待つ', reading: 'まつ', meaningVi: 'Chờ đợi', level: 'n4', unitId: 'n4-u1' },
          { headword: '歓待', reading: 'かんたい', meaningVi: 'Khoản đãi nồng hậu', level: 'n1', unitId: 'n1-u3' },
        ],
      },
      {
        kanji: '持',
        sinoViet: 'TRÌ',
        strokes: 9,
        components: '扌 + 寺 (9 nét)',
        level: 'n4',
        unitId: 'n4-u1',
        compounds: [],
      },
      {
        kanji: '時',
        sinoViet: 'THỜI',
        strokes: 10,
        components: '日 + 寺 (10 nét)',
        level: 'n5',
        unitId: 'n5-u1',
        compounds: [],
      },
      {
        kanji: '特',
        sinoViet: 'ĐẶC',
        strokes: 10,
        components: '牜 + 寺 (10 nét)',
        level: 'n4',
        unitId: 'n4-u2',
        compounds: [],
      },
      {
        kanji: '一',
        sinoViet: 'NHẤT',
        strokes: 1,
        components: '一 (1 nét)',
        level: 'n5',
        unitId: 'n5-u1',
        compounds: [],
      },
      {
        kanji: '侍',
        sinoViet: 'THỊ',
        strokes: 8,
        components: '亻 + 寺 (8 nét)',
        level: 'n1',
        unitId: 'n1-u4',
        compounds: [],
      },
    ];

    const q = buildKanjiThreeTierQuestion(pool[0], pool, 'n4', fixedRng);
    expect(q.kanjiOptions).toHaveLength(4);
    expect(q.kanjiOptions[q.correctIndex].kanji).toBe('待');

    // N1 radical-twin '侍' MUST be blocked by the N4 level ceiling, and 1-stroke '一' MUST lose to 9-10 stroke '寺' neighbors
    const optionChars = q.kanjiOptions.map((o) => o.kanji);
    expect(optionChars).not.toContain('侍');
    expect(optionChars).not.toContain('一');
    expect(optionChars.sort()).toEqual(['待', '持', '時', '特'].sort());

    // N1 compound '歓待' MUST also be filtered out for an N4 learner
    expect(q.primaryCompound.headword).toBe('待つ');
    expect(q.maskedCompoundSurface).toBe('【 ？ 】つ');
    expect(q.levelCompounds.map((c) => c.headword)).toEqual(['待つ']);
  });

  it('locks Grammar Cloze distractors within level ceiling and prefers sibling patterns from the same grammar chapter', () => {
    const gramPool: GrammarPracticeItem[] = [
      {
        id: 'gp-n4-p1',
        lessonId: 'n4-06',
        lessonTitle: 'Mục đích ために vs ように',
        unitId: 'n4-u2',
        level: 'n4',
        patternJp: 'V-る / V-ない + ように',
        meaningVi: 'Để đạt tới trạng thái có thể',
        connection: 'Động từ khả năng / phi ý chí + ように',
        exampleRubyHtml: '<ruby>忘<rt>わす</rt></ruby>れない<strong>ように</strong>メモします。',
        examplePlain: '忘れないようにメモします。',
        exampleVi: 'Tôi ghi chú lại để khỏi quên.',
      },
      {
        id: 'gp-n4-p2',
        lessonId: 'n4-06',
        lessonTitle: 'Mục đích ために vs ように',
        unitId: 'n4-u2',
        level: 'n4',
        patternJp: 'V-る / N + の + ために',
        meaningVi: 'Vì mục đích chủ ý',
        connection: 'Động từ ý chí + ために',
        exampleRubyHtml: '<ruby>留学<rt>りゅうがく</rt></ruby>する<strong>ために</strong><ruby>貯金<rt>ちょきん</rt></ruby>します。',
        examplePlain: '留学するために貯金します。',
        exampleVi: 'Tôi tiết kiệm tiền để đi du học.',
      },
      {
        id: 'gp-n4-p3',
        lessonId: 'n4-06',
        lessonTitle: 'Mục đích ために vs ように',
        unitId: 'n4-u2',
        level: 'n4',
        patternJp: 'V-る + ようになる',
        meaningVi: 'Trở nên có thể làm được',
        connection: 'Động từ khả năng + ようになる',
        exampleRubyHtml: '<ruby>日本語<rt>にほんご</rt></ruby>が<ruby>話<rt>はな</rt></ruby>せる<strong>ようになりました</strong>。',
        examplePlain: '日本語が話せるようになりました。',
        exampleVi: 'Tôi đã trở nên nói được tiếng Nhật.',
      },
      {
        id: 'gp-n4-p4',
        lessonId: 'n4-08',
        lessonTitle: 'Lời khuyên',
        unitId: 'n4-u2',
        level: 'n4',
        patternJp: 'V-た / V-ない + ほうがいい',
        meaningVi: 'Nên làm / không nên làm',
        connection: 'V-た + ほうがいい',
        exampleRubyHtml: '<ruby>薬<rt>くすり</rt></ruby>を<ruby>飲<rt>の</rt></ruby>んだ<strong>ほうがいい</strong>です。',
        examplePlain: '薬を飲んだほうがいいです。',
        exampleVi: 'Bạn nên uống thuốc đi.',
      },
      {
        id: 'gp-n1-classical',
        lessonId: 'n1-02',
        lessonTitle: 'Mục đích cổ văn',
        unitId: 'n1-u1',
        level: 'n1',
        patternJp: 'V-んがため（に）',
        meaningVi: 'Vì mục đích tối thượng',
        connection: 'V-ない bỏ ない + んがため',
        exampleRubyHtml: '<ruby>勝<rt>か</rt></ruby>た<strong>んがために</strong><ruby>挑<rt>いど</rt></ruby>む。',
        examplePlain: '勝たんがために挑む。',
        exampleVi: 'Thách đấu cốt để giành chiến thắng.',
      },
    ];

    const q = buildGrammarClozeQuestion(gramPool[0], gramPool, 'n4', fixedRng);
    expect(q.options).toHaveLength(4);
    expect(q.options[q.correctIndex]).toBe('V-る / V-ない + ように');
    expect(q.options).not.toContain('V-んがため（に）');
    expect(q.maskedPlain).toBe('忘れない【 ＿＿＿＿ 】メモします。');
  });

  it('slices SRS micro-sessions to 10/15/20 items, prioritizes leeches, caps new Box-0 flood, and orders adaptive practice by weakness then difficulty', () => {
    const due = [
      ...Array.from({ length: 18 }, (_, i) => ({
        id: `new-${i}`,
        box: 0,
        lapses: 0,
        leech: false,
      })),
      { id: 'rev-1', box: 2, lapses: 0, leech: false },
      { id: 'leech-1', box: 1, lapses: 4, leech: true },
    ];

    // Even when requesting a 15-card session, 2 review cards + max 10 brand-new Box-0 cards = 12 cards (no 18-card new flood)
    const sliced15 = sliceSrsMicroSession(due, 15, 10);
    expect(sliced15).toHaveLength(12);
    expect(sliced15[0].id).toBe('leech-1');
    expect(sliced15[1].id).toBe('rev-1');

    const sliced10 = sliceSrsMicroSession(due, 10, 10);
    expect(sliced10).toHaveLength(10);

    // Vocab context cloze masks <strong> target and blocks higher-level words
    const vocabPool: VocabPracticeItem[] = [
      {
        id: 'v-1',
        level: 'n5',
        unitId: 'n5-u1',
        headword: '図書館',
        reading: 'としょかん',
        meaningVi: 'Thư viện',
        exampleRubyHtml: '<strong><ruby>図書館<rt>としょかん</rt></ruby></strong>で<ruby>本<rt>ほん</rt></ruby>を<ruby>借<rt>か</rt></ruby>ります。',
        examplePlain: '図書館で本を借ります。',
      },
      {
        id: 'v-2',
        level: 'n5',
        unitId: 'n5-u1',
        headword: '郵便局',
        reading: 'ゆうびんきょく',
        meaningVi: 'Bưu điện',
        examplePlain: '郵便局へ行きます。',
      },
      {
        id: 'v-3',
        level: 'n5',
        unitId: 'n5-u1',
        headword: '映画館',
        reading: 'えいがかん',
        meaningVi: 'Rạp chiếu phim',
        examplePlain: '映画館で見ます。',
      },
      {
        id: 'v-4',
        level: 'n5',
        unitId: 'n5-u1',
        headword: '美術館',
        reading: 'びじゅつかん',
        meaningVi: 'Bảo tàng mỹ thuật',
        examplePlain: '美術館は静かです。',
      },
      {
        id: 'v-n1',
        level: 'n1',
        unitId: 'n1-u5',
        headword: '公文書館',
        reading: 'こうぶんしょかん',
        meaningVi: 'Viện lưu trữ văn thư quốc gia',
        examplePlain: '公文書館で史料を閲覧する。',
      },
    ];

    const vq = buildVocabContextQuestion(vocabPool[0], vocabPool, 'n5', fixedRng);
    expect(vq.options).toHaveLength(4);
    expect(vq.options).not.toContain('公文書館');
    expect(vq.maskedPlain).toBe('【 ＿＿＿＿ 】で本を借ります。');

    // Adaptive round ranker puts leech first, then ascending difficultyOrder, and strictly respects level ceiling
    const progress = createEmptyProgress('2026-12-14T00:00:00.000Z');
    progress.srsDeck['k-hard'] = {
      cardId: 'k-hard',
      box: 0,
      intervalDays: 0,
      dueAt: '2026-12-14T00:00:00.000Z',
      lapses: 3,
      lastReviewedAt: '2026-12-14T00:00:00.000Z',
    };
    const items = [
      { id: 'k-12', level: 'n5' as const, unitId: 'n5-u2', difficultyOrder: 12 },
      { id: 'k-4', level: 'n5' as const, unitId: 'n5-u2', difficultyOrder: 4 },
      { id: 'k-hard', level: 'n5' as const, unitId: 'n5-u2', difficultyOrder: 15 },
      { id: 'k-n2', level: 'n2' as const, unitId: 'n2-u1', difficultyOrder: 1 },
    ];
    const round = selectAdaptivePracticeRound(items, progress, {
      targetLevel: 'n5',
      targetUnitId: 'n5-u2',
      ceilingLevel: 'n5',
      sessionSize: 10,
    });
    expect(round.roundItems.map((x) => x.id)).toEqual(['k-hard', 'k-4', 'k-12']);
    expect(round.isSynthesisFallback).toBe(false);
    expect(round.roundItems.every((x) => PRACTICE_LEVEL_RANK[x.level] <= PRACTICE_LEVEL_RANK.n5)).toBe(true);

    // Capstone synthesis unit (e.g., n5-u6 with 0 newly introduced Kanji) automatically opens a cumulative N5 synthesis round
    const capstoneRound = selectAdaptivePracticeRound(items, progress, {
      targetLevel: 'n5',
      targetUnitId: 'n5-u6',
      ceilingLevel: 'n5',
      sessionSize: 10,
    });
    expect(capstoneRound.isSynthesisFallback).toBe(true);
    expect(capstoneRound.roundItems.map((x) => x.id)).toEqual(['k-hard', 'k-12', 'k-4']);
    expect(capstoneRound.roundItems.every((x) => x.level === 'n5')).toBe(true);
  });

  it('builds shuffled 4-chunk JLPT star sentence assembly puzzles and grades order accurately (v7.4)', () => {
    const sampleItem: GrammarPracticeItem = {
      id: 'gp-n2-001',
      level: 'n2',
      unitId: 'n2-u1',
      lessonId: 'n2-02',
      lessonTitle: 'Kinh tế & Thủ tục',
      lessonOrder: 1,
      patternJp: '〜に際して',
      meaningVi: 'Nhân dịp / Khi tiến hành việc trang trọng',
      connection: 'N / V-る + に際して',
      exampleRubyHtml: 'お申し込み<strong>に際して</strong>は、注意事項をよくお読みください。',
      examplePlain: 'お申し込みに際しては、注意事項をよくお読みください。',
      exampleVi: 'Khi tiến hành đăng ký, xin vui lòng đọc kỹ lưu ý.',
    };

    const puzzle = buildSentenceAssemblyQuestion(sampleItem, fixedRng);
    expect(puzzle).not.toBeNull();
    expect(puzzle!.orderedChunks).toHaveLength(4);
    expect(puzzle!.shuffledChunks).toHaveLength(4);
    expect(puzzle!.prefix + puzzle!.orderedChunks.join('') + puzzle!.suffix).toBe(
      sampleItem.examplePlain
    );
    expect(puzzle!.shuffledChunks.map((c) => c.text).join('')).not.toBe(
      puzzle!.orderedChunks.join('')
    );

    const rightEval = evaluateSentenceAssembly(puzzle!, [0, 1, 2, 3]);
    expect(rightEval.isExactOrder).toBe(true);
    expect(rightEval.starCorrect).toBe(true);

    const wrongEval = evaluateSentenceAssembly(puzzle!, [3, 2, 1, 0]);
    expect(wrongEval.isExactOrder).toBe(false);
  });
});
