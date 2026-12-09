import { useEffect, useState } from 'react';
import { loadMockExamBankByLevel } from '../../content/index';
import {
  assembleMockExamPaper,
  getMockExamModeSpec,
  gradeMockExam,
  MOCK_EXAM_MODE_SPECS,
  type MockExamEvaluation,
} from '../../domain/mock_exam';
import type {
  MockExamLevelId,
  MockExamMode,
  MockExamPaper,
  MockExamQuestion,
  MockExamRecord,
  MockExamSectionId,
  UserProgressState,
} from '../../domain/types';
import { speakDialogueTurns, stopJapaneseSpeech } from '../storage';
import { IconVolume } from './Icons';

interface MockExamViewProps {
  selectedLevel: MockExamLevelId;
  progress: UserProgressState;
  onSelectLevel: (level: MockExamLevelId) => void;
  onBackToRoadmap: () => void;
  onCompleteMockExam: (level: MockExamLevelId, record: MockExamRecord) => void;
}

const EXAM_LEVELS: readonly MockExamLevelId[] = ['n5', 'n4', 'n3', 'n2', 'n1'] as const;

const SECTION_BADGES: Record<MockExamSectionId, string> = {
  vocab: 'Phần 1 · Từ vựng & Chữ Hán (60đ)',
  grammar_reading: 'Phần 2 · Ngữ pháp & Đọc hiểu (60đ)',
  listening: 'Phần 3 · Nghe hiểu 聴解 (60đ)',
};

