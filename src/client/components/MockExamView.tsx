import { useEffect, useRef, useState } from 'react';
import {
  FIXED_MOCK_EXAM_MODES,
  getMockExamModeSpec,
  MOCK_EXAM_MODE_SPECS,
  MOCK_EXAM_PAPER_TOPICS,
  type MockExamEvaluation,
} from '../../domain/mock_exam';
import type {
  ClientMockExamPaper,
  ClientMockExamQuestion,
  CustomSrsCard,
  ExamReviewKeyEntry,
  MockExamBankMeta,
  MockExamLevelId,
  MockExamMode,
  MockExamRecord,
  MockExamSectionId,
  UserProgressState,
} from '../../domain/types';
import {
  apiFetchExamMeta,
  apiGradeExamAttempt,
  apiStartExamAttempt,
  speakDialogueTurns,
  stopJapaneseSpeech,
} from '../storage';
import { IconVolume } from './Icons';

interface MockExamViewProps {
  selectedLevel: MockExamLevelId;
  progress: UserProgressState;
  onSelectLevel: (level: MockExamLevelId) => void;
  onBackToRoadmap: () => void;
  onCompleteMockExam: (
    level: MockExamLevelId,
    record: MockExamRecord,
    mode?: MockExamMode,
    serverProgress?: UserProgressState
  ) => void;
  onAddCustomCards?: (cards: CustomSrsCard[]) => void;
  onRunningStateChange?: (running: boolean) => void;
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
  onAddCustomCards,
  onRunningStateChange,
}: MockExamViewProps) {
  const [bankMeta, setBankMeta] = useState<MockExamBankMeta | null>(null);
  const [bankError, setBankError] = useState<string | null>(null);
  const [metaRetryNonce, setMetaRetryNonce] = useState<number>(0);
  const [examMode, setExamMode] = useState<MockExamMode>('set_a');
  const [activeAttemptId, setActiveAttemptId] = useState<string | null>(null);
  const [activePaper, setActivePaper] = useState<ClientMockExamPaper | null>(null);
  const [reviewKey, setReviewKey] = useState<Record<string, ExamReviewKeyEntry> | null>(null);
  const [stage, setStage] = useState<'brief' | 'running' | 'result'>('brief');
  const [qIdx, setQIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, number | undefined>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState<number>(1500);
  const [evaluation, setEvaluation] = useState<MockExamEvaluation | null>(null);
  const [examBusy, setExamBusy] = useState<boolean>(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const gradingInFlightRef = useRef<boolean>(false);
  const [voiceMissing, setVoiceMissing] = useState<boolean>(false);
  const [audioPlaying, setAudioPlaying] = useState<boolean>(false);
  const [listenRate, setListenRate] = useState<0.8 | 1.0>(1.0);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState<boolean>(false);
  const [confirmExitOpen, setConfirmExitOpen] = useState<boolean>(false);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong' | 'flagged'>('all');
  const [audioFallbackOpen, setAudioFallbackOpen] = useState<boolean>(false);
  const [rulesOpen, setRulesOpen] = useState<boolean>(false);
  const [isOffline, setIsOffline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );

  useEffect(() => {
    const syncOnline = () => setIsOffline(!navigator.onLine);
    window.addEventListener('online', syncOnline);
    window.addEventListener('offline', syncOnline);
    return () => {
      window.removeEventListener('online', syncOnline);
      window.removeEventListener('offline', syncOnline);
    };
  }, []);

  useEffect(() => {
    onRunningStateChange?.(stage === 'running');
    return () => {
      onRunningStateChange?.(false);
    };
  }, [stage, onRunningStateChange]);

  useEffect(() => {
    let cancelled = false;
    stopJapaneseSpeech();
    gradingInFlightRef.current = false;
    setAudioPlaying(false);
    setBankMeta(null);
    setBankError(null);
    setActiveAttemptId(null);
    setActivePaper(null);
    setReviewKey(null);
    setStage('brief');
    setQIdx(0);
    setAnswers({});
    setFlagged({});
    setEvaluation(null);
    setExamBusy(false);
    setActionError(null);
    setConfirmSubmitOpen(false);
    setConfirmExitOpen(false);
    setReviewFilter('all');
    setAudioFallbackOpen(false);

    apiFetchExamMeta(selectedLevel)
      .then((loaded) => {
        if (!cancelled) {
          setBankMeta(loaded);
          setBankError(null);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setBankError(
            err instanceof Error
              ? err.message
              : 'Không thể kết nối kho đề thi thử trên máy chủ.'
          );
        }
      });

    return () => {
      cancelled = true;
      stopJapaneseSpeech();
    };
  }, [selectedLevel, metaRetryNonce]);

  const modeSpec = getMockExamModeSpec(examMode);

  async function finishExamNow() {
    if (!activePaper || !activeAttemptId || gradingInFlightRef.current) return;
    gradingInFlightRef.current = true;
    setExamBusy(true);
    setActionError(null);
    stopJapaneseSpeech();
    setAudioPlaying(false);
    setConfirmSubmitOpen(false);
    setConfirmExitOpen(false);

    try {
      const {
        evaluation: evalRes,
        record,
        reviewKey: keyMap,
        progress: serverProgress,
      } = await apiGradeExamAttempt(activeAttemptId, answers);
      setReviewFilter('all');
      setAudioFallbackOpen(false);
      setEvaluation(evalRes);
      setReviewKey(keyMap);
      setStage('result');
      onCompleteMockExam(activePaper.level, record, examMode, serverProgress);
    } catch (err) {
      setActionError(
        err instanceof Error
          ? err.message
          : 'Không thể chấm bài trên máy chủ. Đáp án của bạn vẫn được giữ nguyên, hãy bấm thử lại.'
      );
    } finally {
      gradingInFlightRef.current = false;
      setExamBusy(false);
    }
  }

  function handleOpenSubmitReview() {
    if (!activePaper) return;
    setConfirmExitOpen(false);
    setConfirmSubmitOpen(true);
  }

  useEffect(() => {
    if (stage !== 'running' || !activePaper) return;
    if (secondsLeft <= 0) {
      if (!actionError && !gradingInFlightRef.current) {
        void finishExamNow();
      }
      return;
    }
    const id = window.setTimeout(() => {
      setSecondsLeft((s) => s - 1);
    }, 1000);
    return () => window.clearTimeout(id);
  }, [stage, secondsLeft, activePaper, actionError]);

  if (bankError) {
    return (
      <section className="paper-sheet stack-md" aria-live="polite">
        <span className="kicker">模擬試験問題バンク · KHO ĐỀ THI ĐƯỢC BẢO VỆ TRÊN MÁY CHỦ</span>
        <h1 className="title-section">Không thể mở ngân hàng đề JLPT {selectedLevel.toUpperCase()}</h1>
        <p className="text-sm text-danger">{bankError}</p>
        <div className="row-wrap">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setMetaRetryNonce((n) => n + 1)}
          >
            Thử kết nối lại
          </button>
          <button type="button" className="btn" onClick={onBackToRoadmap}>
            Về lộ trình ôn luyện
          </button>
        </div>
      </section>
    );
  }

  if (!bankMeta) {
    return (
      <section className="paper-sheet stack-sm" aria-live="polite">
        <span className="kicker">模擬試験問題バンク · ĐANG MỞ NGÂN HÀNG KHẢO THÍ</span>
        <h1 className="title-section">Đang kết nối kho đề JLPT {selectedLevel.toUpperCase()}...</h1>
      </section>
    );
  }

  const bestSaved = progress.mockExams?.[selectedLevel];
  const runningQuestions = activePaper?.questions ?? [];
  const currentQ = runningQuestions[qIdx];
  const answeredCount = runningQuestions.filter((q) => answers[q.id] !== undefined).length;
  const flaggedCountInRun = runningQuestions.filter((q) => Boolean(flagged[q.id])).length;
  const firstUnansweredIdx = runningQuestions.findIndex((q) => answers[q.id] === undefined);
  const firstFlaggedIdx = runningQuestions.findIndex((q) => Boolean(flagged[q.id]));
  const isLastQuestion = qIdx >= runningQuestions.length - 1;
  const totalQuestionsForMode = modeSpec.questionsPerSection * 3;

  async function startExamWithMode(targetMode: MockExamMode) {
    if (examBusy) return;
    stopJapaneseSpeech();
    setAudioPlaying(false);
    setExamBusy(true);
    setActionError(null);

    try {
      const { attemptId, paper: assembled } = await apiStartExamAttempt(selectedLevel, targetMode);
      setExamMode(targetMode);
      setActiveAttemptId(attemptId);
      setActivePaper(assembled);
      setReviewKey(null);
      setAnswers({});
      setFlagged({});
      setQIdx(0);
      setEvaluation(null);
      setConfirmSubmitOpen(false);
      setConfirmExitOpen(false);
      setReviewFilter('all');
      setAudioFallbackOpen(false);
      setSecondsLeft(assembled.durationMinutes * 60);
      setStage('running');
    } catch (err) {
      setActionError(
        err instanceof Error
          ? err.message
          : 'Không thể khởi tạo đề thi thử trên máy chủ lúc này.'
      );
    } finally {
      setExamBusy(false);
    }
  }

  function playListeningQuestion(q: ClientMockExamQuestion, rateOverride?: 0.8 | 1.0) {
    const rawTurns =
      q.audioTurns && q.audioTurns.length > 0
        ? q.audioTurns.map((t) => ({ text: t.text, role: t.role }))
        : q.audioScriptJp
          ? [{ text: q.audioScriptJp, role: q.audioRole ?? 'A' }]
          : [];
    if (rawTurns.length === 0) return;

    const turns = rawTurns.map((t, idx) => ({
      ...t,
      audioUrl: `/audio/exams/${q.id}-${idx}.mp3`,
    }));

    const res = speakDialogueTurns(
      turns,
      rateOverride ?? listenRate,
      {
        onTurnStart: () => setAudioPlaying(true),
        onComplete: () => setAudioPlaying(false),
        onVoiceMissing: () => setVoiceMissing(true),
      },
      { playChime: true }
    );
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
        <header className={stage === 'running' ? 'stack-sm section-divider-bottom' : 'stack-sm'}>
          {stage === 'running' ? (
            <>
              <div className="exam-cbt-bar">
                <div className="row-wrap">
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => {
                      setConfirmSubmitOpen(false);
                      setConfirmExitOpen((v) => !v);
                    }}
                  >
                    ← Tạm dừng / Thoát
                  </button>
                  <span className="exam-cbt-title">
                    模擬試験 · JLPT {selectedLevel.toUpperCase()} · {modeSpec.shortLabelVi}
                  </span>
                </div>
                <div className="row-wrap">
                  <span
                    role="timer"
                    aria-label="Thời gian làm bài còn lại"
                    aria-live={secondsLeft === 120 ? 'polite' : 'off'}
                    className={`mono-folio exam-timer ${secondsLeft <= 120 ? 'urgent' : ''}`}
                  >
                    残り {formatClock(secondsLeft)}
                  </span>
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={handleOpenSubmitReview}
                  >
                    Nộp bài sớm
                  </button>
                </div>
              </div>

              {confirmExitOpen && (
                <div className="nudge-notice row-between">
                    <span className="text-sm">
                    Bạn đang làm dở đề <strong>JLPT {selectedLevel.toUpperCase()}</strong> (đã chọn{' '}
                    <strong>
                      {answeredCount}/{runningQuestions.length} câu
                    </strong>
                    ). Thoát lúc này sẽ hủy lượt thi đang tính giờ.
                  </span>
                  <div className="row-wrap">
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => setConfirmExitOpen(false)}
                    >
                      Ở lại làm tiếp
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => {
                        stopJapaneseSpeech();
                        setAudioPlaying(false);
                        setConfirmExitOpen(false);
                        setConfirmSubmitOpen(false);
                        setStage('brief');
                      }}
                    >
                      Đổi hình thức đề
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => {
                        stopJapaneseSpeech();
                        setAudioPlaying(false);
                        setConfirmExitOpen(false);
                        setConfirmSubmitOpen(false);
                        onBackToRoadmap();
                      }}
                    >
                      Thoát về lộ trình
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              <div className="row-between">
                <button type="button" className="link-action" onClick={onBackToRoadmap}>
                  ← Về mục lục quyển {selectedLevel.toUpperCase()}
                </button>
              </div>

              <div className="volume-strip" role="tablist" aria-label="Chọn cấp độ đề thi thử JLPT">
                {EXAM_LEVELS.map((lvl) => {
                  const saved = progress.mockExams?.[lvl];
                  const passedPapersInLvl = FIXED_MOCK_EXAM_MODES.filter(
                    (m) => progress.mockExamPapers?.[`${lvl}:${m}`]?.passed
                  ).length;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      role="tab"
                      aria-selected={lvl === selectedLevel}
                      className={`volume-tab ${lvl === selectedLevel ? 'active' : ''}`}
                      onClick={() => {
                        if (lvl === selectedLevel) return;
                        onSelectLevel(lvl);
                      }}
                    >
                      <span>JLPT {lvl.toUpperCase()}</span>
                      {passedPapersInLvl > 0 ? (
                        <span className="sino-tag">{passedPapersInLvl}/10 合格</span>
                      ) : (
                        saved?.passed && <span className="sino-tag">合格</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </header>

        {voiceMissing && (
          <div className="voice-notice">
            Trình duyệt hoặc hệ điều hành hiện chưa cài gói giọng tiếng Nhật (ja-JP). Hãy cài gói ngôn ngữ Japanese để nghe câu hỏi phần 聴解.
          </div>
        )}

        {actionError && (
          <div className="nudge-notice row-between" role="alert">
            <span className="text-sm text-danger">{actionError}</span>
            {stage === 'running' && (
              <button
                type="button"
                className="btn btn-primary btn-sm"
                disabled={examBusy}
                onClick={() => {
                  void finishExamNow();
                }}
              >
                {examBusy ? 'Đang chấm bài...' : 'Thử nộp & chấm lại'}
              </button>
            )}
          </div>
        )}

        {stage === 'brief' &&
          (() => {
            const fixedSpecs = MOCK_EXAM_MODE_SPECS.filter((s) => Boolean(s.paperSet));
            const dynamicSpecs = MOCK_EXAM_MODE_SPECS.filter((s) => !s.paperSet);
            const passedFixedCount = FIXED_MOCK_EXAM_MODES.filter(
              (m) => progress.mockExamPapers?.[`${selectedLevel}:${m}`]?.passed
            ).length;
            const selectedPaperRecord = progress.mockExamPapers?.[`${selectedLevel}:${examMode}`];
            const selectedTopicText = modeSpec.paperSet
              ? MOCK_EXAM_PAPER_TOPICS[selectedLevel][modeSpec.paperSet]
              : modeSpec.descriptionVi;

            return (
              <div className="exam-cockpit-grid">
                <section
                  className="paper-sheet exam-bank-sheet"
                  aria-label="Ngân hàng 10 đề chuẩn và chế độ tổng lực"
                >
                  <div className="exam-sheet-head">
                    <div className="exam-sheet-head-copy">
                      <h1 className="title-section">
                        Ngân hàng 10 Đề Mini-JLPT {selectedLevel.toUpperCase()}
                      </h1>
                      <p className="text-xs text-muted mt-xs">
                        {bankMeta.totalQuestions} câu chuẩn · Quy đổi thang 180 điểm · Chọn đề để mở phiếu thi bên phải.
                      </p>
                    </div>
                    <div className="exam-mastery-meter">
                      <div className="exam-mastery-row">
                        <span>Đã chinh phục</span>
                        <strong>{passedFixedCount} / 10 đề</strong>
                      </div>
                      <progress
                        className="exam-mastery-progress"
                        value={passedFixedCount}
                        max={10}
                        aria-label="Tiến độ hoàn thành 10 đề chuẩn"
                      />
                    </div>
                  </div>

                  <div className="exam-sheet-body">
                    <div>
                      <h2 className="exam-group-title">
                        10 đề thi chuẩn độc lập ({bankMeta.totalQuestions} câu · không trùng câu hỏi)
                      </h2>
                      <div className="exam-paper-grid" role="radiogroup" aria-label="Danh sách 10 đề thi chuẩn">
                        {fixedSpecs.map((spec) => {
                          const isSelected = examMode === spec.id;
                          const pSet = spec.paperSet!;
                          const numStr = String(spec.paperNumber ?? 1).padStart(2, '0');
                          const topicFocus = MOCK_EXAM_PAPER_TOPICS[selectedLevel][pSet];
                          const paperRec = progress.mockExamPapers?.[`${selectedLevel}:${spec.id}`];

                          return (
                            <button
                              key={spec.id}
                              type="button"
                              role="radio"
                              aria-checked={isSelected}
                              className={`exam-paper-card ${isSelected ? 'active' : ''}`}
                              onClick={() => setExamMode(spec.id)}
                            >
                              <div className="row-between">
                                <div className="row-wrap">
                                  <span className="exam-paper-num">ĐỀ {numStr}</span>
                                  <strong className="text-sm">Mini-JLPT Đề {numStr}</strong>
                                </div>
                                {paperRec ? (
                                  <span
                                    className={`mono-folio text-xs font-semibold ${paperRec.passed ? 'text-success' : 'text-danger'}`}
                                  >
                                    {paperRec.passed ? '合格' : '不合格'} · {paperRec.totalScore}/180đ
                                  </span>
                                ) : (
                                  <span className="mono-folio text-xs text-muted">18 câu · 25p</span>
                                )}
                              </div>
                              <div className="exam-paper-topic">{topicFocus}</div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="exam-special-band">
                      <h2 className="exam-group-title">
                        Chế độ tổng lực &amp; rút ngẫu nhiên
                      </h2>
                      <div className="exam-paper-grid" role="group" aria-label="Chế độ đề rút ngẫu nhiên và đề tổng lực">
                        {dynamicSpecs.map((spec) => {
                          const isSelected = examMode === spec.id;
                          const paperRec = progress.mockExamPapers?.[`${selectedLevel}:${spec.id}`];
                          const specialTag = spec.id === 'random_18' ? 'RÚT NGẪU NHIÊN' : 'SỨC BỀN PHÒNG THI';
                          return (
                            <button
                              key={spec.id}
                              type="button"
                              aria-pressed={isSelected}
                              className={`exam-paper-card ${isSelected ? 'active' : ''}`}
                              onClick={() => setExamMode(spec.id)}
                            >
                              <div className="row-between">
                                <div className="row-wrap">
                                  <span className="exam-special-tag">{specialTag}</span>
                                  <strong className="text-sm">{spec.shortLabelVi}</strong>
                                </div>
                                {paperRec ? (
                                  <span
                                    className={`mono-folio text-xs font-semibold ${paperRec.passed ? 'text-success' : 'text-danger'}`}
                                  >
                                    {paperRec.passed ? '合格' : '不合格'} · {paperRec.totalScore}/180đ
                                  </span>
                                ) : (
                                  <span className="mono-folio text-xs text-muted">
                                    {spec.questionsPerSection * 3} câu · {spec.durationMinutes}p
                                  </span>
                                )}
                              </div>
                              <div className="exam-paper-topic">{spec.descriptionVi}</div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </section>

                <aside className="exam-slip-card" aria-label="Phiếu vào phòng thi đề đang chọn">
                  <div>
                    <span className="exam-slip-kicker">Phiếu vào phòng thi</span>
                    <h2 className="title-item mt-xs">{modeSpec.shortLabelVi}</h2>
                  </div>

                  <p className="exam-slip-topic">{selectedTopicText}</p>

                  <div className="exam-slip-metrics">
                    <div className="exam-slip-stat">
                      <span className="exam-slip-val">{totalQuestionsForMode}</span>
                      <span className="exam-slip-lbl">Câu hỏi</span>
                    </div>
                    <div className="exam-slip-stat">
                      <span className="exam-slip-val">{modeSpec.durationMinutes}p</span>
                      <span className="exam-slip-lbl">Thời gian</span>
                    </div>
                    <div className="exam-slip-stat">
                      <span className="exam-slip-val">≥ {bankMeta.passTotalScore}đ</span>
                      <span className="exam-slip-lbl">Ngưỡng đỗ</span>
                    </div>
                  </div>

                  <div className="exam-slip-detail">
                    <strong>Thành tích &amp; Thưởng</strong>
                    {selectedPaperRecord ? (
                      <span>
                        Kỷ lục đề này: <strong>{selectedPaperRecord.totalScore}/180đ</strong> (Từ vựng{' '}
                        {selectedPaperRecord.vocabScore} · Ngữ pháp/Đọc {selectedPaperRecord.grammarReadingScore} · Nghe{' '}
                        {selectedPaperRecord.listeningScore}){' '}
                        <strong className={selectedPaperRecord.passed ? 'text-success' : 'text-danger'}>
                          {selectedPaperRecord.passed ? '合格' : '不合格'}
                        </strong>
                      </span>
                    ) : bestSaved ? (
                      <span>
                        Chưa thi đề này · Cao nhất {selectedLevel.toUpperCase()}:{' '}
                        <strong>{bestSaved.totalScore}/180đ</strong> ({bestSaved.passed ? '合格' : '不合格'})
                      </span>
                    ) : (
                      <span className="text-muted">
                        Chưa có lượt thi ở cấp độ {selectedLevel.toUpperCase()}.
                      </span>
                    )}
                    <span className="text-muted">
                      {isOffline
                        ? 'Đang ngoại tuyến: cần kết nối mạng để mở đề và chấm điểm trên máy chủ.'
                        : 'Đỗ đề chuẩn đầu tiên +180 XP, mỗi đề chuẩn tiếp theo +60 XP.'}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="cta-pill-btn exam-slip-cta"
                    disabled={examBusy || isOffline}
                    onClick={() => {
                      void startExamWithMode(examMode);
                    }}
                  >
                    <span>
                      {examBusy
                        ? 'Đang mở đề...'
                        : modeSpec.paperNumber
                          ? `Bắt đầu thi Đề ${String(modeSpec.paperNumber).padStart(2, '0')}`
                          : 'Bắt đầu bấm giờ ngay'}
                    </span>
                    <span className="cta-arrow-orb" aria-hidden="true">
                      ↗
                    </span>
                  </button>

                  <button
                    type="button"
                    className="exam-rules-toggle"
                    aria-expanded={rulesOpen}
                    aria-controls="exam-slip-rules"
                    onClick={() => setRulesOpen((prev) => !prev)}
                  >
                    <span>Thể lệ điểm liệt (&lt; {bankMeta.sectionCutoffScore}đ/phần)</span>
                    <span aria-hidden="true">{rulesOpen ? '▴' : '▾'}</span>
                  </button>

                  {rulesOpen && (
                    <div id="exam-slip-rules" className="exam-rules-box">
                      <div>
                        <strong>3 phần thi:</strong> Từ vựng/Chữ Hán ({modeSpec.questionsPerSection} câu · 60đ), Ngữ pháp ★ &amp; Đọc hiểu ({modeSpec.questionsPerSection} câu · 60đ), Nghe hiểu 聴解 ({modeSpec.questionsPerSection} câu · 60đ).
                      </div>
                      <div>
                        <strong>Điều kiện Đỗ (合格):</strong> Tổng đạt từ {bankMeta.passTotalScore}/180đ trở lên và không có phần nào dưới {bankMeta.sectionCutoffScore}/60đ.
                      </div>
                      <div>
                        <strong>Thang quy đổi:</strong> Chấm tuyến tính trên thang 60 mỗi phần để tự chẩn đoán lỗ hổng, mô phỏng cấu trúc 3 kỹ năng và điểm liệt của kỳ thi JLPT.
                      </div>
                    </div>
                  )}
                </aside>
              </div>
            );
          })()}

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
                      setConfirmSubmitOpen(false);
                      setConfirmExitOpen(false);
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
                <div className="ruled-callout stack-sm">
                  <div className="row-between">
                    <div className="stack-sm">
                      <span className="kicker">
                        音声問題 · BĂNG NGHE HIỂU (MP3 2 GIỌNG NAM - NỮ CHUẨN NHẬT · {currentQ.audioTurns && currentQ.audioTurns.length > 1 ? `${currentQ.audioTurns.length} lượt thoại` : 'Ẩn kịch bản khi thi'})
                      </span>
                      <div className="text-sm text-muted">
                        Bấm nút phát băng để nghe tình huống tiếng Nhật trước khi chọn đáp án.
                      </div>
                    </div>
                    <div className="row-wrap">
                      <button
                        type="button"
                        className={`btn btn-sm ${listenRate === 0.8 ? 'btn-soft' : ''}`}
                        onClick={() => setListenRate(0.8)}
                      >
                        0.8x (Chậm)
                      </button>
                      <button
                        type="button"
                        className={`btn btn-sm ${listenRate === 1.0 ? 'btn-soft' : ''}`}
                        onClick={() => setListenRate(1.0)}
                      >
                        1.0x (Chuẩn)
                      </button>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => playListeningQuestion(currentQ)}
                      >
                        <IconVolume size={14} /> {audioPlaying ? 'Đang phát băng...' : 'Phát băng câu này'}
                      </button>
                    </div>
                  </div>

                  <div className="row-between pt-xs">
                    <span className="text-xs text-muted">
                      {voiceMissing
                        ? 'Thiết bị hiện không có gói giọng tiếng Nhật (ja-JP): bạn có thể mở kịch bản dự phòng để không mất điểm phần Nghe.'
                        : isOffline
                          ? 'Thiết bị đang ngoại tuyến: nếu băng MP3 câu này chưa lưu sẵn trong bộ nhớ đệm, hãy bấm "Mở thoại dự phòng (台本)" bên phải.'
                          : 'Nếu loa hoặc hệ điều hành không phát được giọng Nhật, bạn có thể bật văn bản thoại dự phòng.'}
                    </span>
                    <button
                      type="button"
                      className="link-action text-xs"
                      onClick={() => setAudioFallbackOpen((v) => !v)}
                    >
                      {audioFallbackOpen ? 'Ẩn thoại dự phòng' : 'Mở thoại dự phòng (台本)'}
                    </button>
                  </div>

                  {(audioFallbackOpen || voiceMissing) && (
                    <div className="paper-sheet stack-xs jp-serif text-sm">
                      {currentQ.audioTurns && currentQ.audioTurns.length > 0 ? (
                        currentQ.audioTurns.map((turn, tIdx) => (
                          <div key={`${currentQ.id}-fb-${tIdx}`}>
                            <strong>{turn.speaker ? `${turn.speaker}: ` : `[${turn.role}] `}</strong>
                            {turn.text}
                          </div>
                        ))
                      ) : (
                        <div>{currentQ.audioScriptJp}</div>
                      )}
                    </div>
                  )}
                </div>
              )}

              <h2 className="title-section jp-sans">{currentQ.prompt}</h2>

              <div className="stack-sm" role="group" aria-label="Bốn phương án lựa chọn">
                {currentQ.options.map((opt, optIdx) => {
                  const chosen = answers[currentQ.id] === optIdx;
                  return (
                    <button
                      key={`${currentQ.id}-${optIdx}`}
                      type="button"
                      aria-pressed={chosen}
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

              {confirmSubmitOpen && (
                <div className="exam-review-panel" role="region" aria-label="Soát bài trước khi nộp">
                  <span className="text-sm">
                    <strong>Soát bài trước khi chấm:</strong> Đã chọn{' '}
                    <strong>
                      {answeredCount}/{activePaper.questions.length} câu
                    </strong>{' '}
                    · Chưa làm <strong>{activePaper.questions.length - answeredCount} câu</strong> ·
                    Đánh dấu xem lại <strong>{flaggedCountInRun} câu</strong>.
                  </span>
                  <div className="row-wrap">
                    {firstUnansweredIdx >= 0 && (
                      <button
                        type="button"
                        className="btn btn-sm"
                        onClick={() => {
                          stopJapaneseSpeech();
                          setAudioPlaying(false);
                          setConfirmSubmitOpen(false);
                          setQIdx(firstUnansweredIdx);
                        }}
                      >
                        Tới câu chưa làm (#{String(firstUnansweredIdx + 1).padStart(2, '0')})
                      </button>
                    )}
                    {firstFlaggedIdx >= 0 && (
                      <button
                        type="button"
                        className="btn btn-sm"
                        onClick={() => {
                          stopJapaneseSpeech();
                          setAudioPlaying(false);
                          setConfirmSubmitOpen(false);
                          setQIdx(firstFlaggedIdx);
                        }}
                      >
                        Xem câu đánh dấu (#{String(firstFlaggedIdx + 1).padStart(2, '0')})
                      </button>
                    )}
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => setConfirmSubmitOpen(false)}
                    >
                      Quay lại làm tiếp
                    </button>
                    <button
                      type="button"
                      className="btn btn-seal btn-sm"
                      disabled={examBusy}
                      onClick={() => {
                        void finishExamNow();
                      }}
                    >
                      {examBusy ? 'Đang chấm bài...' : 'Chốt nộp & Chấm điểm'}
                    </button>
                  </div>
                </div>
              )}

              <footer className="exam-card-footer">
                <button
                  type="button"
                  className="btn"
                  disabled={qIdx <= 0}
                  onClick={() => {
                    stopJapaneseSpeech();
                    setAudioPlaying(false);
                    setConfirmSubmitOpen(false);
                    setConfirmExitOpen(false);
                    setQIdx((i) => Math.max(0, i - 1));
                  }}
                >
                  ← Câu trước
                </button>

                <span className="mono-folio exam-footer-status">
                  Đã chọn {answeredCount}/{activePaper.questions.length} câu
                  {flaggedCountInRun > 0 ? ` · Đánh dấu: ${flaggedCountInRun}` : ''}
                </span>

                {isLastQuestion ? (
                  <button
                    type="button"
                    className="btn btn-seal"
                    onClick={handleOpenSubmitReview}
                  >
                    Soát bài & Nộp bài ✓
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      stopJapaneseSpeech();
                      setAudioPlaying(false);
                      setConfirmSubmitOpen(false);
                      setConfirmExitOpen(false);
                      setQIdx((i) => Math.min(activePaper.questions.length - 1, i + 1));
                    }}
                  >
                    Câu tiếp theo →
                  </button>
                )}
              </footer>
            </article>
          </section>
        )}

        {stage === 'result' && activePaper && evaluation && reviewKey && (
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
                  <div className="text-muted text-xs">
                    Ghi chú học thuật: Điểm số từng kỹ năng là điểm quy đổi tuyến tính cho bài thi rút gọn Mini-JLPT nhằm khoanh vùng kỹ năng yếu, dùng để tham khảo tự luyện thay cho thang IRT của kỳ thi JEES chính thức.
                  </div>
              </div>

              {onAddCustomCards &&
                activePaper.questions.some((q) => {
                  const key = reviewKey[q.id];
                  return !key || answers[q.id] !== key.correctIndex;
                }) &&
                (() => {
                  const missedQs = activePaper.questions.filter((q) => {
                    const key = reviewKey[q.id];
                    return !key || answers[q.id] !== key.correctIndex;
                  });
                  const savedMissedCount = missedQs.filter((q) =>
                    Boolean(progress.srsDeck[`exam-miss-${q.id}`])
                  ).length;
                  const allSaved = savedMissedCount === missedQs.length;
                  return (
                    <div className="ruled-callout row-between" role="status" aria-live="polite">
                      <div className="stack-xs">
                        <span className="kicker">復習連携 · KHẮC PHỤC LỖ HỔNG TỪ ĐỀ THI VÀO SỔ ÔN SRS</span>
                        <span className="text-sm">
                          {allSaved
                            ? `Đã kẹp trọn bộ ${missedQs.length} câu làm sai / bỏ trống của đề này vào Sổ ôn tập SRS.`
                            : `Bạn có ${missedQs.length} câu làm sai hoặc bỏ trống (${savedMissedCount}/${missedQs.length} đã kẹp). Lưu vào Sổ ôn SRS để lặp lại đúng điểm yếu hoặc chọn kẹp từng câu ở bảng chữa bài bên dưới.`}
                        </span>
                      </div>
                      <button
                        type="button"
                        className={`btn ${allSaved ? 'btn-soft' : 'btn-primary'}`}
                        disabled={allSaved}
                        onClick={() => {
                          const nowIso = new Date().toISOString();
                          const cards: CustomSrsCard[] = missedQs.map((q) => {
                            const key = reviewKey[q.id];
                            return {
                              id: `exam-miss-${q.id}`.slice(0, 78),
                              headword: `[JLPT ${activePaper.level.toUpperCase()}] ${q.prompt}`.slice(
                                0,
                                115
                              ),
                              reading: (key ? (q.options[key.correctIndex] ?? '') : '').slice(0, 150),
                              meaningVi: (key?.explanation ?? '').slice(0, 290),
                              examplePlain: (q.contextPassageJp ?? q.audioScriptJp ?? '').slice(
                                0,
                                390
                              ),
                              createdAt: nowIso,
                            };
                          });
                          onAddCustomCards(cards);
                        }}
                      >
                        {allSaved
                          ? `Đã kẹp ${missedQs.length} câu sai vào Sổ ôn`
                          : `+ Kẹp ${missedQs.length} câu sai vào Sổ ôn SRS`}
                      </button>
                    </div>
                  );
                })()}

              <div className="row-wrap">
                {(() => {
                  const fixedIdx = FIXED_MOCK_EXAM_MODES.indexOf(
                    examMode as (typeof FIXED_MOCK_EXAM_MODES)[number]
                  );
                  const nextFixedMode =
                    fixedIdx >= 0 && fixedIdx < FIXED_MOCK_EXAM_MODES.length - 1
                      ? FIXED_MOCK_EXAM_MODES[fixedIdx + 1]
                      : null;
                  const nextFixedNum = nextFixedMode
                    ? String(fixedIdx + 2).padStart(2, '0')
                    : null;
                  return nextFixedMode ? (
                    <button
                      type="button"
                      className="btn btn-primary"
                      disabled={examBusy}
                      onClick={() => {
                        void startExamWithMode(nextFixedMode);
                      }}
                    >
                      Thi tiếp Mini-JLPT Đề {nextFixedNum} →
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-primary"
                      disabled={examBusy}
                      onClick={() => {
                        void startExamWithMode('random_18');
                      }}
                    >
                      Rút đề ngẫu nhiên 18 câu mới
                    </button>
                  );
                })()}
                <button
                  type="button"
                  className="btn"
                  disabled={examBusy}
                  onClick={() => {
                    void startExamWithMode(examMode);
                  }}
                >
                  Thi lại {modeSpec.shortLabelVi}
                </button>
                <button
                  type="button"
                  className="btn"
                  onClick={() => {
                    stopJapaneseSpeech();
                    setStage('brief');
                  }}
                >
                  Chọn đề khác trong 10 đề
                </button>
                <button type="button" className="btn" onClick={onBackToRoadmap}>
                  Về lộ trình ôn luyện
                </button>
              </div>
            </article>

            <section className="stack-md">
              {(() => {
                const indexedQuestions = activePaper.questions.map((q, idx) => ({ q, idx }));
                const wrongCount = indexedQuestions.filter(({ q }) => {
                  const key = reviewKey[q.id];
                  return !key || answers[q.id] !== key.correctIndex;
                }).length;
                const flaggedCount = indexedQuestions.filter(({ q }) => Boolean(flagged[q.id])).length;
                const visibleItems = indexedQuestions.filter(({ q }) => {
                  const key = reviewKey[q.id];
                  if (reviewFilter === 'wrong') return !key || answers[q.id] !== key.correctIndex;
                  if (reviewFilter === 'flagged') return Boolean(flagged[q.id]);
                  return true;
                });

                return (
                  <>
                    <div className="row-between">
                      <h2 className="title-section">
                        Đối chiếu đáp án & Giải thích chi tiết ({visibleItems.length}/{activePaper.questions.length} câu)
                      </h2>
                      <div className="row-wrap" role="group" aria-label="Bộ lọc câu chữa bài">
                        <button
                          type="button"
                          className={`btn btn-sm ${reviewFilter === 'all' ? 'btn-soft' : ''}`}
                          onClick={() => setReviewFilter('all')}
                        >
                          Tất cả ({activePaper.questions.length})
                        </button>
                        <button
                          type="button"
                          className={`btn btn-sm ${reviewFilter === 'wrong' ? 'btn-soft' : ''}`}
                          onClick={() => setReviewFilter('wrong')}
                        >
                          Câu sai / bỏ trống ({wrongCount})
                        </button>
                        <button
                          type="button"
                          className={`btn btn-sm ${reviewFilter === 'flagged' ? 'btn-soft' : ''}`}
                          onClick={() => setReviewFilter('flagged')}
                        >
                          Đã đánh dấu ({flaggedCount})
                        </button>
                      </div>
                    </div>

                    {visibleItems.length === 0 ? (
                      <div className="paper-sheet text-muted text-sm">
                        Không có câu hỏi nào thuộc nhóm lọc này trong lượt làm bài vừa rồi.
                      </div>
                    ) : (
                      <div className="stack-md">
                        {visibleItems.map(({ q, idx }) => {
                          const key = reviewKey[q.id];
                          const correctIdx = key?.correctIndex ?? -1;
                          const explanationText = key?.explanation ?? '';
                          const userChoice = answers[q.id];
                          const isCorrect = correctIdx >= 0 && userChoice === correctIdx;
                          const hasAudio = Boolean(
                            q.audioScriptJp || (q.audioTurns && q.audioTurns.length > 0)
                          );
                          return (
                            <article key={q.id} className="paper-sheet stack-sm">
                              <div className="row-between hairline-bottom">
                                <div className="row-wrap">
                                  <span className="kicker">
                                    CÂU {String(idx + 1).padStart(2, '0')} · {SECTION_BADGES[q.section]}
                                  </span>
                                  {q.subType && <span className="sino-tag">{q.subType}</span>}
                                  {flagged[q.id] && <span className="sino-tag">Đã đánh dấu</span>}
                                </div>
                                <div className="row-wrap">
                                  {hasAudio && (
                                    <button
                                      type="button"
                                      className="btn btn-sm"
                                      onClick={() => playListeningQuestion(q)}
                                    >
                                      <IconVolume size={13} /> Nghe lại băng
                                    </button>
                                  )}
                                  {onAddCustomCards &&
                                    (() => {
                                      const srsCardId = `exam-miss-${q.id}`.slice(0, 78);
                                      const isPinned = Boolean(progress.srsDeck[srsCardId]);
                                      return (
                                        <button
                                          type="button"
                                          className={`btn btn-sm ${isPinned ? 'btn-soft' : ''}`}
                                          disabled={isPinned}
                                          onClick={() => {
                                            const nowIso = new Date().toISOString();
                                            onAddCustomCards([
                                              {
                                                id: srsCardId,
                                                headword: `[JLPT ${activePaper.level.toUpperCase()}] ${q.prompt}`.slice(
                                                  0,
                                                  115
                                                ),
                                                reading: (
                                                  correctIdx >= 0 ? (q.options[correctIdx] ?? '') : ''
                                                ).slice(0, 150),
                                                meaningVi: explanationText.slice(0, 290),
                                                examplePlain: (
                                                  q.contextPassageJp ??
                                                  q.audioScriptJp ??
                                                  ''
                                                ).slice(0, 390),
                                                createdAt: nowIso,
                                              },
                                            ]);
                                          }}
                                        >
                                          {isPinned ? 'Đã kẹp Sổ ôn' : '+ Kẹp Sổ ôn'}
                                        </button>
                                      );
                                    })()}
                                  <strong className={isCorrect ? 'text-success text-sm' : 'text-danger text-sm'}>
                                    {isCorrect ? 'Đúng' : userChoice === undefined ? 'Bỏ trống' : 'Sai'}
                                  </strong>
                                </div>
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
                                Đáp án chuẩn:{' '}
                                <strong className="text-success">
                                  {correctIdx >= 0 ? q.options[correctIdx] : ''}
                                </strong>
                                {!isCorrect && userChoice !== undefined && (
                                  <span className="text-danger"> (Bạn chọn: {q.options[userChoice]})</span>
                                )}
                              </div>
                              <div className="text-muted text-sm">Giải thích: {explanationText}</div>
                            </article>
                          );
                        })}
                      </div>
                    )}
                  </>
                );
              })()}
            </section>
          </section>
        )}
      </div>
    </div>
  );
}
