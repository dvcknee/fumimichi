import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { loadConjugationBankModule } from '../../content/index';
import {
  checkConjugationAnswer,
  conjugateWord,
  getApplicableForms,
  KIND_LABELS,
  matchesPosFilter,
  type ConjugatableWord,
  type ConjugationFormMeta,
  type ConjugationPosFilter,
  type ConjugationResult,
  type ConjugationTierFilter,
} from '../../domain/conjugation';
import { romajiToHiragana } from '../../domain/romaji';
import type { CustomSrsCard, UserProgressState } from '../../domain/types';
import { speakJapanese } from '../storage';
import { IconVolume } from './Icons';

interface ConjugationViewProps {
  progress?: UserProgressState;
  onBackHome: () => void;
  onAddCustomCards?: (cards: CustomSrsCard[]) => void;
  onRecordStudyActivity?: () => void;
}

type DojoMode = 'free' | 'kata' | 'table';

interface ConjugationPrompt {
  key: string;
  word: ConjugatableWord;
  formMeta: ConjugationFormMeta;
  expected: ConjugationResult;
}

interface KataAttemptRecord {
  prompt: ConjugationPrompt;
  userTyped: string;
  correct: boolean;
}

const KATA_BOUT_COUNT = 10;

const TIER_BADGES: Record<ConjugationFormMeta['tier'], string> = {
  n5: 'N5',
  n4: 'N4',
  n3_n2: 'N3 · N2',
};

function buildCustomCardFromPrompt(prompt: ConjugationPrompt, nowIso: string): CustomSrsCard {
  const safeId = `conj-${prompt.word.id}-${prompt.formMeta.id}`;
  return {
    id: safeId,
    headword: `${prompt.word.kanji} → ${prompt.expected.kanjiForm}`,
    reading: prompt.expected.hiraganaForm,
    meaningVi: `[${prompt.formMeta.labelJp}] ${prompt.word.meaningVi} (${prompt.formMeta.labelVi})`,
    examplePlain: prompt.expected.ruleVi,
    createdAt: nowIso,
  };
}

function getKataSeal(correctCount: number, total: number): {
  seal: '極' | '良' | '可' | '未';
  verdictVi: string;
  passed: boolean;
} {
  const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  if (pct === 100) {
    return { seal: '極', verdictVi: 'Tinh thông tuyệt đối (100%)', passed: true };
  }
  if (pct >= 85) {
    return { seal: '良', verdictVi: 'Phản xạ vững vàng (Đạt chuẩn Khá)', passed: true };
  }
  if (pct >= 80) {
    return { seal: '可', verdictVi: 'Đạt chuẩn qua ải (80%)', passed: true };
  }
  return { seal: '未', verdictVi: 'Chưa đủ 80% để đóng ấn, hãy rèn lại các thể sai bên dưới', passed: false };
}

