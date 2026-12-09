import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { loadConjugationBankModule } from '../../content/index';
import {
  checkConjugationAnswer,
  conjugateWord,
  getApplicableForms,
  isAdjectiveKind,
  KIND_LABELS,
  type ConjugatableWord,
  type ConjugationFormMeta,
  type ConjugationPosFilter,
  type ConjugationResult,
  type ConjugationTierFilter,
} from '../../domain/conjugation';
import { romajiToHiragana } from '../../domain/romaji';
import { speakJapanese } from '../storage';
import { IconVolume } from './Icons';

interface ConjugationViewProps {
  onBackHome: () => void;
}

interface ConjugationPrompt {
  key: string;
  word: ConjugatableWord;
  formMeta: ConjugationFormMeta;
  expected: ConjugationResult;
}

export function ConjugationView({ onBackHome }: ConjugationViewProps) {
  const [words, setWords] = useState<readonly ConjugatableWord[] | null>(null);
  const [tierFilter, setTierFilter] = useState<ConjugationTierFilter>('n5');
  const [posFilter, setPosFilter] = useState<ConjugationPosFilter>('all');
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
      const isAdj = isAdjectiveKind(word.kind);
      if (posFilter === 'verbs' && isAdj) continue;
      if (posFilter === 'adjectives' && !isAdj) continue;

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
    // Fisher-Yates shuffle when filter changes
    for (let i = pairs.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = pairs[i];
      pairs[i] = pairs[j];
      pairs[j] = tmp;
    }
    return pairs;
  }, [words, tierFilter, posFilter]);

  useEffect(() => {
    setPromptIdx(0);
    setAnswerInput('');
    setNudgeText(null);
    setResultState(null);
  }, [promptPool]);

  const currentPrompt =
    promptPool.length > 0 ? promptPool[promptIdx % promptPool.length] : null;

  const liveHiraganaPreview = useMemo(() => {
    const trimmed = answerInput.trim();
    if (!trimmed) return '';
    return romajiToHiragana(trimmed, { finalizeTrailingN: false });
  }, [answerInput]);

  function playAudio(text: string) {
    if (speakJapanese(text) === 'missing_voice') {
      setVoiceMissing(true);
    }
  }

  function advanceNextPrompt() {
    setPromptIdx((idx) => idx + 1);
    setAnswerInput('');
    setNudgeText(null);
    setResultState(null);
    window.setTimeout(() => {
      inputRef.current?.focus();
    }, 20);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!currentPrompt) return;

    if (resultState) {
      advanceNextPrompt();
      return;
    }

    const check = checkConjugationAnswer(answerInput, currentPrompt.expected);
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
  }

  const accuracyPercent =
    attemptTotal > 0 ? Math.round((correctTotal / attemptTotal) * 100) : 0;

  return (
    <div className="book-spread">
      <aside className="book-spine" aria-hidden="true">
        <span>文道・活用道場</span>
        <span className="book-spine-accent">動詞・形容詞</span>
      </aside>

      <div className="stack-lg">
        <header className="stack-sm section-divider-bottom">
          <div className="row-between">
            <span className="kicker">活用道場 · VÕ ĐƯỜNG LUYỆN CHIA THỂ ĐỘNG TỪ & TÍNH TỪ</span>
            <button type="button" className="link-action" onClick={onBackHome}>
              ← Về Trang chủ
            </button>
          </div>
          <h1 className="title-section">
            Phản xạ biến đổi đuôi từ chuẩn ngữ pháp N5 & N4
          </h1>
          <p className="text-muted prose-measure text-sm">
            Gõ trực tiếp Romaji hoặc Hiragana để chia động từ Nhóm 1 (五段, kèm ngoại lệ 行く và bẫy 帰る), Nhóm 2 (一段), Nhóm 3 (する · 来る) cùng tính từ đuôi い / な. Hệ thống tự nhắc nhẹ nếu bạn gõ dạng lược ら khẩu ngữ.
          </p>
        </header>

        {voiceMissing && (
          <div className="voice-notice" role="status">
            Trình duyệt hiện tại chưa cài gói giọng đọc tiếng Nhật (ja-JP). Bạn vẫn luyện gõ chia thể bình thường.
          </div>
        )}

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
                <option value="n5">Nền tảng N5 (ます · ない · て · た)</option>
                <option value="n4">Mở rộng N4 (Khả năng · Ý chí · Điều kiện ば · Bị động)</option>
                <option value="all">Tổng hợp toàn bộ 8 thể N5 + N4</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="conj-pos-select">Nhóm từ luyện tập</label>
              <select
                id="conj-pos-select"
                className="select"
                value={posFilter}
                onChange={(e) => setPosFilter(e.target.value as ConjugationPosFilter)}
              >
                <option value="all">Động từ & Tính từ ({promptPool.length} câu hỏi)</option>
                <option value="verbs">Chỉ luyện Động từ (Nhóm 1 · 2 · 3)</option>
                <option value="adjectives">Chỉ luyện Tính từ (Đuôi い · Đuôi な)</option>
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
              <span className="kicker">KHO ĐỀ ĐANG MỞ</span>
              <span className="mono-folio title-item">{promptPool.length} tổ hợp từ & thể</span>
            </div>
          </div>
        </section>

        {!words || !currentPrompt ? (
          <section className="paper-sheet stack-sm" aria-live="polite">
            <span className="kicker">ĐANG MỞ SỔ ĐỘNG TỪ</span>
            <p className="text-muted text-sm">Đang tải danh mục từ vựng và bảng quy tắc chia thể...</p>
          </section>
        ) : (
          <section className="okuzuke-frame stack-lg" aria-live="polite">
            <div className="row-between hairline-bottom">
              <div className="row-wrap">
                <span className="rubric-tag">{KIND_LABELS[currentPrompt.word.kind]}</span>
                {currentPrompt.word.sinoViet && (
                  <span className="sino-tag">[{currentPrompt.word.sinoViet}]</span>
                )}
              </div>
              <span className="mono-folio text-muted text-xs">
                Thẻ #{(promptIdx % promptPool.length) + 1} / {promptPool.length}
              </span>
            </div>

            <div className="stack-sm">
              <div className="row-wrap">
                <div className="tango-headword jp-serif">{currentPrompt.word.kanji}</div>
                <button
                  type="button"
                  className="btn btn-sm"
                  aria-label={`Nghe phát âm từ gốc ${currentPrompt.word.kanji}`}
                  onClick={() => playAudio(currentPrompt.word.kanji)}
                >
                  <IconVolume size={14} /> <span>{currentPrompt.word.reading}</span>
                </button>
              </div>
              <div className="text-muted">
                Nghĩa gốc: <strong className="font-semibold">{currentPrompt.word.meaningVi}</strong>
              </div>
            </div>

            <div className="ruled-callout stack-sm">
              <span className="kicker">YÊU CẦU BIẾN ĐỔI SANG ({currentPrompt.formMeta.tier.toUpperCase()})</span>
              <div className="title-item">
                {currentPrompt.formMeta.labelJp} · {currentPrompt.formMeta.labelVi}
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
                  {resultState ? 'Câu tiếp theo →' : 'Đối chiếu đáp án'}
                </button>
                {!resultState && (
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
                  Chuyển âm Hiragana trực tiếp: <span className="jp-sans font-semibold">{liveHiraganaPreview}</span>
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
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => playAudio(currentPrompt.expected.kanjiForm)}
                  >
                    <IconVolume size={14} /> <span>Nghe dạng đã chia</span>
                  </button>
                </div>
                {currentPrompt.expected.altHiraganaForms.length > 0 && (
                  <div className="text-muted text-xs">
                    Cách chia tương đương được chấp nhận: {currentPrompt.expected.altHiraganaForms.join(' / ')}
                  </div>
                )}
                <div className="text-sm">{currentPrompt.expected.ruleVi}</div>
              </div>
            )}
          </section>
        )}

        <section className="paper-sheet stack-md">
          <div className="row-between">
            <div>
              <span className="kicker">早見表 · BẢNG TRA NHANH QUY TẮC CỐT LÕI</span>
              <h2 className="title-item mt-xs">Tóm lược biến âm Động từ & Tính từ khi làm bài thi</h2>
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
                  <th>Nhóm 1 (五段 · thể て/た)</th>
                  <td>
                    <strong>う · つ · る</strong> đổi sang <strong>って / った</strong>;{' '}
                    <strong>む · ぶ · ぬ</strong> đổi sang <strong>んで / んだ</strong>;{' '}
                    <strong>く</strong> đổi sang <strong>いて / いた</strong> (riêng <strong>行く</strong> thành <strong>いって / いった</strong>);{' '}
                    <strong>ぐ</strong> đổi sang <strong>いで / いだ</strong>;{' '}
                    <strong>す</strong> đổi sang <strong>して / した</strong>.
                  </td>
                </tr>
                <tr>
                  <th>Nhóm 1 (ない / 可能 / 意向)</th>
                  <td>
                    Phủ định chuyển sang cột <strong>a + ない</strong> (riêng đuôi <strong>う</strong> đổi thành <strong>わ + ない</strong>). Khả năng chuyển sang cột <strong>e + る</strong>. Ý chí chuyển sang cột <strong>o + う</strong>.
                  </td>
                </tr>
                <tr>
                  <th>Nhóm 2 (一段)</th>
                  <td>
                    Bỏ <strong>る</strong> cuối rồi ghép trực tiếp: <strong>ます / ない / て / た / られる (khả năng & bị động) / よう / れば</strong>. Lưu ý giữ đủ chữ <strong>ら</strong> trong văn viết chuẩn JLPT.
                  </td>
                </tr>
                <tr>
                  <th>Nhóm 3 (する · 来る)</th>
                  <td>
                    <strong>する</strong>: します · しない · して · した · <strong>できる</strong> · しよう · すれば · される.{' '}
                    <strong>来る (くる)</strong>: <strong>きます</strong> · <strong>こない</strong> · きて · きた · <strong>こられる</strong> · こよう · <strong>くれば</strong>.
                  </td>
                </tr>
                <tr>
                  <th>Tính từ い & な</th>
                  <td>
                    Đuôi <strong>い</strong> bỏ い thêm <strong>くない / くて / かった / ければ</strong> (riêng <strong>いい</strong> đổi gốc sang <strong>よくない / よかった / よければ</strong>). Đuôi <strong>な</strong> thêm <strong>です / じゃない (ではない) / で / だった / なら</strong>.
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
