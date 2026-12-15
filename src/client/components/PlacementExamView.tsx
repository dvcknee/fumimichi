import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  GATE_PREREQUISITE_LEVEL,
  type AdaptivePlacementResult,
  type ClientGateExamSessionPaper,
  type ClientPlacementQuestion,
  type GateExamVerdict,
  type GateTargetLevel,
  type PlacementUserResponse,
  type StratifiedPlacementQuestion,
} from '../../domain/placement_engine';
import {
  finalizeLiveKanaInput,
  hiraganaToRomaji,
} from '../../domain/romaji';
import type { LevelId, UserProgressState } from '../../domain/types';
import { ISLAND_THEMES } from '../island_themes';
import {
  apiAdvancePlacementAdaptive,
  apiGradePlacementGate,
  apiStartPlacementAdaptive,
  apiStartPlacementGate,
  speakDialogueTurns,
  stopJapaneseSpeech,
} from '../storage';
import {
  applyLiveKanaChange,
  applyLiveKanaCompositionEnd,
  createLiveKanaImeState,
  guardLiveKanaKeyDown,
  type LiveKanaImeState,
} from '../utils';
import { HankoSeal, IconVolume } from './Icons';

const COOLDOWN_STORAGE_PREFIX = 'fumimichi_placement_cooldown_v1:';
const MAX_COOLDOWN_RUNS = 3;

function loadCooldownIds(scopeKey: string): Set<string> {
  try {
    const raw = window.localStorage.getItem(`${COOLDOWN_STORAGE_PREFIX}${scopeKey}`);
    if (!raw) return new Set<string>();
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set<string>();
    const flat: string[] = [];
    for (const batch of parsed.slice(-MAX_COOLDOWN_RUNS)) {
      if (Array.isArray(batch)) {
        for (const id of batch) {
          if (typeof id === 'string') flat.push(id);
        }
      }
    }
    return new Set<string>(flat);
  } catch {
    return new Set<string>();
  }
}

function recordCooldownRun(scopeKey: string, sourceIds: string[]): void {
  try {
    const storageKey = `${COOLDOWN_STORAGE_PREFIX}${scopeKey}`;
    const raw = window.localStorage.getItem(storageKey);
    const prevRuns: string[][] = [];
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        for (const item of parsed) {
          if (Array.isArray(item)) {
            prevRuns.push(item.filter((x): x is string => typeof x === 'string'));
          }
        }
      }
    }
    const nextRuns = [...prevRuns, sourceIds].slice(-MAX_COOLDOWN_RUNS);
    window.localStorage.setItem(storageKey, JSON.stringify(nextRuns));
  } catch {
    // Ignore storage quota restrictions
  }
}