export function ConjugationView({
  progress,
  onBackHome,
  onAddCustomCards,
  onRecordStudyActivity,
}: ConjugationViewProps) {
  const [words, setWords] = useState<readonly ConjugatableWord[] | null>(null);
  const [dojoMode, setDojoMode] = useState<DojoMode>('free');
  const [tierFilter, setTierFilter] = useState<ConjugationTierFilter>('all');
  const [posFilter, setPosFilter] = useState<ConjugationPosFilter>('all');

  // Free drill state
  const [promptIdx, setPromptIdx] = useState<number>(0);
  const [answerInput, setAnswerInput] = useState<string>('');
  const [nudgeText, setNudgeText] = useState<string | null>(null);
  const [resultState, setResultState] = useState<{
    correct: boolean;
    messageVi: string;
  } | null>(null);
  const [streak, setStreak] = useState<number>(0);
  const [bestStreak, setBestStreak] = useState<number>(0);
  const [correctTotal, setCorrectTotal] = useState<number>(0);
  const [attemptTotal, setAttemptTotal] = useState<number>(0);

  // 10-Bout Kata Challenge state
  const [kataQueue, setKataQueue] = useState<ConjugationPrompt[]>([]);
  const [kataIdx, setKataIdx] = useState<number>(0);
  const [kataHistory, setKataHistory] = useState<KataAttemptRecord[]>([]);
  const [kataFinished, setKataFinished] = useState<boolean>(false);

  // Paradigm Table Inspector state
  const [inspectQuery, setInspectQuery] = useState<string>('');
  const [inspectWordId, setInspectWordId] = useState<string>('cj-01');

  const [showRuleSheet, setShowRuleSheet] = useState<boolean>(false);
  const [voiceMissing, setVoiceMissing] = useState<boolean>(false);

  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    loadConjugationBankModule().then((mod) => {
      if (!cancelled) {
        setWords(mod.CONJUGATION_WORD_BANK);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const promptPool: ConjugationPrompt[] = useMemo(() => {
    if (!words) return [];
    const pairs: ConjugationPrompt[] = [];
    for (const word of words) {
      if (!matchesPosFilter(word, posFilter)) continue;

      const forms = getApplicableForms(word, tierFilter);
      for (const formMeta of forms) {
        pairs.push({
          key: `${word.id}:${formMeta.id}`,
          word,
          formMeta,
          expected: conjugateWord(word, formMeta.id),
        });
      }
    }
    for (let i = pairs.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = pairs[i];
      pairs[i] = pairs[j];
      pairs[j] = tmp;
    }
    return pairs;
  }, [words, tierFilter, posFilter]);

  function startNewKataBout(sourcePool: ConjugationPrompt[] = promptPool) {
    const copy = [...sourcePool];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    setKataQueue(copy.slice(0, Math.min(KATA_BOUT_COUNT, copy.length)));
    setKataIdx(0);
    setKataHistory([]);
    setKataFinished(false);
    setAnswerInput('');
    setNudgeText(null);
    setResultState(null);
    window.setTimeout(() => {
      inputRef.current?.focus();
    }, 20);
  }

  useEffect(() => {
    setPromptIdx(0);
    setAnswerInput('');
    setNudgeText(null);
    setResultState(null);
    if (dojoMode === 'kata' && promptPool.length > 0) {
      startNewKataBout(promptPool);
    }
  }, [promptPool]);

  const activePrompt: ConjugationPrompt | null =
    dojoMode === 'kata'
      ? kataQueue[kataIdx] ?? null
      : promptPool.length > 0
        ? promptPool[promptIdx % promptPool.length]
        : null;

  const liveHiraganaPreview = useMemo(() => {
    const trimmed = answerInput.trim();
    if (!trimmed) return '';
    return romajiToHiragana(trimmed, { finalizeTrailingN: false });
  }, [answerInput]);

  const filteredInspectWords = useMemo(() => {
    if (!words) return [];
    const q = inspectQuery.trim().toLowerCase();
    if (!q) return [...words];
    const qHira = romajiToHiragana(q, { finalizeTrailingN: true });
    return words.filter(
      (w) =>
        w.kanji.toLowerCase().includes(q) ||
        w.reading.includes(q) ||
        (qHira && w.reading.includes(qHira)) ||
        w.meaningVi.toLowerCase().includes(q) ||
        (w.sinoViet && w.sinoViet.toLowerCase().includes(q))
    );
  }, [words, inspectQuery]);

  const inspectedWord: ConjugatableWord | null = useMemo(() => {
    if (!words || words.length === 0) return null;
    const exact = filteredInspectWords.find((w) => w.id === inspectWordId);
    if (exact) return exact;
    return filteredInspectWords[0] ?? words[0];
  }, [words, filteredInspectWords, inspectWordId]);

  const inspectedParadigmRows = useMemo(() => {
    if (!inspectedWord) return [];
    return getApplicableForms(inspectedWord, 'all').map((formMeta) => ({
      formMeta,
      result: conjugateWord(inspectedWord, formMeta.id),
      prompt: {
        key: `${inspectedWord.id}:${formMeta.id}`,
        word: inspectedWord,
        formMeta,
        expected: conjugateWord(inspectedWord, formMeta.id),
      },
    }));
  }, [inspectedWord]);

  const savedSrsIds = useMemo(() => {
    const set = new Set<string>();
    for (const c of progress?.customCards ?? []) {
      set.add(c.id);
    }
    return set;
  }, [progress?.customCards]);

  function isPromptSavedInSrs(prompt: ConjugationPrompt): boolean {
    return savedSrsIds.has(`conj-${prompt.word.id}-${prompt.formMeta.id}`);
  }

  function pinPromptsToSrs(prompts: ConjugationPrompt[]) {
    if (!onAddCustomCards || prompts.length === 0) return;
    const nowIso = new Date().toISOString();
    const cards = prompts.map((p) => buildCustomCardFromPrompt(p, nowIso));
    onAddCustomCards(cards);
  }

  function playAudio(text: string) {
    if (speakJapanese(text) === 'missing_voice') {
      setVoiceMissing(true);
    }
  }

  function advanceNextPrompt() {
    if (dojoMode === 'kata') {
      if (kataIdx + 1 >= kataQueue.length) {
        setKataFinished(true);
        onRecordStudyActivity?.();
      } else {
        setKataIdx((i) => i + 1);
      }
    } else {
      setPromptIdx((idx) => idx + 1);
    }
    setAnswerInput('');
    setNudgeText(null);
    setResultState(null);
    window.setTimeout(() => {
      inputRef.current?.focus();
    }, 20);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!activePrompt) return;

    if (resultState) {
      advanceNextPrompt();
      return;
    }

    const check = checkConjugationAnswer(answerInput, activePrompt.expected);
    if (check.status === 'nudge') {
      setNudgeText(check.messageVi);
      return;
    }

    setNudgeText(null);
    const isCorrect = check.status === 'correct';
    setResultState({
      correct: isCorrect,
      messageVi: check.messageVi,
    });
    setAttemptTotal((n) => n + 1);
    if (isCorrect) {
      setCorrectTotal((n) => n + 1);
      setStreak((s) => {
        const next = s + 1;
        setBestStreak((b) => Math.max(b, next));
        return next;
      });
    } else {
      setStreak(0);
    }

    if (dojoMode === 'kata') {
      setKataHistory((prev) => [
        ...prev,
        {
          prompt: activePrompt,
          userTyped: answerInput.trim(),
          correct: isCorrect,
        },
      ]);
    }
  }

  const accuracyPercent =
    attemptTotal > 0 ? Math.round((correctTotal / attemptTotal) * 100) : 0;

  const kataCorrectCount = kataHistory.filter((h) => h.correct).length;
  const kataMissedPrompts = kataHistory.filter((h) => !h.correct).map((h) => h.prompt);
  const kataVerdict = getKataSeal(kataCorrectCount, kataQueue.length);

  return (
    <div className="book-spread">
      <aside className="book-spine" aria-hidden="true">
        <span>文道・活用道場</span>
        <span className="book-spine-accent">十七活用・特訓</span>
      </aside>

      <div className="stack-lg">
        <header className="stack-sm section-divider-bottom">
          <div className="row-between">
            <span className="kicker">活用道場 · VÕ ĐƯỜNG LUYỆN CHIA 17 THỂ ĐỘNG TỪ & TÍNH TỪ</span>
            <button type="button" className="link-action" onClick={onBackHome}>
              ← Về Trang chủ
            </button>
          </div>
          <h1 className="title-section">
            Phản xạ biến đổi đuôi từ từ Sơ cấp N5 đến Cổ ngữ N2
          </h1>
          <p className="text-muted prose-measure text-sm">
            Ngân hàng 77 mục từ trọng điểm (hơn 1,080 tổ hợp) bao quát đủ 9 phụ âm Nhóm 1, bộ 10 động từ bẫy Nhóm 1 đuôi -iru / -eru, ngoại lệ 行く / いい, sai khiến, bị động sai khiến, khẩu ngữ rút gọn 〜ちゃう / 〜じゃう và cổ ngữ 〜ず / 〜ざるを得ない.
          </p>

          <div className="volume-strip" role="tablist" aria-label="Chọn chế độ rèn luyện tại Võ đường">
            <button
              type="button"
              role="tab"
              aria-selected={dojoMode === 'free'}
              className={`volume-tab ${dojoMode === 'free' ? 'active' : ''}`}
              onClick={() => {
                setDojoMode('free');
                setAnswerInput('');
                setNudgeText(null);
                setResultState(null);
              }}
            >
              <span>自由稽古 · Luyện tự do</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={dojoMode === 'kata'}
              className={`volume-tab ${dojoMode === 'kata' ? 'active' : ''}`}
              onClick={() => {
                setDojoMode('kata');
                startNewKataBout(promptPool);
              }}
            >
              <span>十本勝負 · Khảo bài 10 hiệp</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={dojoMode === 'table'}
              className={`volume-tab ${dojoMode === 'table' ? 'active' : ''}`}
              onClick={() => setDojoMode('table')}
            >
              <span>活用一覧表 · Bảng tra 16 thể theo từ</span>
            </button>
          </div>
        </header>

        {voiceMissing && (
          <div className="voice-notice" role="status">
            Trình duyệt hiện tại chưa cài gói giọng đọc tiếng Nhật (ja-JP). Bạn vẫn luyện gõ chia thể bình thường.
          </div>
        )}

        {dojoMode !== 'table' && (
          <section className="paper-sheet stack-md" aria-label="Bộ lọc và bảng điểm phiên luyện">
            <div className="split-2">
              <div className="field">
                <label htmlFor="conj-tier-select">Bậc thể ngữ pháp</label>
                <select
                  id="conj-tier-select"
                  className="select"
                  value={tierFilter}
                  onChange={(e) => setTierFilter(e.target.value as ConjugationTierFilter)}
                >
                  <option value="all">Tổng hợp toàn bộ 17 thể (N5 → N2)</option>
                  <option value="n5">Nền tảng N5 (ます · ない · て · た · なかった · たい / 副詞)</option>
                  <option value="n4">Mở rộng N4 (Khả năng · Ý chí · ば · Bị động · Sai khiến · Bị động sai khiến)</option>
                  <option value="n3_n2">Trung - Cao cấp N3 & N2 (Mệnh lệnh · 〜ちゃう/じゃう · 〜ず · 〜ざるを得ない)</option>
                </select>
              </div>

              <div className="field">
                <label htmlFor="conj-pos-select">Nhóm từ & Bẫy chuyên sâu</label>
                <select
                  id="conj-pos-select"
                  className="select"
                  value={posFilter}
                  onChange={(e) => setPosFilter(e.target.value as ConjugationPosFilter)}
                >
                  <option value="all">Toàn bộ 77 Động từ & Tính từ ({promptPool.length} tổ hợp)</option>
                  <option value="verbs">Chỉ luyện Động từ (61 từ · Nhóm 1 · 2 · 3)</option>
                  <option value="trap_godan_ru">Đặc trị Bẫy Nhóm 1 đuôi -iru / -eru (帰る · 切る · 知る · 入る · 限る...)</option>
                  <option value="irregular">Đặc trị Nhóm 3 & Ngoại lệ (する · 来る · 行く · いい / かっこいい)</option>
                  <option value="adjectives">Chỉ luyện Tính từ (16 từ · Đuôi い & Đuôi な)</option>
                </select>
              </div>
            </div>

            <div className="exam-score-grid">
              <div className="exam-score-cell">
                <span className="kicker">CHUỖI ĐÚNG LIÊN TIẾP</span>
                <span className="mono-folio title-item">{streak} câu (Cao nhất: {bestStreak})</span>
              </div>
              <div className="exam-score-cell">
                <span className="kicker">ĐỘ CHÍNH XÁC PHIÊN NÀY</span>
                <span className="mono-folio title-item">
                  {correctTotal}/{attemptTotal} ({attemptTotal > 0 ? `${accuracyPercent}%` : 'Chưa chấm'})
                </span>
              </div>
              <div className="exam-score-cell">
                <span className="kicker">
                  {dojoMode === 'kata' ? 'TIẾN ĐỘ KHẢO BÀI 10 HIỆP' : 'KHO ĐỀ ĐANG MỞ'}
                </span>
                <span className="mono-folio title-item">
                  {dojoMode === 'kata'
                    ? `${Math.min(kataHistory.length, kataQueue.length)} / ${kataQueue.length} hiệp`
                    : `${promptPool.length} tổ hợp từ & thể`}
                </span>
              </div>
            </div>
          </section>
        )}

        {/* ================= MODE 2 RESULT: 10-BOUT KATA VERDICT ================= */}
        {dojoMode === 'kata' && kataFinished ? (
          <section className="stack-lg" aria-live="polite">
            <article className="okuzuke-frame stack-lg">
              <div className="row-between hairline-bottom">
                <div>
                  <span className="kicker">活用道場・十本勝負判定証</span>
                  <h2 className="title-section mt-xs">
                    Kết quả Khảo bài 10 Hiệp: {kataCorrectCount} / {kataQueue.length} hiệp chính xác
                  </h2>
                  <p className="text-muted text-sm mt-xs">{kataVerdict.verdictVi}</p>
                </div>
                <span className={`exam-verdict-seal ${kataVerdict.passed ? 'pass' : 'fail'}`}>
                  {kataVerdict.seal}
                </span>
              </div>

              <div className="row-wrap">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => startNewKataBout(promptPool)}
                >
                  Đấu tiếp 10 hiệp mới →
                </button>
                {onAddCustomCards && kataMissedPrompts.length > 0 && (
                  <button
                    type="button"
                    className="btn"
                    onClick={() => pinPromptsToSrs(kataMissedPrompts)}
                  >
                    + Lưu {kataMissedPrompts.length} dạng chia sai vào Sổ thẻ SRS
                  </button>
                )}
                <button
                  type="button"
                  className="btn"
                  onClick={() => setDojoMode('free')}
                >
                  Chuyển sang Luyện tự do
                </button>
              </div>
            </article>

            <section className="stack-md">
              <h3 className="title-item">Biên bản chi tiết 10 hiệp vừa đấu</h3>
              <div className="stack-sm">
                {kataHistory.map((item, idx) => {
                  const saved = isPromptSavedInSrs(item.prompt);
                  return (
                    <article key={`${item.prompt.key}-${idx}`} className="paper-sheet stack-sm">
                      <div className="row-between hairline-bottom">
                        <div className="row-wrap">
                          <span className="kicker">HIỆP {String(idx + 1).padStart(2, '0')}</span>
                          <span className="rubric-tag">{item.prompt.formMeta.labelJp}</span>
                          <span className="sino-tag">{TIER_BADGES[item.prompt.formMeta.tier]}</span>
                        </div>
                        <strong className={item.correct ? 'text-success text-sm' : 'text-danger text-sm'}>
                          {item.correct ? 'Đúng' : 'Sai'}
                        </strong>
                      </div>

                      <div className="row-between">
                        <div className="jp-sans">
                          <strong>{item.prompt.word.kanji}</strong> ({item.prompt.word.reading} · {item.prompt.word.meaningVi}) →{' '}
                          <strong className="text-success">
                            {item.prompt.expected.kanjiForm} ({item.prompt.expected.hiraganaForm})
                          </strong>
                          {!item.correct && (
                            <span className="text-danger"> · Bạn gõ: {item.userTyped || '(trống)'}</span>
                          )}
                        </div>
                        <div className="row-wrap">
                          <button
                            type="button"
                            className="btn btn-sm"
                            onClick={() => playAudio(item.prompt.expected.kanjiForm)}
                          >
                            <IconVolume size={14} /> <span>Nghe</span>
                          </button>
                          {onAddCustomCards && (
                            <button
                              type="button"
                              className="btn btn-sm"
                              disabled={saved}
                              onClick={() => pinPromptsToSrs([item.prompt])}
                            >
                              {saved ? 'Đã lưu SRS' : '+ Ghim SRS'}
                            </button>
                          )}
                        </div>
                      </div>
                      <div className="text-muted text-xs">{item.prompt.expected.ruleVi}</div>
                    </article>
                  );
                })}
              </div>
            </section>
          </section>
        ) : dojoMode === 'table' ? (
          /* ================= MODE 3: 16-FORM PARADIGM TABLE INSPECTOR ================= */
          <section className="okuzuke-frame stack-lg" aria-label="Bảng tra cứu đầy đủ các thể của từng từ">
            <div className="split-2">
              <div className="field">
                <label htmlFor="conj-inspect-filter">
                  Tìm nhanh theo chữ Hán, Hiragana, Romaji hoặc nghĩa tiếng Việt
                </label>
                <input
                  id="conj-inspect-filter"
                  type="text"
                  className="input"
                  value={inspectQuery}
                  onChange={(e) => setInspectQuery(e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="conj-inspect-select">
                  Chọn mục từ cần xem toàn bảng ({filteredInspectWords.length} từ khớp)
                </label>
                <select
                  id="conj-inspect-select"
                  className="select"
                  value={inspectedWord?.id ?? ''}
                  onChange={(e) => setInspectWordId(e.target.value)}
                >
                  {filteredInspectWords.map((w) => (
                    <option key={w.id} value={w.id}>
                      {w.kanji} ({w.reading}) · {w.meaningVi} [{KIND_LABELS[w.kind]}]
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {inspectedWord ? (
              <div className="stack-md">
                <div className="row-between hairline-bottom">
                  <div className="row-wrap">
                    <span className="title-section jp-serif">{inspectedWord.kanji}</span>
                    <span className="rubric-tag">{KIND_LABELS[inspectedWord.kind]}</span>
                    {inspectedWord.isTrapGodanRu && (
                      <span className="sino-tag">Bẫy Nhóm 1 (-iru/-eru)</span>
                    )}
                    {inspectedWord.sinoViet && (
                      <span className="sino-tag">[{inspectedWord.sinoViet}]</span>
                    )}
                  </div>
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => playAudio(inspectedWord.kanji)}
                  >
                    <IconVolume size={14} /> <span>{inspectedWord.reading}</span>
                  </button>
                </div>

                <table className="okuzuke-table">
                  <tbody>
                    {inspectedParadigmRows.map(({ formMeta, result, prompt }) => {
                      const saved = isPromptSavedInSrs(prompt);
                      return (
                        <tr key={formMeta.id}>
                          <th>
                            <div className="stack-xs">
                              <span>
                                [{TIER_BADGES[formMeta.tier]}] {formMeta.labelJp}
                              </span>
                              <span className="text-muted text-xs">{formMeta.labelVi}</span>
                            </div>
                          </th>
                          <td>
                            <div className="row-between">
                              <div className="stack-xs">
                                <div className="jp-sans font-semibold">
                                  {result.kanjiForm}{' '}
                                  <span className="text-muted">({result.hiraganaForm})</span>
                                </div>
                                <div className="text-muted text-xs">{result.ruleVi}</div>
                              </div>
                              <div className="row-wrap">
                                <button
                                  type="button"
                                  className="btn btn-sm"
                                  aria-label={`Nghe ${result.kanjiForm}`}
                                  onClick={() => playAudio(result.kanjiForm)}
                                >
                                  <IconVolume size={14} />
                                </button>
                                {onAddCustomCards && (
                                  <button
                                    type="button"
                                    className="btn btn-sm"
                                    disabled={saved}
                                    onClick={() => pinPromptsToSrs([prompt])}
                                  >
                                    {saved ? 'Đã lưu' : '+ SRS'}
                                  </button>
                                )}
                              </div>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-muted text-sm">Không tìm thấy từ nào khớp từ khóa đang nhập.</p>
            )}
          </section>
        ) : !words || !activePrompt ? (
          <section className="paper-sheet stack-sm" aria-live="polite">
            <span className="kicker">ĐANG MỞ SỔ ĐỘNG TỪ</span>
            <p className="text-muted text-sm">
              {words && promptPool.length === 0
                ? 'Nhóm từ đang chọn không có thể áp dụng ở bậc này (ví dụ Tính từ không chia các thể riêng của Động từ N3/N2). Hãy chọn "Tổng hợp toàn bộ 17 thể" hoặc đổi nhóm từ.'
                : 'Đang tải danh mục 77 từ vựng và bảng quy tắc 17 thể...'}
            </p>
          </section>
        ) : (
          /* ================= MODE 1 & ACTIVE MODE 2 DRILL CARD ================= */
          <section className="okuzuke-frame stack-lg" aria-live="polite">
            <div className="row-between hairline-bottom">
              <div className="row-wrap">
                <span className="rubric-tag">{KIND_LABELS[activePrompt.word.kind]}</span>
                {activePrompt.word.isTrapGodanRu && (
                  <span className="sino-tag">Bẫy Nhóm 1 (-iru/-eru)</span>
                )}
                {activePrompt.word.levelTag && (
                  <span className="sino-tag">Từ vựng {activePrompt.word.levelTag}</span>
                )}
                {activePrompt.word.sinoViet && (
                  <span className="sino-tag">[{activePrompt.word.sinoViet}]</span>
                )}
              </div>
              <span className="mono-folio text-muted text-xs">
                {dojoMode === 'kata'
                  ? `HIỆP ${String(kataIdx + 1).padStart(2, '0')} / ${String(kataQueue.length).padStart(2, '0')}`
                  : `Thẻ #${(promptIdx % promptPool.length) + 1} / ${promptPool.length}`}
              </span>
            </div>

            <div className="stack-sm">
              <div className="row-wrap">
                <div className="tango-headword jp-serif">{activePrompt.word.kanji}</div>
                <button
                  type="button"
                  className="btn btn-sm"
                  aria-label={`Nghe phát âm từ gốc ${activePrompt.word.kanji}`}
                  onClick={() => playAudio(activePrompt.word.kanji)}
                >
                  <IconVolume size={14} /> <span>{activePrompt.word.reading}</span>
                </button>
              </div>
              <div className="text-muted">
                Nghĩa gốc: <strong className="font-semibold">{activePrompt.word.meaningVi}</strong>
              </div>
            </div>

            <div className="ruled-callout stack-sm">
              <span className="kicker">
                YÊU CẦU BIẾN ĐỔI SANG ({TIER_BADGES[activePrompt.formMeta.tier]})
              </span>
              <div className="title-item">
                {activePrompt.formMeta.labelJp} · {activePrompt.formMeta.labelVi}
              </div>
            </div>

            <form className="stack-md" onSubmit={handleSubmit}>
              <div className="recall-input-row">
                <div className="field flex-fill">
                  <label htmlFor="conj-answer-input">
                    Gõ dạng đã chia bằng Hiragana hoặc Romaji (nhấn Enter để chấm)
                  </label>
                  <input
                    ref={inputRef}
                    id="conj-answer-input"
                    type="text"
                    className="ink-input jp-sans"
                    autoComplete="off"
                    autoCapitalize="off"
                    spellCheck={false}
                    value={answerInput}
                    readOnly={resultState !== null}
                    onChange={(e) => {
                      setAnswerInput(e.target.value);
                      if (nudgeText) setNudgeText(null);
                    }}
                  />
                </div>
                <button type="submit" className="btn btn-primary">
                  {resultState
                    ? dojoMode === 'kata' && kataIdx + 1 >= kataQueue.length
                      ? 'Xem bảng kết quả 10 hiệp →'
                      : 'Câu tiếp theo →'
                    : 'Đối chiếu đáp án'}
                </button>
                {!resultState && dojoMode === 'free' && (
                  <button
                    type="button"
                    className="btn"
                    onClick={advanceNextPrompt}
                  >
                    Đổi từ khác
                  </button>
                )}
              </div>

              {liveHiraganaPreview && !resultState && (
                <div className="text-muted text-xs">
                  Chuyển âm Hiragana trực tiếp:{' '}
                  <span className="jp-sans font-semibold">{liveHiraganaPreview}</span>
                </div>
              )}

              {nudgeText && (
                <div className="nudge-notice" role="status">
                  {nudgeText}
                </div>
              )}
            </form>

            {resultState && (
              <div className="ruled-callout stack-sm" role="status">
                <div className="row-between">
                  <div className={`title-item ${resultState.correct ? 'text-success' : 'text-danger'}`}>
                    {resultState.correct ? '印 Chính xác!' : 'Chưa khớp quy tắc'} · {resultState.messageVi}
                  </div>
                  <div className="row-wrap">
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => playAudio(activePrompt.expected.kanjiForm)}
                    >
                      <IconVolume size={14} /> <span>Nghe dạng đã chia</span>
                    </button>
                    {onAddCustomCards && (
                      <button
                        type="button"
                        className="btn btn-sm"
                        disabled={isPromptSavedInSrs(activePrompt)}
                        onClick={() => pinPromptsToSrs([activePrompt])}
                      >
                        {isPromptSavedInSrs(activePrompt)
                          ? 'Đã lưu trong Sổ thẻ SRS'
                          : '+ Ghim dạng chia này vào Sổ thẻ SRS'}
                      </button>
                    )}
                  </div>
                </div>
                {activePrompt.expected.altHiraganaForms.length > 0 && (
                  <div className="text-muted text-xs">
                    Cách chia tương đương được chấp nhận:{' '}
                    {activePrompt.expected.altHiraganaForms.join(' / ')}
                  </div>
                )}
                <div className="text-sm">{activePrompt.expected.ruleVi}</div>
              </div>
            )}
          </section>
        )}

        <section className="paper-sheet stack-md">
          <div className="row-between">
            <div>
              <span className="kicker">早見表 · BẢNG TRA NHANH 17 THỂ & CÁC NGOẠI LỆ BẪY THI</span>
              <h2 className="title-item mt-xs">Tóm lược quy tắc biến âm Động từ & Tính từ từ N5 đến N2</h2>
            </div>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => setShowRuleSheet((v) => !v)}
            >
              {showRuleSheet ? 'Thu gọn bảng quy tắc' : 'Mở bảng quy tắc'}
            </button>
          </div>

          {showRuleSheet && (
            <table className="okuzuke-table">
              <tbody>
                <tr>
                  <th>Nhóm 1 (五段 · て / た / ちゃう)</th>
                  <td>
                    <strong>う · つ · る</strong> → <strong>って / った / っちゃう</strong>;{' '}
                    <strong>む · ぶ · ぬ</strong> → <strong>んで / んだ / んじゃう</strong>;{' '}
                    <strong>く</strong> → <strong>いて / いた / いちゃう</strong> (riêng <strong>行く</strong> → <strong>いって / いっちゃう</strong>);{' '}
                    <strong>ぐ</strong> → <strong>いで / いだ / いじゃう</strong>;{' '}
                    <strong>す</strong> → <strong>して / した / しちゃう</strong>.
                  </td>
                </tr>
                <tr>
                  <th>10 Động từ Bẫy Nhóm 1 (-iru / -eru)</th>
                  <td>
                    Trông giống Nhóm 2 nhưng bắt buộc chia theo <strong>Nhóm 1</strong>:{' '}
                    <strong>帰る</strong> (かえる), <strong>切る</strong> (きる), <strong>知る</strong> (しる),{' '}
                    <strong>入る</strong> (はいる), <strong>走る</strong> (はしる), <strong>要る</strong> (いる),{' '}
                    <strong>減る</strong> (へる), <strong>滑る</strong> (すべる), <strong>焦る</strong> (あせる),{' '}
                    <strong>限る</strong> (かぎる).
                  </td>
                </tr>
                <tr>
                  <th>Sai khiến & Bị động sai khiến (N4)</th>
                  <td>
                    <strong>Nhóm 1</strong>: cột <strong>a + せる</strong> (sai khiến) và cột <strong>a + される</strong> (bị động sai khiến rút gọn; riêng đuôi <strong>す</strong> như <strong>話す</strong> bắt buộc giữ nguyên <strong>話させられる</strong>, không dùng <em>*話さされる</em>).{' '}
                    <strong>Nhóm 2</strong>: bỏ る + <strong>させる / させられる</strong>.
                  </td>
                </tr>
                <tr>
                  <th>Mệnh lệnh & Cổ ngữ N3 / N2</th>
                  <td>
                    <strong>Mệnh lệnh</strong>: Nhóm 1 sang cột <strong>e</strong>; Nhóm 2 bỏ る + <strong>ろ</strong>; <strong>する → しろ (せよ)</strong>; <strong>来る → こい</strong>.{' '}
                    <strong>Cổ ngữ phủ định</strong>: cột a / bỏ る + <strong>ず / ざるを得ない</strong>; riêng <strong>する</strong> bắt buộc biến thành <strong>せず / せざるを得ない</strong> (tuyệt đối không dùng <em>*しず / *しざる</em>); <strong>来る → こず / こざるを得ない</strong>.
                  </td>
                </tr>
                <tr>
                  <th>Tính từ い & な (7 thể)</th>
                  <td>
                    <strong>Đuôi い</strong>: 〜です · 〜くない · 〜くて · 〜かった · 〜くなかった · <strong>〜く (phó từ)</strong> · 〜ければ (ngoại lệ <strong>いい / かっこいい</strong> đổi gốc sang <strong>よ- / かっこよ-</strong>).{' '}
                    <strong>Đuôi な</strong>: 〜です · 〜じゃない (ではない) · 〜で · 〜だった · 〜じゃなかった · <strong>〜に (phó từ)</strong> · 〜なら (であれば).
                  </td>
                </tr>
              </tbody>
            </table>
          )}
        </section>
      </div>
    </div>
  );
}