function formatClock(sec: number): string {
  const safe = Math.max(0, sec);
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function MockExamView({
  selectedLevel,
  progress,
  onSelectLevel,
  onBackToRoadmap,
  onCompleteMockExam,
}: MockExamViewProps) {
  const [bankPaper, setBankPaper] = useState<MockExamPaper | null>(null);
  const [examMode, setExamMode] = useState<MockExamMode>('set_a');
  const [activePaper, setActivePaper] = useState<MockExamPaper | null>(null);
  const [stage, setStage] = useState<'brief' | 'running' | 'result'>('brief');
  const [qIdx, setQIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, number | undefined>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState<number>(1500);
  const [evaluation, setEvaluation] = useState<MockExamEvaluation | null>(null);
  const [voiceMissing, setVoiceMissing] = useState<boolean>(false);
  const [audioPlaying, setAudioPlaying] = useState<boolean>(false);

  useEffect(() => {
    let cancelled = false;
    stopJapaneseSpeech();
    setAudioPlaying(false);
    setBankPaper(null);
    setActivePaper(null);
    setStage('brief');
    setQIdx(0);
    setAnswers({});
    setFlagged({});
    setEvaluation(null);

    loadMockExamBankByLevel(selectedLevel).then((loaded) => {
      if (!cancelled) {
        setBankPaper(loaded);
      }
    });

    return () => {
      cancelled = true;
      stopJapaneseSpeech();
    };
  }, [selectedLevel]);

  const modeSpec = getMockExamModeSpec(examMode);

  function finishExamNow() {
    if (!activePaper) return;
    stopJapaneseSpeech();
    setAudioPlaying(false);
    const nowIso = new Date().toISOString();
    const { evaluation: evalRes, record } = gradeMockExam(activePaper, answers, nowIso);
    setEvaluation(evalRes);
    setStage('result');
    onCompleteMockExam(activePaper.level, record);
  }

  useEffect(() => {
    if (stage !== 'running' || !activePaper) return;
    if (secondsLeft <= 0) {
      finishExamNow();
      return;
    }
    const id = window.setTimeout(() => {
      setSecondsLeft((s) => s - 1);
    }, 1000);
    return () => window.clearTimeout(id);
  }, [stage, secondsLeft, activePaper]);

  if (!bankPaper) {
    return (
      <section className="paper-sheet stack-sm" aria-live="polite">
        <span className="kicker">模擬試験問題バンク · ĐANG MỞ NGÂN HÀNG KHẢO THÍ</span>
        <h1 className="title-section">Đang dàn trang ngân hàng đề JLPT {selectedLevel.toUpperCase()}...</h1>
      </section>
    );
  }

  const bestSaved = progress.mockExams?.[selectedLevel];
  const paper = activePaper ?? bankPaper;
  const currentQ = paper.questions[qIdx];
  const answeredCount = paper.questions.filter((q) => answers[q.id] !== undefined).length;
  const totalQuestionsForMode = modeSpec.questionsPerSection * 3;

  function startExamWithMode(targetMode: MockExamMode) {
    if (!bankPaper) return;
    stopJapaneseSpeech();
    setAudioPlaying(false);
    setExamMode(targetMode);
    const assembled = assembleMockExamPaper(bankPaper, targetMode);
    setActivePaper(assembled);
    setAnswers({});
    setFlagged({});
    setQIdx(0);
    setEvaluation(null);
    setSecondsLeft(assembled.durationMinutes * 60);
    setStage('running');
  }

  function playListeningQuestion(q: MockExamQuestion) {
    const turns =
      q.audioTurns && q.audioTurns.length > 0
        ? q.audioTurns.map((t) => ({ text: t.text, role: t.role }))
        : q.audioScriptJp
          ? [{ text: q.audioScriptJp, role: q.audioRole ?? 'A' }]
          : [];
    if (turns.length === 0) return;

    const res = speakDialogueTurns(turns, 0.94, {
      onTurnStart: () => setAudioPlaying(true),
      onComplete: () => setAudioPlaying(false),
    });
    if (res === 'missing_voice') {
      setVoiceMissing(true);
    }
  }

  return (
    <div className="book-spread">
      <aside className="book-spine" aria-hidden="true">
        <span>文道・模擬試験会場</span>
        <span className="book-spine-accent">JLPT {selectedLevel.toUpperCase()}</span>
      </aside>

      <div className="stack-xl">
        <header className="stack-sm section-divider-bottom">
          <div className="row-between">
            <button type="button" className="link-action" onClick={onBackToRoadmap}>
              ← Về mục lục quyển {selectedLevel.toUpperCase()}
            </button>
            {stage === 'running' && (
              <span className={`mono-folio exam-timer ${secondsLeft <= 120 ? 'urgent' : ''}`}>
                残り {formatClock(secondsLeft)}
              </span>
            )}
          </div>

          <div className="volume-strip" role="tablist" aria-label="Chọn cấp độ đề thi thử JLPT">
            {EXAM_LEVELS.map((lvl) => {
              const saved = progress.mockExams?.[lvl];
              return (
                <button
                  key={lvl}
                  type="button"
                  role="tab"
                  aria-selected={lvl === selectedLevel}
                  className={`volume-tab ${lvl === selectedLevel ? 'active' : ''}`}
                  onClick={() => onSelectLevel(lvl)}
                >
                  <span>JLPT {lvl.toUpperCase()}</span>
                  {saved?.passed && <span className="sino-tag">合格</span>}
                </button>
              );
            })}
          </div>
        </header>

        {voiceMissing && (
          <div className="voice-notice">
            Trình duyệt hoặc hệ điều hành hiện chưa cài gói giọng tiếng Nhật (ja-JP). Hãy cài gói ngôn ngữ Japanese để nghe câu hỏi phần 聴解.
          </div>
        )}

        {stage === 'brief' && (
          <section className="okuzuke-frame stack-lg">
            <div className="row-between hairline-bottom">
              <div>
                <span className="kicker">模擬試験問題バンク · QUY CHẾ NGÂN HÀNG ĐỀ JLPT CHUẨN JEES</span>
                <h1 className="title-section mt-xs">{bankPaper.title}</h1>
              </div>
              <span className="brand-seal">試場</span>
            </div>

            <div className="ruled-callout stack-sm">
              <div className="field">
                <label htmlFor="mock-exam-mode-select">
                  Chọn hình thức đề khảo thí (出題形式 · Kho {bankPaper.questions.length} câu cấp độ {selectedLevel.toUpperCase()})
                </label>
                <select
                  id="mock-exam-mode-select"
                  className="select"
                  value={examMode}
                  onChange={(e) => setExamMode(e.target.value as MockExamMode)}
                >
                  {MOCK_EXAM_MODE_SPECS.map((spec) => (
                    <option key={spec.id} value={spec.id}>
                      {spec.labelVi}
                    </option>
                  ))}
                </select>
              </div>
              <p className="text-muted text-xs">{modeSpec.descriptionVi}</p>
            </div>

            <table className="okuzuke-table">
              <tbody>
                <tr>
                  <th>Quy mô & Thời lượng</th>
                  <td>
                    <strong>{totalQuestionsForMode} câu khảo thí</strong> trong <strong>{modeSpec.durationMinutes} phút</strong> (Đồng hồ tự động thu bài khi hết giờ, phương án tự động trộn vị trí ở mỗi lượt).
                  </td>
                </tr>
                <tr>
                  <th>Cơ cấu 3 phần thi</th>
                  <td>
                    Phần 1: Từ vựng & Chữ Hán ({modeSpec.questionsPerSection} câu · 60 điểm) · Phần 2: Ngữ pháp ★ & Đọc hiểu ({modeSpec.questionsPerSection} câu · 60 điểm) · Phần 3: Nghe hiểu 聴解 ({modeSpec.questionsPerSection} câu · 60 điểm). Tổng tối đa: <strong>180 điểm</strong>.
                  </td>
                </tr>
                <tr>
                  <th>Điều kiện Đỗ (合格)</th>
                  <td>
                    Tổng điểm đạt từ <strong>{bankPaper.passTotalScore} / 180 điểm</strong> trở lên, đồng thời <strong>không có phần thi nào bị điểm liệt dưới {bankPaper.sectionCutoffScore} / 60 điểm</strong>.
                  </td>
                </tr>
                <tr>
                  <th>Kỷ lục trên máy này</th>
                  <td>
                    {bestSaved ? (
                      <span>
                        <strong>{bestSaved.totalScore} / 180 điểm</strong> (Từ vựng {bestSaved.vocabScore} · Đọc ngữ pháp {bestSaved.grammarReadingScore} · Nghe {bestSaved.listeningScore}) ·{' '}
                        <strong className={bestSaved.passed ? 'text-success' : 'text-danger'}>
                          {bestSaved.passed ? '合格 (ĐẠT)' : '不合格 (CHƯA ĐẠT)'}
                        </strong>
                      </span>
                    ) : (
                      <span className="text-muted">Chưa có lượt thi nào ở cấp độ {selectedLevel.toUpperCase()}.</span>
                    )}
                  </td>
                </tr>
              </tbody>
            </table>

            <div className="row-between pt-xs">
              <span className="text-muted text-xs">
                Đạt chuẩn kỳ thi thử ở chế độ này nhận thưởng +{modeSpec.bonusXp} XP vào Nhành Mực Tích Lũy.
              </span>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => startExamWithMode(examMode)}
              >
                Bắt đầu bấm giờ làm bài →
              </button>
            </div>
          </section>
        )}

        {stage === 'running' && activePaper && currentQ && (
          <section className="stack-lg">
            <div className="exam-palette" role="navigation" aria-label="Bảng chuyển nhanh câu hỏi">
              {activePaper.questions.map((q, idx) => {
                const isDone = answers[q.id] !== undefined;
                const isFlag = Boolean(flagged[q.id]);
                const isCurrent = idx === qIdx;
                return (
                  <button
                    key={q.id}
                    type="button"
                    className={`exam-slot-btn ${isCurrent ? 'current' : ''} ${isDone ? 'answered' : ''} ${isFlag ? 'flagged' : ''}`}
                    onClick={() => {
                      stopJapaneseSpeech();
                      setAudioPlaying(false);
                      setQIdx(idx);
                    }}
                  >
                    <span>{String(idx + 1).padStart(2, '0')}</span>
                    {isFlag && <span className="exam-flag-dot" aria-hidden="true">!</span>}
                  </button>
                );
              })}
            </div>

            <article className="paper-sheet stack-lg">
              <div className="row-between hairline-bottom">
                <div className="row-wrap">
                  <span className="rubric-tag">{SECTION_BADGES[currentQ.section]}</span>
                  {currentQ.subType && <span className="sino-tag">{currentQ.subType}</span>}
                </div>
                <div className="row-wrap">
                  <button
                    type="button"
                    className={`btn btn-sm ${flagged[currentQ.id] ? 'btn-soft' : ''}`}
                    onClick={() =>
                      setFlagged((prev) => ({ ...prev, [currentQ.id]: !prev[currentQ.id] }))
                    }
                  >
                    {flagged[currentQ.id] ? 'Đã đánh dấu xem lại' : 'Đánh dấu xem lại'}
                  </button>
                  <span className="mono-folio kicker">
                    CÂU {String(qIdx + 1).padStart(2, '0')} / {String(activePaper.questions.length).padStart(2, '0')}
                  </span>
                </div>
              </div>

              {currentQ.contextPassageJp && (
                <div className="ruled-callout jp-serif reading-paragraph">
                  {currentQ.contextPassageJp}
                </div>
              )}

              {(currentQ.audioScriptJp || (currentQ.audioTurns && currentQ.audioTurns.length > 0)) && (
                <div className="ruled-callout row-between">
                  <div className="stack-sm">
                    <span className="kicker">
                      音声問題 · BĂNG NGHE HIỂU ({currentQ.audioTurns && currentQ.audioTurns.length > 1 ? `${currentQ.audioTurns.length} lượt thoại đối đáp` : 'Kịch bản ẩn trong lúc thi'})
                    </span>
                    <div className="text-sm text-muted">
                      Bấm nút phát băng để nghe tình huống tiếng Nhật trước khi chọn đáp án.
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => playListeningQuestion(currentQ)}
                  >
                    <IconVolume size={14} /> {audioPlaying ? 'Đang phát băng...' : 'Phát băng câu này'}
                  </button>
                </div>
              )}

              <h2 className="title-section jp-sans">{currentQ.prompt}</h2>

              <div className="stack-sm">
                {currentQ.options.map((opt, optIdx) => {
                  const chosen = answers[currentQ.id] === optIdx;
                  return (
                    <button
                      key={`${currentQ.id}-${optIdx}`}
                      type="button"
                      className={`quiz-option jp-sans ${chosen ? 'selected-exam' : ''}`}
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [currentQ.id]: optIdx }))
                      }
                    >
                      <span className="mono-folio mr-xs">{optIdx + 1}.</span> {opt}
                    </button>
                  );
                })}
              </div>

              <footer className="row-between hairline-top">
                <div className="row-wrap">
                  <button
                    type="button"
                    className="btn btn-sm"
                    disabled={qIdx <= 0}
                    onClick={() => {
                      stopJapaneseSpeech();
                      setAudioPlaying(false);
                      setQIdx((i) => Math.max(0, i - 1));
                    }}
                  >
                    ← Câu trước
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm"
                    disabled={qIdx >= activePaper.questions.length - 1}
                    onClick={() => {
                      stopJapaneseSpeech();
                      setAudioPlaying(false);
                      setQIdx((i) => Math.min(activePaper.questions.length - 1, i + 1));
                    }}
                  >
                    Câu tiếp →
                  </button>
                </div>

                <div className="row-wrap">
                  <span className="mono-folio text-xs text-muted">
                    Đã chọn {answeredCount}/{activePaper.questions.length} câu
                  </span>
                  <button type="button" className="btn btn-primary" onClick={finishExamNow}>
                    Nộp bài & Chấm điểm
                  </button>
                </div>
              </footer>
            </article>
          </section>
        )}

        {stage === 'result' && activePaper && evaluation && (
          <section className="stack-xl">
            <article className="okuzuke-frame stack-lg" aria-label="Phiếu báo kết quả thi thử JLPT">
              <div className="row-between hairline-bottom">
                <div>
                  <span className="kicker">日本語能力試験・模擬試験合否結果通知書</span>
                  <h1 className="title-section mt-xs">
                    Phiếu Báo Kết Quả Khảo Thí JLPT {activePaper.level.toUpperCase()}
                  </h1>
                  <p className="text-muted text-xs mt-xs">{modeSpec.labelVi}</p>
                </div>
                <span className={`exam-verdict-seal ${evaluation.passed ? 'pass' : 'fail'}`}>
                  {evaluation.passed ? '合格' : '不合格'}
                </span>
              </div>

              <div className="exam-score-grid">
                <div className="exam-score-cell">
                  <span className="kicker">TỔNG ĐIỂM ĐẠT ĐƯỢC</span>
                  <div className="title-display mono-folio">
                    {evaluation.totalScore} <span className="text-muted text-sm">/ 180</span>
                  </div>
                  <span className="text-xs text-muted">Điểm chuẩn đỗ: {evaluation.passTotalScore}/180</span>
                </div>

                {(['vocab', 'grammar_reading', 'listening'] as const).map((secKey) => {
                  const sec = evaluation.sections[secKey];
                  return (
                    <div key={secKey} className="exam-score-cell">
                      <span className="kicker">{sec.labelJp}</span>
                      <div className="title-section mono-folio">
                        {sec.scaledScore} <span className="text-muted text-xs">/ 60</span>
                      </div>
                      <span className={`text-xs ${sec.belowCutoff ? 'text-danger font-semibold' : 'text-muted'}`}>
                        {sec.belowCutoff
                          ? `Dưới điểm liệt (${evaluation.sectionCutoffScore}/60)`
                          : `${sec.labelVi} (${sec.correctCount}/${sec.totalQuestions} câu)`}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="ruled-callout stack-sm">
                <div className="font-semibold">
                  {evaluation.passed
                    ? `Chúc mừng! Bạn đã vượt qua cả ngưỡng tổng điểm (${evaluation.passTotalScore}đ) lẫn điểm sàn từng kỹ năng.`
                    : evaluation.failedByCutoff
                      ? `Chưa đạt do dính điểm liệt thành phần: Dù tổng điểm đủ ${evaluation.totalScore}/180, có kỹ năng chưa đạt tối thiểu ${evaluation.sectionCutoffScore}/60 điểm.`
                      : `Chưa đạt ngưỡng tổng điểm ${evaluation.passTotalScore}/180.`}
                </div>
                <div className="text-muted text-sm">
                  Chẩn đoán trọng tâm cần bồi đắp thêm: <strong>{evaluation.weakestSectionLabelVi}</strong>.
                </div>
              </div>

              <div className="row-wrap">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => startExamWithMode('random_18')}
                >
                  Rút đề ngẫu nhiên 18 câu mới
                </button>
                <button
                  type="button"
                  className="btn"
                  onClick={() => startExamWithMode(examMode)}
                >
                  Thi lại chế độ vừa chọn
                </button>
                <button
                  type="button"
                  className="btn"
                  onClick={() => {
                    stopJapaneseSpeech();
                    setStage('brief');
                  }}
                >
                  Đổi bộ đề (A / B / Tổng lực 36 câu)
                </button>
                <button type="button" className="btn" onClick={onBackToRoadmap}>
                  Về lộ trình ôn luyện
                </button>
              </div>
            </article>

            <section className="stack-md">
              <h2 className="title-section">Đối chiếu đáp án & Giải thích chi tiết ({activePaper.questions.length} câu)</h2>
              <div className="stack-md">
                {activePaper.questions.map((q, idx) => {
                  const userChoice = answers[q.id];
                  const isCorrect = userChoice === q.correctIndex;
                  return (
                    <article key={q.id} className="paper-sheet stack-sm">
                      <div className="row-between hairline-bottom">
                        <div className="row-wrap">
                          <span className="kicker">
                            CÂU {String(idx + 1).padStart(2, '0')} · {SECTION_BADGES[q.section]}
                          </span>
                          {q.subType && <span className="sino-tag">{q.subType}</span>}
                        </div>
                        <strong className={isCorrect ? 'text-success text-sm' : 'text-danger text-sm'}>
                          {isCorrect ? 'Đúng' : userChoice === undefined ? 'Bỏ trống' : 'Sai'}
                        </strong>
                      </div>
                      {q.contextPassageJp && (
                        <div className="text-sm jp-serif text-muted">{q.contextPassageJp}</div>
                      )}
                      <div className="font-semibold jp-sans">{q.prompt}</div>
                      {q.audioTurns && q.audioTurns.length > 0 ? (
                        <div className="text-sm jp-serif text-muted stack-xs">
                          {q.audioTurns.map((turn, tIdx) => (
                            <div key={`${q.id}-turn-${tIdx}`}>
                              台本 {turn.speaker ? `(${turn.speaker})` : `[${turn.role}]`}: {turn.text}
                            </div>
                          ))}
                        </div>
                      ) : (
                        q.audioScriptJp && (
                          <div className="text-sm jp-serif text-muted">
                            Kịch bản băng nghe (台本): {q.audioScriptJp}
                          </div>
                        )
                      )}
                      <div className="text-sm">
                        Đáp án chuẩn: <strong className="text-success">{q.options[q.correctIndex]}</strong>
                        {!isCorrect && userChoice !== undefined && (
                          <span className="text-danger"> (Bạn chọn: {q.options[userChoice]})</span>
                        )}
                      </div>
                      <div className="text-muted text-sm">Giải thích: {q.explanation}</div>
                    </article>
                  );
                })}
              </div>
            </section>
          </section>
        )}
      </div>
    </div>
  );
}