function formatTimerClock(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mm = String(Math.floor(safe / 60)).padStart(2, '0');
  const ss = String(safe % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

const SKILL_BADGE_LABELS: Readonly<Record<StratifiedPlacementQuestion['skill'], string>> = {
  kanji: 'Chữ Hán & Bộ thủ',
  vocab: 'Từ vựng ngữ cảnh',
  grammar: 'Ngữ pháp & Quy tắc nối',
  reading: 'Đọc hiểu văn bản',
  listening: 'Nghe hiểu hội thoại MP3',
  cloze: 'Gõ chủ động Hiragana / Romaji',
};

interface PlacementExamViewProps {
  mode: 'gate' | 'adaptive';
  gateTargetLevel?: GateTargetLevel;
  userId: string;
  onApplyCalibratedUnlock: (
    targetLevel: LevelId,
    clearedUnitsInTarget: number,
    scorePercent: number,
    serverProgress?: UserProgressState
  ) => void;
  onOpenIslandRoadmap: (level: LevelId) => void;
  onExit: () => void;
}

export function PlacementExamView({
  mode,
  gateTargetLevel = 'n4',
  userId,
  onApplyCalibratedUnlock,
  onOpenIslandRoadmap,
  onExit,
}: PlacementExamViewProps) {
  const testedPrereqLevel = GATE_PREREQUISITE_LEVEL[gateTargetLevel];
  const cooldownScope =
    mode === 'adaptive' ? `${userId}:adaptive` : `${userId}:gate:${gateTargetLevel}`;

  const [phase, setPhase] = useState<'lobby' | 'loading' | 'running' | 'verdict'>('lobby');
  const [loadError, setLoadError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [attemptId, setAttemptId] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState<number>(mode === 'adaptive' ? 15 * 60 : 18 * 60);
  const [playingAudioQId, setPlayingAudioQId] = useState<string | null>(null);
  const [voiceMissing, setVoiceMissing] = useState<boolean>(false);

  // Gate Exam State (24 Questions)
  const [gatePaper, setGatePaper] = useState<ClientGateExamSessionPaper | null>(null);
  const [gateCursor, setGateCursor] = useState<number>(0);
  const [flaggedIds, setFlaggedIds] = useState<Record<string, boolean>>({});
  const [confirmingSubmit, setConfirmingSubmit] = useState<boolean>(false);
  const [gateVerdict, setGateVerdict] = useState<GateExamVerdict | null>(null);

  // Adaptive CAT State (4 Stages x 4 Questions = 16 Questions)
  const [adaptiveQuestions, setAdaptiveQuestions] = useState<ClientPlacementQuestion[]>([]);
  const [adaptiveCursor, setAdaptiveCursor] = useState<number>(0);
  const [adaptiveStageNum, setAdaptiveStageNum] = useState<1 | 2 | 3 | 4>(1);
  const [adaptiveResult, setAdaptiveResult] = useState<AdaptivePlacementResult | null>(null);

  // Shared Response Map
  const [responses, setResponses] = useState<Record<string, PlacementUserResponse>>({});

  useEffect(() => {
    return () => {
      stopJapaneseSpeech();
    };
  }, []);

  // Countdown clock during 'running' phase
  useEffect(() => {
    if (phase !== 'running') return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  const timeoutFinalizeRef = useRef<() => void>(() => {});
  timeoutFinalizeRef.current = () => {
    if (submitting) return;
    if (mode === 'gate' && gatePaper && attemptId) {
      void finalizeGatePaper(attemptId, responses);
    } else if (mode === 'adaptive' && attemptId && adaptiveQuestions.length > 0) {
      void finalizeAdaptiveRun(attemptId, responses);
    }
  };

  // Auto-finalize if timer hits 00:00
  useEffect(() => {
    if (phase !== 'running' || secondsLeft > 0) return;
    timeoutFinalizeRef.current();
  }, [secondsLeft, phase]);

  async function launchGateExam() {
    setPhase('loading');
    setLoadError(null);
    stopJapaneseSpeech();
    try {
      const recentIds = loadCooldownIds(cooldownScope);
      const started = await apiStartPlacementGate(gateTargetLevel, Array.from(recentIds));
      setAttemptId(started.attemptId);
      setGatePaper(started.paper);
      setResponses({});
      setFlaggedIds({});
      setConfirmingSubmit(false);
      setGateVerdict(null);
      setGateCursor(0);
      setSecondsLeft(started.paper.durationMinutes * 60);
      setPhase('running');
    } catch (err) {
      setLoadError(
        err instanceof Error
          ? err.message
          : 'Không thể tải dữ liệu đề mở cổng từ máy chủ. Vui lòng kiểm tra kết nối mạng.'
      );
      setPhase('lobby');
    }
  }

  async function launchAdaptiveExam() {
    setPhase('loading');
    setLoadError(null);
    stopJapaneseSpeech();
    try {
      const recentIds = loadCooldownIds(cooldownScope);
      const started = await apiStartPlacementAdaptive(Array.from(recentIds));
      setAttemptId(started.attemptId);
      setAdaptiveQuestions(started.questions);
      setAdaptiveCursor(0);
      setAdaptiveStageNum(1);
      setResponses({});
      setAdaptiveResult(null);
      setSecondsLeft(started.durationMinutes * 60);
      setPhase('running');
    } catch (err) {
      setLoadError(
        err instanceof Error
          ? err.message
          : 'Không thể tải dữ liệu bài định vị trình độ từ máy chủ. Vui lòng thử lại.'
      );
      setPhase('lobby');
    }
  }

  function finalizePlacementResponses(
    rawResponses: Record<string, PlacementUserResponse>
  ): Record<string, PlacementUserResponse> {
    const out: Record<string, PlacementUserResponse> = {};
    for (const [qId, resp] of Object.entries(rawResponses)) {
      out[qId] =
        typeof resp.clozeText === 'string'
          ? { ...resp, clozeText: finalizeLiveKanaInput(resp.clozeText) }
          : resp;
    }
    return out;
  }

  async function finalizeGatePaper(
    activeAttemptId: string,
    finalResponses: Record<string, PlacementUserResponse>
  ) {
    if (submitting || !gatePaper) return;
    const finalizedMap = finalizePlacementResponses(finalResponses);
    setResponses(finalizedMap);
    setSubmitting(true);
    setLoadError(null);
    stopJapaneseSpeech();
    setPlayingAudioQId(null);
    try {
      const res = await apiGradePlacementGate(activeAttemptId, finalizedMap);
      recordCooldownRun(cooldownScope, res.sourceItemIds);
      setGateVerdict(res.verdict);
      if (res.verdict.passed) {
        onApplyCalibratedUnlock(
          gatePaper.targetLevel,
          0,
          res.verdict.scorePercent,
          res.progress
        );
      }
      setPhase('verdict');
    } catch (err) {
      setConfirmingSubmit(false);
      setLoadError(
        err instanceof Error
          ? err.message
          : 'Không thể nộp bài thi mở cổng lên máy chủ. Vui lòng thử lại.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function finalizeAdaptiveRun(
    activeAttemptId: string,
    finalResponses: Record<string, PlacementUserResponse>
  ) {
    if (submitting) return;
    const finalizedMap = finalizePlacementResponses(finalResponses);
    setResponses(finalizedMap);
    setSubmitting(true);
    setLoadError(null);
    stopJapaneseSpeech();
    setPlayingAudioQId(null);
    try {
      const res = await apiAdvancePlacementAdaptive(activeAttemptId, finalizedMap, true);
      if (!res.done) {
        throw new Error('Máy chủ chưa chốt được kết quả định vị.');
      }
      recordCooldownRun(cooldownScope, res.sourceItemIds);
      setAdaptiveResult(res.outcome);
      onApplyCalibratedUnlock(
        res.outcome.recommendedLevel,
        res.outcome.clearedUnitsInRecommendedLevel,
        res.outcome.overallPercent,
        res.progress
      );
      setPhase('verdict');
    } catch (err) {
      setLoadError(
        err instanceof Error
          ? err.message
          : 'Không thể nộp bài định vị lên máy chủ. Vui lòng thử lại.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  function handlePlayQuestionAudio(q: ClientPlacementQuestion) {
    if (!q.audioExamQuestionId) return;
    if (playingAudioQId === q.id) {
      stopJapaneseSpeech();
      setPlayingAudioQId(null);
      return;
    }
    const turns =
      q.audioTurns && q.audioTurns.length > 0
        ? q.audioTurns.map((t, idx) => ({
            text: t.text,
            role: t.role,
            audioUrl: `/audio/exams/${q.audioExamQuestionId}-${idx}.mp3`,
          }))
        : q.audioScriptJp
          ? [
              {
                text: q.audioScriptJp,
                role: q.audioRole ?? 'A',
                audioUrl: `/audio/exams/${q.audioExamQuestionId}-0.mp3`,
              },
            ]
          : [];
    if (turns.length === 0) return;

    setPlayingAudioQId(q.id);
    const res = speakDialogueTurns(
      turns,
      1.0,
      {
        onTurnStart: () => {},
        onComplete: () => setPlayingAudioQId(null),
        onVoiceMissing: () => setVoiceMissing(true),
      },
      { playChime: true }
    );
    if (res === 'missing_voice') {
      setVoiceMissing(true);
    }
  }

  async function handleAdvanceAdaptive() {
    if (!attemptId || submitting) return;
    const finalizedMap = finalizePlacementResponses(responses);
    setResponses(finalizedMap);
    if (adaptiveCursor + 1 < adaptiveQuestions.length) {
      setAdaptiveCursor((c) => c + 1);
      return;
    }

    if (adaptiveStageNum >= 4) {
      await finalizeAdaptiveRun(attemptId, finalizedMap);
      return;
    }

    setSubmitting(true);
    setLoadError(null);
    try {
      const next = await apiAdvancePlacementAdaptive(attemptId, finalizedMap, false);
      if (next.done) {
        recordCooldownRun(cooldownScope, next.sourceItemIds);
        setAdaptiveResult(next.outcome);
        onApplyCalibratedUnlock(
          next.outcome.recommendedLevel,
          next.outcome.clearedUnitsInRecommendedLevel,
          next.outcome.overallPercent,
          next.progress
        );
        setPhase('verdict');
        return;
      }
      setAdaptiveQuestions((prev) => [...prev, ...next.newQuestions]);
      setAdaptiveStageNum(next.stage);
      setAdaptiveCursor((c) => c + 1);
    } catch (err) {
      setLoadError(
        err instanceof Error
          ? err.message
          : 'Không thể tải chặng câu hỏi kế tiếp từ máy chủ. Vui lòng thử lại.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  const activeQuestion: ClientPlacementQuestion | undefined =
    mode === 'gate'
      ? gatePaper?.questions[gateCursor]
      : adaptiveQuestions[adaptiveCursor];

  const activeResp = activeQuestion ? responses[activeQuestion.id] : undefined;
  const imeComposingRef = useRef<LiveKanaImeState>(createLiveKanaImeState());
  const activeClozeRomaji = useMemo(() => {
    return hiraganaToRomaji(activeResp?.clozeText ?? '');
  }, [activeResp?.clozeText]);

  const answeredGateCount = useMemo(() => {
    if (!gatePaper) return 0;
    return gatePaper.questions.filter((q) => {
      const r = responses[q.id];
      if (!r) return false;
      return q.isCloze
        ? Boolean(r.clozeText && r.clozeText.trim().length > 0)
        : r.selectedIndex !== undefined && r.selectedIndex !== null;
    }).length;
  }, [gatePaper, responses]);

  const targetIslandMeta = ISLAND_THEMES[gateTargetLevel];
  const prereqIslandMeta = ISLAND_THEMES[testedPrereqLevel];

  return (
    <div className="lesson-theatre-canvas stack-lg">
      {/* Top Floating Focus Pill */}
      <header className="theatre-top-pill" aria-label="Thanh điều khiển phòng sát hạch">
        <button type="button" className="pill-ghost-btn text-xs" onClick={onExit}>
          ← Rời phòng sát hạch
        </button>

        {phase === 'running' && (
          <div className="row-wrap">
            <span className="stat-pill tone-indigo">
              {mode === 'adaptive'
                ? `Thẩm định bậc thang · Chặng ${adaptiveStageNum}/4 (Câu ${adaptiveCursor + 1}/16)`
                : `Đề mở cổng ${gateTargetLevel.toUpperCase()} · Đã làm ${answeredGateCount}/24`}
            </span>
            <span className={`exam-timer mono-folio ${secondsLeft <= 120 ? 'urgent' : ''}`}>
              {formatTimerClock(secondsLeft)}
            </span>
          </div>
        )}
      </header>

      {voiceMissing && (
        <div className="voice-notice">
          Không tải được âm thanh hội thoại hoặc gói giọng đọc tiếng Nhật trên thiết bị hiện tại.
        </div>
      )}

      {loadError && (
        <div className="nudge-notice" role="alert">
          <span className="text-sm text-danger">{loadError}</span>
        </div>
      )}

      {/* ==================== LOBBY BRIEFING ==================== */}
      {phase === 'lobby' && (
        <section className="double-bezel">
          <div className="double-bezel-core paper-sheet stack-lg">
            {mode === 'adaptive' ? (
              <>
                <div className="stack-xs">
                  <span className="eyebrow-pill">
                    THUẬT TOÁN ĐỊNH VỊ BẬC THANG (CAT · 16 CÂU · 15 PHÚT)
                  </span>
                  <h1 className="title-lesson">
                    Định vị trình độ tiếng Nhật hiện tại của bạn
                  </h1>
                  <p className="text-sm text-muted prose-wide">
                    Dành cho học viên đã có nền tảng tiếng Nhật từ trước. Hệ thống thẩm định qua{' '}
                    <strong>4 chặng thích ứng (4 câu / chặng)</strong>: khởi điểm từ N5, tự động nâng
                    lên N4, N3, N2 hoặc khoanh vùng nửa đầu / nửa cuối cấp độ để mở khóa đến đúng{' '}
                    <strong>Đảo và Chặng</strong> sát thực lực nhất của bạn.
                  </p>
                </div>

                <div className="exam-score-grid">
                  <div className="exam-score-cell">
                    <span className="kicker">CẤU TRÚC THÍCH ỨNG</span>
                    <strong>16 câu (4 chặng × 4 câu)</strong>
                    <span className="text-xs text-muted">
                      Gồm Chữ Hán, Từ vựng, Ngữ pháp & Gõ chủ động
                    </span>
                  </div>
                  <div className="exam-score-cell">
                    <span className="kicker">CHỐNG ĐOÁN MÒ & CHỐNG LẶP</span>
                    <strong>Nhiễu cùng hệ · Đề mới mỗi lượt</strong>
                    <span className="text-xs text-muted">
                      Không trùng đáp án và loại trừ câu của 3 lượt gần nhất
                    </span>
                  </div>
                  <div className="exam-score-cell">
                    <span className="kicker">QUYỀN MỞ KHÓA KHI HOÀN TẤT</span>
                    <strong>Mở tới đúng Đảo & Chặng thực lực</strong>
                    <span className="text-xs text-muted">
                      Mở sẵn các đảo nền phía dưới để tra cứu, giữ khóa chặt phần chưa học
                    </span>
                  </div>
                </div>

                <div className="row-wrap">
                  <button type="button" className="cta-pill-btn cta-pill-lg" onClick={launchAdaptiveExam}>
                    <span>Bắt đầu bài định vị 16 câu</span>
                    <span className="cta-arrow-orb" aria-hidden="true">
                      ↗
                    </span>
                  </button>
                  <button type="button" className="btn" onClick={onExit}>
                    Quay lại Bàn học
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="stack-xs">
                  <span className="eyebrow-pill">
                    KỲ THI MỞ CỔNG ĐẢO · MA TRẬN PHÂN TẦNG 6/6 CHẶNG ({testedPrereqLevel.toUpperCase()})
                  </span>
                  <h1 className="title-lesson">
                    Sát hạch toàn diện {testedPrereqLevel.toUpperCase()} để mở cổng{' '}
                    {targetIslandMeta.islandTitle} ({gateTargetLevel.toUpperCase()})
                  </h1>
                  <p className="text-sm text-muted prose-wide">
                    Để bước vào học tại <strong>{targetIslandMeta.islandTitle}</strong> mà không phải
                    đi tuần tự từng bài của {prereqIslandMeta.islandTitle}, bạn cần chứng minh mình đã
                    nắm vững đều cả <strong>6/6 Chặng kiến thức {testedPrereqLevel.toUpperCase()}</strong>.
                  </p>
                </div>

                <div className="exam-score-grid">
                  <div className="exam-score-cell">
                    <span className="kicker">PHÂN TẦNG ĐỦ 6 CHẶNG</span>
                    <strong>24 câu · 18 phút (4 câu / Chặng)</strong>
                    <span className="text-xs text-muted">
                      10 Từ & Hán · 6 Ngữ pháp · 4 Đọc/Nghe MP3 · 4 Gõ chủ động
                    </span>
                  </div>
                  <div className="exam-score-cell">
                    <span className="kicker">ĐIỂM ĐỖ & ĐIỂM SÀN 3 MẢNG</span>
                    <strong>Tổng ≥ 80% (20/24) · Mỗi mảng ≥ 50%</strong>
                    <span className="text-xs text-muted">
                      Không lộ đáp án khi trượt; thi lại sẽ bốc bộ 24 câu mới
                    </span>
                  </div>
                  <div className="exam-score-cell">
                    <span className="kicker">KỶ LUẬT MỞ KHÓA CHUẨN</span>
                    <strong>Mở Chặng 1 Đảo {gateTargetLevel.toUpperCase()}</strong>
                    <span className="text-xs text-muted">
                      Mở các đảo nền phía dưới để tra cứu; giữ khóa tuần tự Chặng 2..6 của{' '}
                      {gateTargetLevel.toUpperCase()}
                    </span>
                  </div>
                </div>

                <div className="row-wrap">
                  <button type="button" className="cta-pill-btn cta-pill-lg" onClick={launchGateExam}>
                    <span>Bắt đầu sát hạch 24 câu (18 phút)</span>
                    <span className="cta-arrow-orb" aria-hidden="true">
                      ↗
                    </span>
                  </button>
                  <button type="button" className="btn" onClick={onExit}>
                    Quay lại Bản đồ Đảo
                  </button>
                </div>
              </>
            )}
          </div>
        </section>
      )}

      {/* ==================== LOADING ==================== */}
      {phase === 'loading' && (
        <section className="paper-sheet stack-sm" aria-live="polite">
          <span className="kicker">ĐANG KHỞI TẠO MA TRẬN ĐỀ SÁT HẠCH</span>
          <h2 className="title-section">Đang rút đề phân tầng & kiểm tra bộ nhớ chống lặp...</h2>
        </section>
      )}

      {/* ==================== RUNNING EXAM ==================== */}
      {phase === 'running' && activeQuestion && (
        <div className="stack-md">
          {loadError && (
            <div className="ruled-callout text-danger text-sm" role="alert">
              {loadError}
            </div>
          )}
          {mode === 'gate' && gatePaper && (
            <div className="exam-palette" role="navigation" aria-label="Bảng câu hỏi 01 đến 24">
              {gatePaper.questions.map((q, idx) => {
                const r = responses[q.id];
                const isAns = q.isCloze
                  ? Boolean(r?.clozeText && r.clozeText.trim().length > 0)
                  : r?.selectedIndex !== undefined && r?.selectedIndex !== null;
                const isFlag = Boolean(flaggedIds[q.id]);
                return (
                  <button
                    key={q.id}
                    type="button"
                    className={`exam-slot-btn ${isAns ? 'answered' : ''} ${
                      idx === gateCursor ? 'current' : ''
                    } ${isFlag ? 'flagged' : ''}`}
                    onClick={() => {
                      stopJapaneseSpeech();
                      setPlayingAudioQId(null);
                      setGateCursor(idx);
                    }}
                  >
                    {String(idx + 1).padStart(2, '0')}
                    {isFlag && <span className="exam-flag-dot">!</span>}
                  </button>
                );
              })}
            </div>
          )}

          {mode === 'adaptive' && (
            <div className="bamboo-progress-strip" aria-label="Tiến độ 16 câu thẩm định">
              {Array.from({ length: 16 }, (_, idx) => {
                const qAtIdx = adaptiveQuestions[idx];
                const r = qAtIdx ? responses[qAtIdx.id] : undefined;
                const done = qAtIdx
                  ? qAtIdx.isCloze
                    ? Boolean(r?.clozeText && r.clozeText.trim().length > 0)
                    : r?.selectedIndex !== undefined && r?.selectedIndex !== null
                  : false;
                const cls =
                  idx === adaptiveCursor ? 'is-current' : done ? 'is-right' : '';
                return <span key={idx} className={`bamboo-seg ${cls}`} />;
              })}
            </div>
          )}

          <section className="paper-sheet theatre-card-sheet stack-lg">
            <div className="row-between">
              <div className="row-wrap">
                <span className="rubric-tag">
                  {SKILL_BADGE_LABELS[activeQuestion.skill]}
                </span>
                <span className="kicker">
                  {activeQuestion.testedLevel.toUpperCase()} · CHẶNG {activeQuestion.unitNumber}
                </span>
              </div>

              {mode === 'gate' && (
                <button
                  type="button"
                  className={`btn btn-sm ${flaggedIds[activeQuestion.id] ? 'btn-soft' : ''}`}
                  onClick={() =>
                    setFlaggedIds((prev) => ({
                      ...prev,
                      [activeQuestion.id]: !prev[activeQuestion.id],
                    }))
                  }
                >
                  {flaggedIds[activeQuestion.id] ? 'Đã đánh dấu xem lại' : 'Đánh dấu xem lại'}
                </button>
              )}
            </div>

            {activeQuestion.contextPassageJp && (
              <div className="ruled-callout stack-xs">
                <span className="kicker">VĂN BẢN ĐỌC HIỂU</span>
                <p className="jp-serif pre-wrap text-sm">{activeQuestion.contextPassageJp}</p>
              </div>
            )}

            {activeQuestion.audioExamQuestionId && (
              <div className="ruled-callout row-between">
                <span className="text-sm font-semibold">
                  Băng hội thoại nghe hiểu tiếng Nhật (MP3 song thanh):
                </span>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => handlePlayQuestionAudio(activeQuestion)}
                >
                  <IconVolume size={14} />{' '}
                  {playingAudioQId === activeQuestion.id ? 'Dừng băng' : 'Phát băng hội thoại'}
                </button>
              </div>
            )}

            <h2 className="title-section jp-sans">{activeQuestion.prompt}</h2>

            {activeQuestion.isCloze ? (
              <form
                className="stack-sm"
                onSubmit={(e: FormEvent) => {
                  e.preventDefault();
                  if (mode === 'adaptive') {
                    handleAdvanceAdaptive();
                  } else if (gatePaper && gateCursor + 1 < gatePaper.questions.length) {
                    setGateCursor((c) => c + 1);
                  }
                }}
              >
                <div className="field">
                  <label htmlFor="placement-cloze-input">
                    {activeQuestion.clozeHint ?? 'Gõ đáp án bằng Hiragana hoặc Romaji'}
                  </label>
                  <input
                    id="placement-cloze-input"
                    className="ink-input jp-sans"
                    type="text"
                    autoComplete="off"
                    autoCapitalize="off"
                    spellCheck={false}
                    value={activeResp?.clozeText ?? ''}
                    onCompositionStart={() => {
                      imeComposingRef.current.composing = true;
                    }}
                    onCompositionEnd={(e) =>
                      applyLiveKanaCompositionEnd(e, imeComposingRef, (val) => {
                        setResponses((prev) => ({
                          ...prev,
                          [activeQuestion.id]: {
                            ...prev[activeQuestion.id],
                            clozeText: val,
                          },
                        }));
                      })
                    }
                    onKeyDown={(e) => guardLiveKanaKeyDown(e, imeComposingRef)}
                    onBlur={(e) => {
                      imeComposingRef.current.nasal = 'none';
                      const finalized = finalizeLiveKanaInput(e.currentTarget.value);
                      if (finalized !== e.currentTarget.value) {
                        setResponses((prev) => ({
                          ...prev,
                          [activeQuestion.id]: {
                            ...prev[activeQuestion.id],
                            clozeText: finalized,
                          },
                        }));
                      }
                    }}
                    onChange={(e) =>
                      applyLiveKanaChange(e, activeResp?.clozeText ?? '', imeComposingRef, (val) => {
                        setResponses((prev) => ({
                          ...prev,
                          [activeQuestion.id]: {
                            ...prev[activeQuestion.id],
                            clozeText: val,
                          },
                        }));
                      })
                    }
                  />
                </div>
                {activeClozeRomaji && (
                  <div className="text-xs text-muted jp-sans">
                    Romaji: <strong>{activeClozeRomaji}</strong>
                  </div>
                )}
              </form>
            ) : (
              <div className="stack-sm" role="radiogroup" aria-label="Bốn phương án trả lời">
                {activeQuestion.options.map((opt, idx) => {
                  const picked = activeResp?.selectedIndex === idx;
                  return (
                    <button
                      key={`${activeQuestion.id}-opt-${idx}`}
                      type="button"
                      className={`quiz-option jp-sans ${picked ? 'selected-exam' : ''}`}
                      onClick={() =>
                        setResponses((prev) => ({
                          ...prev,
                          [activeQuestion.id]: {
                            ...prev[activeQuestion.id],
                            selectedIndex: idx,
                          },
                        }))
                      }
                    >
                      <strong className="mono-folio mr-xs">
                        {String.fromCharCode(65 + idx)}.
                      </strong>{' '}
                      {opt}
                    </button>
                  );
                })}
              </div>
            )}

            {mode === 'gate' && gatePaper ? (
              <>
                {confirmingSubmit && (
                  <div className="exam-review-panel">
                    <span className="text-sm font-semibold">
                      {answeredGateCount < gatePaper.questions.length
                        ? `Bạn còn ${gatePaper.questions.length - answeredGateCount} câu chưa trả lời. Vẫn nộp bài và chấm điểm ngay?`
                        : 'Bạn đã hoàn thành đủ 24/24 câu. Xác nhận nộp bài sát hạch?'}
                    </span>
                    <div className="row-wrap">
                      <button
                        type="button"
                        className="btn btn-sm"
                        onClick={() => setConfirmingSubmit(false)}
                      >
                        Làm tiếp
                      </button>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        disabled={submitting || !attemptId}
                        onClick={() => attemptId && void finalizeGatePaper(attemptId, responses)}
                      >
                        {submitting ? 'Đang chấm bài...' : 'Xác nhận nộp bài'}
                      </button>
                    </div>
                  </div>
                )}

                <div className="exam-card-footer">
                  <div className="row-wrap">
                    <button
                      type="button"
                      className="btn"
                      disabled={gateCursor === 0}
                      onClick={() => {
                        stopJapaneseSpeech();
                        setPlayingAudioQId(null);
                        setGateCursor((c) => Math.max(0, c - 1));
                      }}
                    >
                      ← Câu trước
                    </button>
                    <button
                      type="button"
                      className="btn"
                      disabled={gateCursor + 1 >= gatePaper.questions.length}
                      onClick={() => {
                        stopJapaneseSpeech();
                        setPlayingAudioQId(null);
                        setGateCursor((c) => Math.min(gatePaper.questions.length - 1, c + 1));
                      }}
                    >
                      Câu tiếp →
                    </button>
                  </div>

                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setConfirmingSubmit(true)}
                  >
                    Nộp bài & Chấm điểm ({answeredGateCount}/24)
                  </button>
                </div>
              </>
            ) : (
              <div className="row-between hairline-top">
                <span className="text-xs text-muted">
                  Hệ thống tự điều chỉnh độ khó ở mỗi chặng 4 câu nên không quay lui các chặng đã chốt.
                </span>
                <button
                  type="button"
                  className="cta-pill-btn"
                  disabled={
                    submitting ||
                    (activeQuestion.isCloze
                      ? !(activeResp?.clozeText && activeResp.clozeText.trim().length > 0)
                      : activeResp?.selectedIndex === undefined ||
                        activeResp?.selectedIndex === null)
                  }
                  onClick={() => void handleAdvanceAdaptive()}
                >
                  <span>
                    {submitting
                      ? 'Đang xử lý...'
                      : adaptiveStageNum === 4 && adaptiveCursor === 15
                        ? 'Hoàn tất & Định vị trình độ'
                        : 'Xác nhận · Câu kế tiếp'}
                  </span>
                  <span className="cta-arrow-orb" aria-hidden="true">
                    ↗
                  </span>
                </button>
              </div>
            )}
          </section>
        </div>
      )}

      {/* ==================== GATE EXAM VERDICT ==================== */}
      {phase === 'verdict' && mode === 'gate' && gateVerdict && gatePaper && (
        <section className="double-bezel">
          <div className="double-bezel-core paper-sheet stack-lg">
            <div className="row-between">
              <div className="stack-xs">
                <span className="eyebrow-pill">
                  {gateVerdict.passed
                    ? `ĐẠT CHUẨN MỞ CỔNG ĐẢO ${gatePaper.targetLevel.toUpperCase()}`
                    : `CHƯA ĐẠT CHUẨN SÁT HẠCH ${gatePaper.testedLevel.toUpperCase()}`}
                </span>
                <h2 className="title-lesson">
                  Đúng {gateVerdict.correctCount} / {gateVerdict.totalCount} câu (
                  {gateVerdict.scorePercent}%)
                </h2>
                <p className="text-sm text-muted prose-wide">
                  {gateVerdict.passed
                    ? `Chúc mừng! Hệ thống đã ghi nhận nền tảng ${gatePaper.testedLevel.toUpperCase()} của bạn và mở cửa ${targetIslandMeta.islandTitle} bắt đầu tuần tự từ Chặng 1 · Mục 01.`
                    : !gateVerdict.allPillarsMet
                      ? 'Bạn có ít nhất 1 mảng kỹ năng dưới ngưỡng sàn 50% (điểm liệt mảng). Để bảo đảm chất lượng, đáp án chi tiết được bảo mật và lượt thi sau sẽ rút bộ 24 câu mới.'
                      : `Cần đạt tối thiểu ${gatePaper.passTotalPercent}% (20/24 câu) và không liệt mảng nào (<50%). Xem biểu đồ chẩn đoán theo mảng và Chặng bên dưới để ôn bù đúng chỗ hổng.`}
                </p>
              </div>

              <HankoSeal
                stars={gateVerdict.passed ? (gateVerdict.scorePercent === 100 ? 3 : 2) : 0}
                animate={gateVerdict.passed}
              />
            </div>

            {/* 3 Pillar Cutoff Breakdown */}
            <div className="exam-score-grid">
              {gateVerdict.pillars.map((p) => (
                <div key={p.pillar} className="exam-score-cell">
                  <span className="kicker">{p.labelVi.toUpperCase()}</span>
                  <strong className={p.cutoffMet ? 'text-success' : 'text-danger'}>
                    {p.correct} / {p.total} câu ({p.percent}%)
                  </strong>
                  <span className="text-xs text-muted">
                    {p.cutoffMet ? 'Đạt ngưỡng sàn (≥50%)' : 'Dưới điểm sàn mảng (<50%)'}
                  </span>
                </div>
              ))}
            </div>

            {/* 6-Unit Diagnostic Matrix */}
            <div className="stack-sm">
              <span className="kicker">
                BẢN ĐỒ CHẨN ĐOÁN THEO 6 CHẶNG CỦA {gatePaper.testedLevel.toUpperCase()}
              </span>
              <div className="exam-score-grid">
                {gateVerdict.unitBreakdowns.map((ub) => (
                  <div key={ub.unitNumber} className="exam-score-cell">
                    <span className="mono-folio text-xs font-semibold">
                      Chặng {ub.unitNumber}
                    </span>
                    <strong className={ub.percent >= 75 ? 'text-success' : 'text-danger'}>
                      {ub.correct}/{ub.total} ({ub.percent}%)
                    </strong>
                    <span className="text-xs text-muted">
                      {ub.percent >= 75 ? 'Vững' : 'Cần ôn củng cố'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="row-wrap hairline-top">
              {gateVerdict.passed ? (
                <button
                  type="button"
                  className="cta-pill-btn cta-pill-lg"
                  onClick={() => onOpenIslandRoadmap(gatePaper.targetLevel)}
                >
                  <span>Bước vào Chặng 1 · Đảo {gatePaper.targetLevel.toUpperCase()}</span>
                  <span className="cta-arrow-orb" aria-hidden="true">
                    ↗
                  </span>
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    className="cta-pill-btn"
                    onClick={() => onOpenIslandRoadmap(gatePaper.testedLevel)}
                  >
                    <span>
                      Về ôn bù Đảo {gatePaper.testedLevel.toUpperCase()}
                      {gateVerdict.weakUnits.length > 0
                        ? ` (Chặng ${gateVerdict.weakUnits.join(', ')})`
                        : ''}
                    </span>
                    <span className="cta-arrow-orb" aria-hidden="true">
                      ↗
                    </span>
                  </button>
                  <button type="button" className="btn" onClick={launchGateExam}>
                    Thi lại (Rút đề 24 câu mới)
                  </button>
                </>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ==================== ADAPTIVE CAT VERDICT ==================== */}
      {phase === 'verdict' && mode === 'adaptive' && adaptiveResult && (
        <section className="double-bezel">
          <div className="double-bezel-core paper-sheet stack-lg">
            <div className="row-between">
              <div className="stack-xs">
                <span className="eyebrow-pill">KẾT QUẢ ĐỊNH VỊ TRÌNH ĐỘ THÍCH ỨNG</span>
                <h2 className="title-lesson">
                  Điểm xuất phát: {ISLAND_THEMES[adaptiveResult.recommendedLevel].islandTitle} ·{' '}
                  Chặng {adaptiveResult.recommendedStartUnit}
                </h2>
                <p className="text-sm text-muted prose-wide">{adaptiveResult.summaryVi}</p>
              </div>
              <HankoSeal stars={2} animate />
            </div>

            <div className="exam-score-grid">
              {adaptiveResult.levelScores.map((ls) => (
                <div key={ls.level} className="exam-score-cell">
                  <span className="kicker">THẨM ĐỊNH BẬC {ls.level.toUpperCase()}</span>
                  <strong className={ls.percent >= 75 ? 'text-success' : 'text-muted'}>
                    {ls.correct}/{ls.total} câu ({ls.percent}%)
                  </strong>
                  <span className="text-xs text-muted">
                    {ls.percent >= 75 ? 'Đã vượt ngưỡng nền tảng' : 'Ngưỡng cần học tuần tự'}
                  </span>
                </div>
              ))}
            </div>

            <div className="row-wrap hairline-top">
              <button
                type="button"
                className="cta-pill-btn cta-pill-lg"
                onClick={() => onOpenIslandRoadmap(adaptiveResult.recommendedLevel)}
              >
                <span>
                  Mở {ISLAND_THEMES[adaptiveResult.recommendedLevel].islandTitle} · Chặng{' '}
                  {adaptiveResult.recommendedStartUnit}
                </span>
                <span className="cta-arrow-orb" aria-hidden="true">
                  ↗
                </span>
              </button>
              <button type="button" className="btn" onClick={onExit}>
                Về Bàn học cá nhân
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
