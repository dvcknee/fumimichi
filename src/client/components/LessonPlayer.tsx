import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  extractListeningContextSentence,
  extractReadingContextSentence,
  LEVEL_METAS,
  loadAllCourseCards,
  loadCourseDictionary,
  type DictionaryEntry,
} from '../../content/index';
import { evaluateQuizStars } from '../../domain/progress';
import { shuffleQuizOptions } from '../../domain/quiz';
import {
  evaluateActiveRecallAttempt,
  finalizeLiveKanaInput,
  hiraganaToRomaji,
  romajiToHiragana,
  type RecallAttemptOutcome,
} from '../../domain/romaji';
import { isSrsLeech } from '../../domain/srs';
import type {
  CustomSrsCard,
  KanjiBreakdownItem,
  Lesson,
  LessonOutline,
  PlacementTest,
  QuizQuestion,
  StudyCard,
  UserProgressState,
} from '../../domain/types';
import { speakDialogueTurns, stopJapaneseSpeech } from '../storage';
import {
  applyLiveKanaChange,
  applyLiveKanaCompositionEnd,
  createLiveKanaImeState,
  guardLiveKanaKeyDown,
  useJapaneseVoice,
  type LiveKanaImeState,
} from '../utils';
import { HankoSeal, IconBook, IconVolume } from './Icons';
import { PitchDiagram } from './PitchDiagram';
import { KanjiStrokeViewer } from './KanjiStrokeViewer';
import { RubyText, type GlossaryTerm } from './RubyText';

type FuriganaMode = 'on' | 'hover' | 'adaptive' | 'off';
type ReaderFontScale = 'sm' | 'md' | 'lg';
type CardStudyPhase = 'table' | 'study' | 'recall';

interface QuizHistoryItem {
  question: QuizQuestion;
  userAnswerLabel: string;
  correctAnswerLabel: string;
  correct: boolean;
}

interface LessonPlayerProps {
  lesson: Lesson | null;
  placementTest: PlacementTest | null;
  initialMode: 'learn' | 'quiz';
  initialTier: 1 | 2 | 3;
  zenMode: boolean;
  progress: UserProgressState;
  onModeChange: (mode: 'learn' | 'quiz', tier: 1 | 2 | 3) => void;
  onToggleZen: () => void;
  onExit: () => void;
  onBookmarkCard: (
    cardId: string,
    customPayload?: { headword: string; reading: string; meaningVi: string; examplePlain: string }
  ) => void;
  onBookmarkCardsBatch?: (cardIds: string[]) => void;
  onAddCustomCards?: (cards: CustomSrsCard[]) => void;
  onReviewCardResult: (cardId: string, remembered: boolean) => void;
  onSaveNote: (noteKey: string, text: string) => void;
  onCompleteLessonQuiz: (lesson: Lesson, earnedStars: 0 | 1 | 2 | 3, scorePercent: number) => void;
  onCompletePlacement: (test: PlacementTest, passed: boolean, scorePercent: number) => void;
  nextOutline?: LessonOutline | null;
  onOpenNextOutline?: (next: LessonOutline) => void;
}

const SEAL_GRADE_SUMMARY: Record<0 | 1 | 2 | 3, string> = {
  0: 'Chưa đạt ấn',
  1: 'Ấn 可 (Đạt chuẩn qua bài)',
  2: 'Ấn 良 (Vận dụng ≥85%)',
  3: 'Ấn 極 (Tinh thông 100%)',
};

const FURIGANA_LABELS: Record<FuriganaMode, string> = {
  on: 'Furigana: Bật',
  hover: 'Furigana: Chạm mới hiện',
  adaptive: 'Furigana: Ẩn chữ thuộc',
  off: 'Furigana: Ẩn',
};

export function LessonPlayer({
  lesson,
  placementTest,
  initialMode,
  initialTier,
  progress,
  onModeChange,
  onExit,
  onBookmarkCard,
  onBookmarkCardsBatch,
  onAddCustomCards,
  onReviewCardResult,
  onSaveNote,
  onCompleteLessonQuiz,
  onCompletePlacement,
  nextOutline = null,
  onOpenNextOutline,
}: LessonPlayerProps) {
  const activeLevelId = lesson ? lesson.level : placementTest ? placementTest.level : 'n5';
  const levelMeta = LEVEL_METAS.find((m) => m.id === activeLevelId) ?? LEVEL_METAS[0];

  const [mode, setMode] = useState<'learn' | 'quiz'>(placementTest ? 'quiz' : initialMode);
  const [furiganaMode, setFuriganaMode] = useState<FuriganaMode>(
    levelMeta.defaultFurigana ? 'on' : 'hover'
  );
  const [fontScale, setFontScale] = useState<ReaderFontScale>(() => {
    try {
      const saved = window.localStorage.getItem('fumimichi_reader_scale_v1');
      if (saved === 'sm' || saved === 'md' || saved === 'lg') return saved;
    } catch {
      // Ignore storage error
    }
    return 'md';
  });
  const [blurVi, setBlurVi] = useState<boolean>(false);
  const [revealedViKeys, setRevealedViKeys] = useState<Record<string, boolean>>({});
  const [notebookOpen, setNotebookOpen] = useState<boolean>(false);
  const [dictQuery, setDictQuery] = useState<string>('');
  const { voiceMissing, setVoiceMissing, playAudio } = useJapaneseVoice();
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
  const [activeGloss, setActiveGloss] = useState<GlossaryTerm | null>(null);
  const [activeStrokeKanji, setActiveStrokeKanji] = useState<string | null>(null);
  const [tableStrokeItem, setTableStrokeItem] = useState<KanjiBreakdownItem | null>(null);
  const [listenRate, setListenRate] = useState<0.8 | 1.0>(1.0);
  const [transcriptVisible, setTranscriptVisible] = useState<boolean>(false);
  const [playingTurnIdx, setPlayingTurnIdx] = useState<number | null>(null);

  const [cardIndex, setCardIndex] = useState<number>(0);
  const [cardStudyPhase, setCardStudyPhase] = useState<CardStudyPhase>(() => {
    if (lesson && (lesson.cards?.length ?? 0) >= 15) return 'table';
    return lesson && (progress.lessonStars[lesson.id]?.stars ?? 0) > 0 ? 'recall' : 'study';
  });
  const [flipped, setFlipped] = useState<boolean>(false);
  const [recallInput, setRecallInput] = useState<string>('');
  const [recallOutcome, setRecallOutcome] = useState<RecallAttemptOutcome | null>(null);
  const imeComposingRef = useRef<LiveKanaImeState>(createLiveKanaImeState());

  const [quizTier, setQuizTier] = useState<1 | 2 | 3>(initialTier);
  const [attemptSeed, setAttemptSeed] = useState<number>(1);
  const [qIndex, setQIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [clozeInput, setClozeInput] = useState<string>('');
  const [clozeOutcome, setClozeOutcome] = useState<RecallAttemptOutcome | null>(null);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [quizHistory, setQuizHistory] = useState<QuizHistoryItem[]>([]);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);

  const noteKey = lesson ? lesson.id : placementTest ? `placement-${placementTest.level}` : 'general';
  const [noteDraft, setNoteDraft] = useState<string>(progress.notes[noteKey]?.text ?? '');

  const [lazyCourseCards, setLazyCourseCards] = useState<StudyCard[]>([]);
  const [lazyDictionary, setLazyDictionary] = useState<DictionaryEntry[]>([]);

  useEffect(() => {
    if (furiganaMode !== 'adaptive' || lazyCourseCards.length > 0) return;
    if (Object.keys(progress.srsDeck).length === 0) return;
    let cancelled = false;
    loadAllCourseCards().then((items) => {
      if (!cancelled) {
        setLazyCourseCards(items);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [furiganaMode, progress.srsDeck, lazyCourseCards.length]);

  useEffect(() => {
    if (!notebookOpen || lazyDictionary.length > 0) return;
    let cancelled = false;
    loadCourseDictionary().then((entries) => {
      if (!cancelled) {
        setLazyDictionary(entries);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [notebookOpen, lazyDictionary.length]);

  // Build set of Kanji / word bases the learner has mastered (SRS box >= 2)
  const knownBases = useMemo(() => {
    const set = new Set<string>();
    const cardById = new Map<string, string>();
    for (const c of lazyCourseCards) {
      cardById.set(c.id, c.headword);
    }
    if (lesson?.cards) {
      for (const c of lesson.cards) {
        cardById.set(c.id, c.headword);
      }
    }
    for (const c of progress.customCards) {
      cardById.set(c.id, c.headword);
    }
    for (const [cardId, srs] of Object.entries(progress.srsDeck)) {
      if (srs.box >= 2) {
        const hw = cardById.get(cardId);
        if (hw) {
          set.add(hw);
          for (const ch of hw) {
            if (/[\u4e00-\u9faf]/.test(ch)) {
              set.add(ch);
            }
          }
        }
      }
    }
    return set;
  }, [lazyCourseCards, lesson?.cards, progress.srsDeck, progress.customCards]);

  function cycleFuriganaMode() {
    setFuriganaMode((prev) =>
      prev === 'on'
        ? 'hover'
        : prev === 'hover'
          ? 'adaptive'
          : prev === 'adaptive'
            ? 'off'
            : 'on'
    );
  }

  function changeFontScale(next: ReaderFontScale) {
    setFontScale(next);
    try {
      window.localStorage.setItem('fumimichi_reader_scale_v1', next);
    } catch {
      // Ignore storage error
    }
  }

  function toggleRevealViKey(key: string) {
    setRevealedViKeys((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  useEffect(() => {
    setFuriganaMode(levelMeta.defaultFurigana ? 'on' : 'hover');
    setRevealedViKeys({});
    setMode(placementTest ? 'quiz' : initialMode);
    setQuizTier(initialTier);
    stopJapaneseSpeech();
    setPlayingTurnIdx(null);
    setTranscriptVisible(false);
    setActiveGloss(null);
    setActiveStrokeKanji(null);
    setTableStrokeItem(null);
    setCardIndex(0);
    setCardStudyPhase(
      lesson && (lesson.cards?.length ?? 0) >= 15
        ? 'table'
        : lesson && (progress.lessonStars[lesson.id]?.stars ?? 0) > 0
          ? 'recall'
          : 'study'
    );
    setFlipped(false);
    setRecallInput('');
    setRecallOutcome(null);
    setQIndex(0);
    setSelectedOption(null);
    setClozeInput('');
    setClozeOutcome(null);
    setCorrectCount(0);
    setQuizHistory([]);
    setQuizFinished(false);
    setNoteDraft(progress.notes[noteKey]?.text ?? '');
  }, [lesson?.id, placementTest?.level, initialMode, initialTier]);

  useEffect(() => {
    return () => {
      stopJapaneseSpeech();
    };
  }, []);

  function playFullDialogue() {
    if (!lesson?.listening) return;
    const turns = lesson.listening.lines.map((l, idx) => ({
      text: l.plainJp,
      role: l.role,
      audioUrl: `/audio/lessons/${lesson.id}-${idx}.mp3`,
    }));
    const res = speakDialogueTurns(
      turns,
      listenRate,
      {
        onTurnStart: (idx) => setPlayingTurnIdx(idx),
        onComplete: () => setPlayingTurnIdx(null),
        onVoiceMissing: () => setVoiceMissing(true),
      },
      { playChime: true }
    );
    if (res === 'missing_voice') {
      setVoiceMissing(true);
    }
  }

  function playSingleTurn(idx: number) {
    if (!lesson?.listening) return;
    const line = lesson.listening.lines[idx];
    if (!line) return;
    const res = speakDialogueTurns(
      [
        {
          text: line.plainJp,
          role: line.role,
          audioUrl: `/audio/lessons/${lesson.id}-${idx}.mp3`,
        },
      ],
      listenRate,
      {
        onTurnStart: () => setPlayingTurnIdx(idx),
        onComplete: () => setPlayingTurnIdx(null),
        onVoiceMissing: () => setVoiceMissing(true),
      },
      { playChime: false }
    );
    if (res === 'missing_voice') {
      setVoiceMissing(true);
    }
  }

  function stopDialoguePlayback() {
    stopJapaneseSpeech();
    setPlayingTurnIdx(null);
  }

  const cards: StudyCard[] = lesson?.cards ?? [];
  const currentCard: StudyCard | undefined = cards[cardIndex];
  const currentCardSrs = currentCard ? progress.srsDeck[currentCard.id] : undefined;

  useEffect(() => {
    if (mode !== 'learn' || !currentCard) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        playAudio(currentCard.headword);
      } else if (e.key === ' ') {
        e.preventDefault();
        if (cardStudyPhase === 'recall') {
          setFlipped(true);
        } else if (cardIndex + 1 < cards.length) {
          setCardIndex((prev) => prev + 1);
          setActiveStrokeKanji(null);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode, currentCard, cardStudyPhase, cardIndex, cards.length]);

  const questions = placementTest ? placementTest.questions : lesson?.quiz ?? [];
  const currentQuestion = questions[qIndex];
  const isClozeQuestion = Boolean(currentQuestion?.clozeAnswer);

  const shuffledMcView = useMemo(() => {
    if (!currentQuestion) {
      return { options: [], correctShuffledIndex: 0 };
    }
    return shuffleQuizOptions(currentQuestion, attemptSeed);
  }, [currentQuestion, attemptSeed]);

  function switchToLearn() {
    setMode('learn');
    onModeChange('learn', quizTier);
  }

  function startQuizDirectly(tier: 1 | 2 | 3) {
    setQuizTier(tier);
    setAttemptSeed((s) => s + 1);
    setMode('quiz');
    setQIndex(0);
    setSelectedOption(null);
    setClozeInput('');
    setClozeOutcome(null);
    setCorrectCount(0);
    setQuizHistory([]);
    setQuizFinished(false);
    onModeChange('quiz', tier);
  }

  function handleCheckRecall(e: FormEvent) {
    e.preventDefault();
    if (!currentCard) return;
    imeComposingRef.current.nasal = 'none';
    const finalized = finalizeLiveKanaInput(recallInput);
    const outcome = evaluateActiveRecallAttempt(finalized, currentCard.reading, currentCard.romaji);
    if (outcome.status !== 'nudge') {
      setRecallInput(finalized);
    }
    setRecallOutcome(outcome);
  }

  function advanceCard(remembered: boolean) {
    if (currentCard) {
      if (!remembered || progress.srsDeck[currentCard.id]) {
        onReviewCardResult(currentCard.id, remembered);
      }
    }
    setFlipped(false);
    setActiveStrokeKanji(null);
    setRecallInput('');
    setRecallOutcome(null);
    if (cardIndex + 1 < cards.length) {
      setCardIndex(cardIndex + 1);
    } else {
      startQuizDirectly(1);
    }
  }

  function handleSelectQuizOption(optIdx: number) {
    if (selectedOption !== null || !currentQuestion) return;
    setSelectedOption(optIdx);
    const isRight = optIdx === shuffledMcView.correctShuffledIndex;
    const chosenLabel = shuffledMcView.options[optIdx] ?? '';
    const correctLabel = shuffledMcView.options[shuffledMcView.correctShuffledIndex] ?? '';
    setQuizHistory((prev) => [
      ...prev,
      {
        question: currentQuestion,
        userAnswerLabel: chosenLabel,
        correctAnswerLabel: correctLabel,
        correct: isRight,
      },
    ]);
    if (isRight) {
      setCorrectCount((c) => c + 1);
    }
  }

  function handleSubmitCloze(e: FormEvent) {
    e.preventDefault();
    if (!currentQuestion?.clozeAnswer) return;
    if (clozeOutcome && clozeOutcome.status !== 'nudge') return;

    imeComposingRef.current.nasal = 'none';
    const finalized = finalizeLiveKanaInput(clozeInput);
    const outcome = evaluateActiveRecallAttempt(finalized, currentQuestion.clozeAnswer);
    if (outcome.status !== 'nudge') {
      setClozeInput(finalized);
    }
    setClozeOutcome(outcome);
    if (outcome.status === 'nudge') {
      return;
    }
    const expectedAnswer = currentQuestion.clozeAnswer;
    setQuizHistory((prev) => [
      ...prev,
      {
        question: currentQuestion,
        userAnswerLabel: finalized || '(Chưa nhập)',
        correctAnswerLabel: expectedAnswer,
        correct: outcome.correct,
      },
    ]);
    if (outcome.correct) {
      setCorrectCount((c) => c + 1);
    }
  }

  function handleNextQuestion() {
    if (qIndex + 1 < questions.length) {
      setQIndex(qIndex + 1);
      setSelectedOption(null);
      setClozeInput('');
      setClozeOutcome(null);
      return;
    }
    setQuizFinished(true);
    if (placementTest) {
      const scorePercent = Math.round((correctCount / questions.length) * 100);
      const passed = scorePercent >= placementTest.passThresholdPercent;
      onCompletePlacement(placementTest, passed, scorePercent);
    } else if (lesson) {
      const evalRes = evaluateQuizStars(correctCount, questions.length, quizTier);
      onCompleteLessonQuiz(lesson, evalRes.earnedStars, evalRes.scorePercent);
    }
  }

  const dictionaryMatches = dictQuery.trim()
    ? lazyDictionary
        .filter((item) => {
          const q = dictQuery.trim().toLowerCase();
          return (
            item.headword.toLowerCase().includes(q) ||
            item.reading.toLowerCase().includes(q) ||
            (item.sinoViet && item.sinoViet.toLowerCase().includes(q)) ||
            (romajiToHiragana(q).length > 0 && item.reading.includes(romajiToHiragana(q))) ||
            item.meaningVi.toLowerCase().includes(q)
          );
        })
        .slice(0, 6)
    : [];

  const liveRecallRomaji = hiraganaToRomaji(recallInput);
  const liveClozeRomaji = hiraganaToRomaji(clozeInput);

  const quizQuestionAnswered = isClozeQuestion
    ? Boolean(clozeOutcome && clozeOutcome.status !== 'nudge')
    : selectedOption !== null;

  const quizQuestionWasRight = isClozeQuestion
    ? Boolean(clozeOutcome?.correct)
    : selectedOption === shuffledMcView.correctShuffledIndex;

  return (
    <div
      className="lesson-theatre-canvas stack-lg"
      data-furigana={furiganaMode}
      data-font-scale={fontScale}
    >
      <header className="theatre-top-pill" aria-label="Thanh điều khiển phòng học">
        <div className="row-wrap">
          <button type="button" className="pill-ghost-btn text-xs" onClick={onExit}>
            ← Về Bản đồ Đảo
          </button>
          {lesson && (
            <div className="pill-switch-group">
              <button
                type="button"
                className={`pill-switch-btn ${mode === 'learn' ? 'active' : ''}`}
                onClick={switchToLearn}
              >
                Bài học
              </button>
              <button
                type="button"
                className={`pill-switch-btn ${mode === 'quiz' ? 'active' : ''}`}
                onClick={() => startQuizDirectly(1)}
              >
                Khảo thí đóng ấn
              </button>
            </div>
          )}
        </div>

        <div className="row-wrap">
          <button
            type="button"
            className={`pill-ghost-btn text-xs ${furiganaMode !== 'off' ? 'is-active' : ''}`}
            onClick={cycleFuriganaMode}
          >
            {FURIGANA_LABELS[furiganaMode]}
          </button>

          <button
            type="button"
            className={`pill-ghost-btn text-xs ${blurVi ? 'is-active' : ''}`}
            onClick={() => {
              setBlurVi((v) => !v);
              setRevealedViKeys({});
            }}
          >
            Nghĩa Việt: {blurVi ? 'Làm mờ' : 'Hiện'}
          </button>

          <div className="pill-switch-group" role="group" aria-label="Chỉnh cỡ chữ Nhật">
            <button
              type="button"
              className={`pill-switch-btn ${fontScale === 'sm' ? 'active' : ''}`}
              onClick={() => changeFontScale('sm')}
            >
              A-
            </button>
            <button
              type="button"
              className={`pill-switch-btn ${fontScale === 'md' ? 'active' : ''}`}
              onClick={() => changeFontScale('md')}
            >
              A
            </button>
            <button
              type="button"
              className={`pill-switch-btn ${fontScale === 'lg' ? 'active' : ''}`}
              onClick={() => changeFontScale('lg')}
            >
              A+
            </button>
          </div>

          <button
            type="button"
            className={`pill-ghost-btn text-xs ${notebookOpen ? 'is-active' : ''}`}
            onClick={() => setNotebookOpen((v) => !v)}
          >
            <IconBook size={13} /> <span>Sổ tra & Ghi chú</span>
          </button>
        </div>
      </header>

        {voiceMissing && (
          <div className="voice-notice">
            Trình duyệt hoặc hệ điều hành trên máy hiện chưa cài gói giọng đọc tiếng Nhật (ja-JP). Bạn có thể cài thêm gói ngôn ngữ Japanese trong Cài đặt Windows/macOS để nghe phát âm trực tiếp.
          </div>
        )}

        {notebookOpen && (
          <aside className="paper-sheet stack-md" aria-label="Sổ tay tra nhanh và ghi chú lề sách">
            <div className="split-2">
              <div className="stack-sm">
                <div className="field">
                  <label htmlFor="inline-dict-search">Tra nhanh mục từ (Chữ Nhật / Hán Việt / Romaji / Việt)</label>
                  <input
                    id="inline-dict-search"
                    className="input"
                    type="text"
                    value={dictQuery}
                    onChange={(e) => setDictQuery(e.target.value)}
                  />
                </div>
                {dictionaryMatches.length > 0 && (
                  <div className="toc-list">
                    {dictionaryMatches.map((entry) => (
                      <div key={entry.id} className="row-between ruled-compact-row">
                        <div>
                          <strong className="jp-serif">{entry.headword}</strong>{' '}
                          <span className="text-muted">({entry.reading})</span>{' '}
                          {entry.sinoViet && <span className="sino-tag">[{entry.sinoViet}]</span>} · {entry.meaningVi}
                        </div>
                        <span className="kicker">{entry.level}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="stack-sm">
                <div className="field">
                  <label htmlFor="inline-lesson-note">Ghi chú bên lề trang học này (tự lưu & đồng bộ)</label>
                  <textarea
                    id="inline-lesson-note"
                    className="textarea"
                    rows={3}
                    value={noteDraft}
                    onChange={(e) => {
                      setNoteDraft(e.target.value);
                      onSaveNote(noteKey, e.target.value);
                    }}
                  />
                </div>
              </div>
            </div>
          </aside>
        )}

        {mode === 'learn' && lesson && currentCard && (
          <section className="paper-sheet stack-lg">
            <div className="stack-xs hairline-bottom">
              <div className="row-between">
                <span className="kicker">
                  {cards.length >= 15
                    ? `HỌC PHẦN TỪ VỰNG & CHỮ HÁN BẮT BUỘC (${cards.length} MỤC)`
                    : 'SỔ THẺ TỪ VỰNG & CHỮ HÁN'}
                </span>
                {cardStudyPhase !== 'table' && (
                  <span className="mono-folio kicker">
                    THẺ {String(cardIndex + 1).padStart(2, '0')} / {String(cards.length).padStart(2, '0')}
                  </span>
                )}
              </div>
              <h1 className="title-section">{lesson.title}</h1>
              <p className="text-xs text-muted">{lesson.summary}</p>
            </div>

            <div className="row-between hairline-bottom">
              <div className="row-wrap">
                {cards.length >= 15 && (
                  <button
                    type="button"
                    className={`btn btn-sm ${cardStudyPhase === 'table' ? 'btn-soft' : ''}`}
                    onClick={() => setCardStudyPhase('table')}
                  >
                    Bảng tổng quan ({cards.length} từ)
                  </button>
                )}
                <button
                  type="button"
                  className={`btn btn-sm ${cardStudyPhase === 'study' ? 'btn-soft' : ''}`}
                  onClick={() => setCardStudyPhase('study')}
                >
                  1. Đọc từng thẻ
                </button>
                <button
                  type="button"
                  className={`btn btn-sm ${cardStudyPhase === 'recall' ? 'btn-soft' : ''}`}
                  onClick={() => {
                    setCardStudyPhase('recall');
                    setFlipped(false);
                    setRecallInput('');
                    setRecallOutcome(null);
                  }}
                >
                  2. Tự gõ nhẩm (Active Recall)
                </button>
              </div>

              <div className="row-wrap">
                {onBookmarkCardsBatch && cards.length >= 15 && (
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => onBookmarkCardsBatch(cards.map((c) => c.id))}
                  >
                    + Kẹp cả {cards.length} từ vào SRS
                  </button>
                )}
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => startQuizDirectly(1)}
                >
                  Khảo thí đóng ấn ({questions.length} câu) →
                </button>
              </div>
            </div>

            {cardStudyPhase === 'table' ? (
              <div className="stack-md">
                {tableStrokeItem && (
                  <KanjiStrokeViewer
                    item={tableStrokeItem}
                    onClose={() => setTableStrokeItem(null)}
                  />
                )}

                <div className="toc-list">
                  {cards.map((card, idx) => {
                    const saved = Boolean(progress.srsDeck[card.id]);
                    const rowKey = `tbl-${card.id}`;
                    return (
                      <article key={card.id} className="toc-row">
                        <div className="mono-folio kicker pt-xs">
                          {String(idx + 1).padStart(2, '0')}
                        </div>
                        <div className="stack-xs">
                          <div className="row-wrap">
                            <strong className="jp-serif dict-headword">{card.headword}</strong>
                            {card.sinoViet && <span className="sino-tag">[{card.sinoViet}]</span>}
                            {card.pos && <span className="kicker">{card.pos}</span>}
                          </div>
                          <PitchDiagram reading={card.reading} downstep={card.pitchAccent} variant="tier" />
                          <div className="font-semibold text-sm">{card.meaningVi}</div>
                          {card.kanjiBreakdown && card.kanjiBreakdown.length > 0 && (
                            <div className="row-wrap">
                              {card.kanjiBreakdown.map((kb) => (
                                <button
                                  key={`${card.id}-kb-${kb.kanji}`}
                                  type="button"
                                  className="link-action text-xs"
                                  onClick={() =>
                                    setTableStrokeItem((prev) =>
                                      prev?.kanji === kb.kanji ? null : kb
                                    )
                                  }
                                >
                                  筆順 {kb.kanji} [{kb.sinoViet} · {kb.strokes} nét]
                                </button>
                              ))}
                            </div>
                          )}
                          <div className="jp-serif jp-ruby example-ruby-line">
                            <RubyText markup={card.exampleRubyHtml} knownBases={knownBases} />
                          </div>
                          <button
                            type="button"
                            className={`vi-meaning-toggle text-xs ${
                              blurVi && !revealedViKeys[rowKey] ? 'is-blurred-vi' : ''
                            }`}
                            onClick={() => blurVi && toggleRevealViKey(rowKey)}
                          >
                            {card.exampleVi}
                          </button>
                        </div>

                        <div className="row-wrap">
                          <button
                            type="button"
                            className="btn btn-sm"
                            aria-label={`Nghe ${card.headword}`}
                            onClick={() => playAudio(card.headword)}
                          >
                            <IconVolume size={13} />
                          </button>
                          <button
                            type="button"
                            className={`btn btn-sm ${saved ? 'btn-soft' : ''}`}
                            onClick={() => onBookmarkCard(card.id)}
                          >
                            {saved ? 'Đã kẹp' : '+ SRS'}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>

                <div className="row-between ink-top">
                  <span className="text-xs text-muted">
                    Cần đạt từ 80% ({Math.ceil(questions.length * 0.8)}/{questions.length} câu đúng) để đóng ấn 可 và mở khóa học phần tiếp theo trong Chặng.
                  </span>
                  <div className="row-wrap">
                    <button
                      type="button"
                      className="btn"
                      onClick={() => {
                        setCardIndex(0);
                        setCardStudyPhase('recall');
                        setFlipped(false);
                        setRecallInput('');
                        setRecallOutcome(null);
                      }}
                    >
                      Gõ nhẩm từng thẻ trước
                    </button>
                    <button
                      type="button"
                      className="cta-pill-btn"
                      onClick={() => startQuizDirectly(1)}
                    >
                      <span>Vào khảo thí đóng ấn ({questions.length} câu)</span>
                      <span className="cta-arrow-orb" aria-hidden="true">
                        ↗
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="row-between hairline-bottom">
                  <div className="row-wrap">
                    <span className="rubric-tag">{currentCard.pos}</span>
                    {currentCard.sinoViet && (
                      <span className="sino-tag">HÁN VIỆT: {currentCard.sinoViet}</span>
                    )}
                    {currentCardSrs && isSrsLeech(currentCardSrs) && (
                      <span className="leech-tag">Hay nhầm · Quên {currentCardSrs.lapses} lần</span>
                    )}
                  </div>
                  <span className="text-muted text-xs">
                    {cardStudyPhase === 'study'
                      ? 'Đọc kỹ âm đọc, trọng âm và câu mẫu trước khi sang bước tự nhẩm'
                      : 'Ẩn nghĩa để tự nhẩm lại âm đọc trước khi lật mặt sau'}
                  </span>
                </div>

                <div className="row-between pad-y-sm">
              <div className="tango-headword">{currentCard.headword}</div>
              <div className="row-wrap">
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => playAudio(currentCard.headword)}
                >
                  <IconVolume size={14} /> Phát âm <kbd>A</kbd>
                </button>
                <button
                  type="button"
                  className={`btn btn-sm ${progress.srsDeck[currentCard.id] ? 'btn-soft' : ''}`}
                  onClick={() => onBookmarkCard(currentCard.id)}
                >
                  {progress.srsDeck[currentCard.id] ? 'Đã kẹp vào Sổ ôn' : '+ Kẹp vào Sổ ôn'}
                </button>
              </div>
            </div>

            {cardStudyPhase === 'recall' && !flipped ? (
              <div className="row-between hairline-top">
                <span className="text-muted text-sm">
                  Nhẩm lại âm đọc, trọng âm và nghĩa tiếng Việt trước khi mở mặt sau thẻ từ.
                </span>
                <div className="row-wrap">
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => setCardStudyPhase('study')}
                  >
                    Xem lại trang giải nghĩa
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setFlipped(true)}
                  >
                    Mở mặt sau & Gõ nhớ <kbd>Space</kbd>
                  </button>
                </div>
              </div>
            ) : (
              <div className="stack-lg hairline-top">
                <div className="stack-sm">
                  <div className="row-between">
                    <div className="stack-xs">
                      <div className="title-section">{currentCard.meaningVi}</div>
                      <div className="row-wrap">
                        <span className="jp-sans font-semibold">{currentCard.reading}</span>
                        <span className="mono-folio text-xs text-muted">({currentCard.romaji})</span>
                      </div>
                    </div>
                    <PitchDiagram reading={currentCard.reading} downstep={currentCard.pitchAccent} />
                  </div>
                  {currentCard.note && (
                    <div className="text-muted text-sm">
                      {currentCard.note}
                    </div>
                  )}
                </div>

                {currentCard.kanjiBreakdown && currentCard.kanjiBreakdown.length > 0 && (
                  <div className="stack-md">
                    <div className="kanji-breakdown-grid" aria-label="Chiết tự và số nét chữ Hán">
                      {currentCard.kanjiBreakdown.map((kb) => {
                        const isOpen = activeStrokeKanji === kb.kanji;
                        return (
                          <div key={kb.kanji} className="kanji-breakdown-item">
                            <button
                              type="button"
                              className={`genko-box genko-box-btn ${isOpen ? 'active' : ''}`}
                              aria-label={`Xem thứ tự nét viết chữ ${kb.kanji}`}
                              onClick={() =>
                                setActiveStrokeKanji((prev) => (prev === kb.kanji ? null : kb.kanji))
                              }
                            >
                              <span className="kanji-glyph">{kb.kanji}</span>
                            </button>
                            <div className="stack-sm">
                              <div className="row-wrap">
                                <span className="sino-tag">{kb.sinoViet}</span>
                                <span className="mono-folio text-xs text-muted">{kb.strokes} nét</span>
                                <button
                                  type="button"
                                  className="link-action text-xs"
                                  onClick={() =>
                                    setActiveStrokeKanji((prev) => (prev === kb.kanji ? null : kb.kanji))
                                  }
                                >
                                  {isOpen ? 'Ẩn nét viết' : '筆順 · Xem nét viết'}
                                </button>
                              </div>
                              <div className="text-xs text-muted">{kb.components}</div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {activeStrokeKanji && (
                      (() => {
                        const targetKb = currentCard.kanjiBreakdown?.find(
                          (item) => item.kanji === activeStrokeKanji
                        );
                        return targetKb ? (
                          <KanjiStrokeViewer
                            item={targetKb}
                            onClose={() => setActiveStrokeKanji(null)}
                          />
                        ) : null;
                      })()
                    )}
                  </div>
                )}

                {cardStudyPhase === 'recall' && (
                  <>
                    <form className="stack-sm" onSubmit={handleCheckRecall}>
                      <div className="field">
                        <label htmlFor="lesson-recall-input">
                          Gõ lại cách đọc bằng Hiragana hoặc Romaji trên dòng kẻ mực
                        </label>
                        <div className="recall-input-row">
                          <div className="flex-fill">
                            <input
                              id="lesson-recall-input"
                              className="ink-input jp-sans"
                              type="text"
                              autoComplete="off"
                              autoCapitalize="off"
                              spellCheck={false}
                              autoFocus
                              value={recallInput}
                              onCompositionStart={() => {
                                imeComposingRef.current.composing = true;
                              }}
                              onCompositionEnd={(e) =>
                                applyLiveKanaCompositionEnd(e, imeComposingRef, (val) => {
                                  setRecallInput(val);
                                  setRecallOutcome(null);
                                })
                              }
                              onKeyDown={(e) => guardLiveKanaKeyDown(e, imeComposingRef)}
                              onChange={(e) =>
                                applyLiveKanaChange(e, recallInput, imeComposingRef, (val) => {
                                  setRecallInput(val);
                                  setRecallOutcome(null);
                                })
                              }
                            />
                          </div>
                          <button type="submit" className="btn btn-soft">
                            Đối chiếu
                          </button>
                        </div>
                      </div>
                      {liveRecallRomaji && (
                        <div className="text-muted jp-sans text-xs">
                          Romaji: <strong>{liveRecallRomaji}</strong>
                        </div>
                      )}
                    </form>

                    {recallOutcome?.status === 'nudge' && (
                      <div className="nudge-notice" role="status">{recallOutcome.nudgeMessage}</div>
                    )}

                    {recallOutcome && recallOutcome.status !== 'nudge' && (
                      <div
                        className={`font-semibold ${recallOutcome.correct ? 'text-success' : 'text-danger'}`}
                        role="status"
                        aria-live="polite"
                      >
                        {recallOutcome.correct
                          ? `Chính xác · Bạn gõ: "${recallOutcome.normalizedUser}" (${currentCard.romaji})`
                          : `Chưa khớp · Bạn vừa gõ: "${recallOutcome.normalizedUser}" · Âm đọc chuẩn: ${recallOutcome.normalizedExpected} (${currentCard.romaji})`}
                      </div>
                    )}
                  </>
                )}

                <div className="ruled-callout stack-sm">
                  <div className="row-between">
                    <div className="jp-serif jp-ruby example-ruby-line">
                      <RubyText markup={currentCard.exampleRubyHtml} knownBases={knownBases} />
                    </div>
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => playAudio(currentCard.examplePlain)}
                    >
                      <IconVolume size={13} /> Câu mẫu
                    </button>
                  </div>
                  <button
                    type="button"
                    className={`vi-meaning-toggle ${blurVi && !revealedViKeys[currentCard.id] ? 'is-blurred-vi' : ''}`}
                    onClick={() => blurVi && toggleRevealViKey(currentCard.id)}
                  >
                    {currentCard.exampleVi}
                  </button>
                </div>

                <div className="row-between pt-xs">
                  <div>
                    {cardIndex > 0 && (
                      <button
                        type="button"
                        className="link-action"
                        onClick={() => {
                          setCardIndex(cardIndex - 1);
                          setFlipped(false);
                          setActiveStrokeKanji(null);
                          setRecallInput('');
                          setRecallOutcome(null);
                        }}
                      >
                        ← Tờ thẻ trước
                      </button>
                    )}
                  </div>
                  {cardStudyPhase === 'study' ? (
                    <div className="row-wrap">
                      {cardIndex + 1 < cards.length ? (
                        <button
                          type="button"
                          className="btn btn-primary"
                          onClick={() => {
                            setCardIndex(cardIndex + 1);
                            setActiveStrokeKanji(null);
                          }}
                        >
                          Đã đọc hiểu · Tờ tiếp theo →
                        </button>
                      ) : (
                        <>
                          <button
                            type="button"
                            className="btn btn-soft"
                            onClick={() => {
                              setCardIndex(0);
                              setCardStudyPhase('recall');
                              setFlipped(false);
                              setActiveStrokeKanji(null);
                              setRecallInput('');
                              setRecallOutcome(null);
                            }}
                          >
                            Luyện gõ nhẩm lại từ thẻ 01
                          </button>
                          <button
                            type="button"
                            className="btn btn-primary"
                            onClick={() => startQuizDirectly(1)}
                          >
                            Hoàn tất đọc thẻ · Vào khảo thí →
                          </button>
                        </>
                      )}
                    </div>
                  ) : (
                    <div className="row-wrap">
                      <button type="button" className="btn" onClick={() => advanceCard(false)}>
                        Cần ôn lại
                      </button>
                      <button type="button" className="btn btn-primary" onClick={() => advanceCard(true)}>
                        {cardIndex + 1 < cards.length ? 'Đã thuộc · Tờ tiếp theo' : 'Hoàn tất sổ thẻ · Vào khảo thí'}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
              </>
            )}
          </section>
        )}

        {mode === 'learn' && lesson && lesson.grammar && (
          <article className="paper-sheet stack-xl">
            <header className="stack-sm section-divider-bottom">
              <div className="row-between">
                <span className="kicker">文法解説 · CHUYÊN ĐỀ NGỮ PHÁP</span>
                <button
                  type="button"
                  className={`btn btn-sm ${progress.srsDeck[`grammar-${lesson.id}`] ? 'btn-soft' : ''}`}
                  onClick={() =>
                    onBookmarkCard(`grammar-${lesson.id}`, {
                      headword: lesson.title.slice(0, 115),
                      reading: (lesson.grammar?.structure[0] ?? lesson.title).slice(0, 150),
                      meaningVi: (lesson.grammar?.coreMeaning ?? lesson.summary).slice(0, 290),
                      examplePlain: (lesson.grammar?.examples[0]
                        ? `${lesson.grammar.examples[0].plainJp} (${lesson.grammar.examples[0].vi})`
                        : ''
                      ).slice(0, 390),
                    })
                  }
                >
                  {progress.srsDeck[`grammar-${lesson.id}`]
                    ? 'Đã kẹp ngữ pháp vào Sổ ôn'
                    : '+ Kẹp chuyên đề vào Sổ ôn'}
                </button>
              </div>
              <h1 className="title-lesson">{lesson.title}</h1>
              <p className="text-muted prose-measure">
                {lesson.grammar.coreMeaning}
              </p>
            </header>

            <section className="stack-md">
              <h2 className="title-item">Khối công thức kết hợp</h2>
              <div className="formula-blocks-stack">
                {lesson.grammar.structure.map((rule) => {
                  const parts = rule.split(/\s*\+\s*/);
                  return (
                    <div key={rule} className="formula-blocks-bar">
                      {parts.map((part, pIdx) => (
                        <span key={`${rule}-${pIdx}`} className="formula-part-wrap">
                          {pIdx > 0 && <span className="formula-op">+</span>}
                          <span
                            className={`formula-chip ${
                              pIdx === parts.length - 1 ? 'tone-coral' : 'tone-indigo'
                            }`}
                          >
                            {part}
                          </span>
                        </span>
                      ))}
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="stack-md">
              <h2 className="title-item">Câu văn mẫu theo ngữ cảnh</h2>
              <div className="stack-lg">
                {lesson.grammar.examples.map((ex, exIdx) => {
                  const exKey = `ex-${exIdx}`;
                  return (
                    <div key={ex.plainJp} className="ruled-callout stack-sm">
                      <div className="row-between">
                        <div className="jp-serif jp-ruby example-ruby-line">
                          <RubyText markup={ex.rubyHtml} knownBases={knownBases} />
                        </div>
                        <button
                          type="button"
                          className="btn btn-sm"
                          onClick={() => playAudio(ex.plainJp)}
                        >
                          <IconVolume size={13} /> Nghe
                        </button>
                      </div>
                      <button
                        type="button"
                        className={`vi-meaning-toggle font-semibold ${
                          blurVi && !revealedViKeys[exKey] ? 'is-blurred-vi' : ''
                        }`}
                        onClick={() => blurVi && toggleRevealViKey(exKey)}
                      >
                        {ex.vi}
                      </button>
                      <div className="text-muted text-sm">
                        Chú giải: {ex.analysis}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {lesson.grammar.patternCatalog && lesson.grammar.patternCatalog.length > 0 && (
              <section className="stack-md">
                <h2 className="title-item">
                  Danh mục {lesson.grammar.patternCatalog.length} mẫu câu chuẩn JLPT trong chương
                </h2>
                <div className="grammar-catalog-grid">
                  {lesson.grammar.patternCatalog.map((pat, pIdx) => {
                    const patCardId = `grammar-${lesson.level}-${pat.id}`;
                    const patSaved = Boolean(progress.srsDeck[patCardId]);
                    const patKey = `pat-${pat.id}`;
                    return (
                      <div key={pat.id} className="grammar-pattern-card stack-xs">
                        <div className="row-between">
                          <div className="formula-blocks-bar">
                            <span className="mono-folio text-xs text-muted">
                              {String(pIdx + 1).padStart(2, '0')}
                            </span>
                            <span className="formula-chip tone-indigo">{pat.connection}</span>
                            <span className="formula-op">→</span>
                            <span className="formula-chip tone-coral">{pat.patternJp}</span>
                          </div>
                          <div className="row-wrap">
                            <button
                              type="button"
                              className="btn btn-sm"
                              onClick={() => playAudio(pat.examplePlain)}
                            >
                              <IconVolume size={13} /> Nghe
                            </button>
                            <button
                              type="button"
                              className={`btn btn-sm ${patSaved ? 'btn-soft' : ''}`}
                              onClick={() =>
                                onBookmarkCard(patCardId, {
                                  headword: pat.patternJp.slice(0, 115),
                                  reading: pat.connection.slice(0, 150),
                                  meaningVi: pat.meaningVi.slice(0, 290),
                                  examplePlain: `${pat.examplePlain} (${pat.exampleVi})`.slice(0, 390),
                                })
                              }
                            >
                              {patSaved ? 'Đã kẹp SRS' : '+ Kẹp SRS'}
                            </button>
                          </div>
                        </div>
                        <div className="font-semibold text-sm">{pat.meaningVi}</div>
                        <div className="jp-serif jp-ruby example-ruby-line">
                          <RubyText markup={pat.exampleRubyHtml} knownBases={knownBases} />
                        </div>
                        <button
                          type="button"
                          className={`vi-meaning-toggle text-xs ${
                            blurVi && !revealedViKeys[patKey] ? 'is-blurred-vi' : ''
                          }`}
                          onClick={() => blurVi && toggleRevealViKey(patKey)}
                        >
                          {pat.exampleVi}
                        </button>
                        {pat.nuanceNoteVi && (
                          <div className="text-xs text-muted ruled-callout">
                            <strong>Phân biệt &amp; lưu ý dùng:</strong> {pat.nuanceNoteVi}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {lesson.grammar.nuanceComparisons && lesson.grammar.nuanceComparisons.length > 0 && (
              <section className="stack-md">
                <h2 className="title-item">四、 類義表現の使い分け · Phân biệt chuyên sâu các mẫu dễ nhầm</h2>
                <div className="stack-md">
                  {lesson.grammar.nuanceComparisons.map((nc) => (
                    <div key={nc.pairTitle} className="ruled-callout stack-xs">
                      <div className="font-semibold jp-sans">{nc.pairTitle}</div>
                      <div className="text-sm">{nc.ruleVi}</div>
                      <div className="jp-serif text-sm font-semibold">{nc.contrastJp}</div>
                      <div className="text-xs text-muted">{nc.contrastVi}</div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section className="stack-sm">
              <h2 className="title-item">
                {lesson.grammar.nuanceComparisons && lesson.grammar.nuanceComparisons.length > 0
                  ? '五、 Lỗi sai thường gặp trong phòng thi'
                  : '三、 Lỗi sai thường gặp'}
              </h2>
              <ul className="bullet-list stack-sm">
                {lesson.grammar.commonMistakes.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </section>

            <footer className="row-between ink-top">
              <div>
                <div className="title-item">Chuyển sang phần khảo thí</div>
                <div className="text-muted text-sm">
                  Bao gồm cả trắc nghiệm ngữ cảnh và câu điền khuyết gõ trực tiếp cấu trúc tiếng Nhật.
                </div>
              </div>
              <div className="row-wrap">
                <button type="button" className="btn btn-primary" onClick={() => startQuizDirectly(1)}>
                  Vào khảo thí đóng ấn (可 · 良 · 極) →
                </button>
              </div>
            </footer>
          </article>
        )}

        {mode === 'learn' && lesson && lesson.reading && (
          <article className="paper-sheet stack-xl">
            <header className="stack-sm section-divider-bottom">
              <span className="kicker">読解本文 · TRANG ĐỌC HIỂU NGUYÊN BẢN</span>
              <h1 className="title-lesson">{lesson.reading.title}</h1>
              <p className="text-muted prose-measure text-sm">
                {lesson.reading.contextNote}
              </p>
            </header>

            {activeGloss && (
              <aside className="ruled-callout stack-sm" aria-label="Chú giải từ tại dòng đang chọn">
                <div className="row-between">
                  <div className="stack-xs">
                    <div className="row-wrap">
                      <span className="kicker">傍注 · CHÚ GIẢI TẠI DÒNG</span>
                      <strong className="jp-serif dict-headword">{activeGloss.term}</strong>
                      {activeGloss.sinoViet && (
                        <span className="sino-tag">[{activeGloss.sinoViet}]</span>
                      )}
                    </div>
                    <PitchDiagram
                      reading={activeGloss.reading}
                      downstep={activeGloss.pitchAccent}
                      variant="tier"
                    />
                  </div>
                  <button
                    type="button"
                    className="link-action"
                    onClick={() => setActiveGloss(null)}
                  >
                    Đóng chú giải
                  </button>
                </div>
                <div className="row-between">
                  <span className="font-semibold">{activeGloss.meaningVi}</span>
                  <div className="row-wrap">
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => playAudio(activeGloss.term)}
                    >
                      <IconVolume size={13} /> Phát âm
                    </button>
                    <button
                      type="button"
                      className="btn btn-soft btn-sm"
                      onClick={() =>
                        onBookmarkCard(`${lesson.id}-${activeGloss.term}`, {
                          headword: activeGloss.term,
                          reading: activeGloss.reading,
                          meaningVi: activeGloss.meaningVi,
                          examplePlain: lesson.reading
                            ? extractReadingContextSentence(
                                lesson.reading.paragraphsRubyHtml,
                                activeGloss.term,
                                activeGloss.reading
                              )
                            : '',
                        })
                      }
                    >
                      {progress.srsDeck[`${lesson.id}-${activeGloss.term}`]
                        ? 'Đã kẹp trong Sổ ôn'
                        : '+ Kẹp vào Sổ ôn'}
                    </button>
                  </div>
                </div>
              </aside>
            )}

            <div className="stack-lg reading-column">
              {lesson.reading.paragraphsRubyHtml.map((para, idx) => (
                <p key={idx} className="jp-serif jp-ruby reading-paragraph">
                  <RubyText
                    markup={para}
                    knownBases={knownBases}
                    glossary={lesson.reading?.keyTerms}
                    activeTerm={activeGloss?.term ?? null}
                    onSelectTerm={(kt) =>
                      setActiveGloss((prev) => (prev?.term === kt.term ? null : kt))
                    }
                  />
                </p>
              ))}
            </div>

            <section className="stack-sm">
              <h2 className="title-item">Bảng từ khóa trọng tâm trong văn bản</h2>
              <div className="toc-list">
                {lesson.reading.keyTerms.map((kt) => {
                  const customId = `${lesson.id}-${kt.term}`;
                  const saved = Boolean(progress.srsDeck[customId]);
                  return (
                    <div key={kt.term} className="row-between ruled-list-row">
                      <div className="stack-xs">
                        <div className="row-wrap">
                          <strong className="jp-serif dict-headword">{kt.term}</strong>
                          {kt.sinoViet && <span className="sino-tag">[{kt.sinoViet}]</span>}
                          <span>· {kt.meaningVi}</span>
                        </div>
                        <PitchDiagram reading={kt.reading} downstep={kt.pitchAccent} variant="tier" />
                      </div>
                      <div className="row-wrap">
                        <button
                          type="button"
                          className="btn btn-sm"
                          onClick={() => playAudio(kt.term)}
                        >
                          <IconVolume size={13} />
                        </button>
                        <button
                          type="button"
                          className="link-action"
                          onClick={() =>
                            onBookmarkCard(customId, {
                              headword: kt.term,
                              reading: kt.reading,
                              meaningVi: kt.meaningVi,
                              examplePlain: lesson.reading
                                ? extractReadingContextSentence(
                                    lesson.reading.paragraphsRubyHtml,
                                    kt.term,
                                    kt.reading
                                  )
                                : '',
                            })
                          }
                        >
                          {saved ? 'Đã kẹp Sổ ôn' : '+ Kẹp Sổ ôn'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <footer className="row-between ink-top">
              <div>
                <div className="title-item">Khảo thí đọc hiểu văn bản</div>
                <div className="text-muted text-sm">
                  Đối chiếu luận điểm và chi tiết thông tin vừa đọc.
                </div>
              </div>
              <button type="button" className="btn btn-primary" onClick={() => startQuizDirectly(1)}>
                Mở Câu hỏi 01 →
              </button>
            </footer>
          </article>
        )}

        {mode === 'learn' && lesson && lesson.listening && (
          <article className="paper-sheet stack-xl">
            <header className="stack-sm section-divider-bottom">
              <span className="kicker">聴解演習 · CHUYÊN ĐỀ LUYỆN NGHE HIỂU HỘI THOẠI JLPT</span>
              <h1 className="title-lesson">{lesson.listening.title}</h1>
              <p className="text-muted prose-measure text-sm">
                Bối cảnh: {lesson.listening.situationVi}
              </p>
              <div className="ruled-callout stack-sm">
                <span className="kicker">課題 · CÂU HỎI ĐỊNH HƯỚNG TRƯỚC KHI NGHE (BĂNG MP3 2 GIỌNG NAM - NỮ CHUẨN NHẬT + KỊCH BẢN 台本)</span>
                <div className="font-semibold">{lesson.listening.questionPromptVi}</div>
              </div>
            </header>

            <section className="stack-md" aria-label="Bảng điều khiển băng hội thoại">
              <div className="row-between">
                <div className="row-wrap">
                  {playingTurnIdx === null ? (
                    <button type="button" className="btn btn-primary" onClick={playFullDialogue}>
                      <IconVolume size={15} /> Phát trọn đoạn hội thoại
                    </button>
                  ) : (
                    <button type="button" className="btn btn-soft" onClick={stopDialoguePlayback}>
                      Dừng phát (Đang đọc lượt {playingTurnIdx + 1})
                    </button>
                  )}

                  <button
                    type="button"
                    className={`btn btn-sm ${listenRate === 0.8 ? 'btn-soft' : ''}`}
                    onClick={() => setListenRate(0.8)}
                  >
                    Tốc độ 0.8x (Chậm rõ)
                  </button>
                  <button
                    type="button"
                    className={`btn btn-sm ${listenRate === 1.0 ? 'btn-soft' : ''}`}
                    onClick={() => setListenRate(1.0)}
                  >
                    1.0x (Tự nhiên)
                  </button>
                </div>

                <button
                  type="button"
                  className={`btn btn-sm ${transcriptVisible ? 'btn-soft' : ''}`}
                  onClick={() => setTranscriptVisible((v) => !v)}
                >
                  {transcriptVisible ? '台本 · Ẩn kịch bản chữ Nhật' : '台本 · Mở kịch bản & dịch nghĩa'}
                </button>
              </div>
              {isOffline && (
                <div className="text-xs text-muted" role="status">
                  Thiết bị đang ngoại tuyến: các băng đã nghe sẽ phát từ bộ nhớ đệm; nếu băng bài này chưa kịp lưu sẵn, hãy bấm "台本 · Mở kịch bản & dịch nghĩa" để đọc hội thoại.
                </div>
              )}
            </section>

            {activeGloss && (
              <aside className="ruled-callout stack-sm" aria-label="Chú giải từ vựng hội thoại">
                <div className="row-between">
                  <div className="stack-xs">
                    <div className="row-wrap">
                      <span className="kicker">傍注 · CHÚ GIẢI TẠI DÒNG</span>
                      <strong className="jp-serif dict-headword">{activeGloss.term}</strong>
                      {activeGloss.sinoViet && (
                        <span className="sino-tag">[{activeGloss.sinoViet}]</span>
                      )}
                    </div>
                    <PitchDiagram
                      reading={activeGloss.reading}
                      downstep={activeGloss.pitchAccent}
                      variant="tier"
                    />
                  </div>
                  <button type="button" className="link-action" onClick={() => setActiveGloss(null)}>
                    Đóng
                  </button>
                </div>
                <div className="row-between">
                  <span className="font-semibold">{activeGloss.meaningVi}</span>
                  <button
                    type="button"
                    className="btn btn-soft btn-sm"
                    onClick={() =>
                      onBookmarkCard(`${lesson.id}-${activeGloss.term}`, {
                        headword: activeGloss.term,
                        reading: activeGloss.reading,
                        meaningVi: activeGloss.meaningVi,
                        examplePlain: lesson.listening
                          ? extractListeningContextSentence(
                              lesson.listening.lines,
                              activeGloss.term,
                              activeGloss.reading
                            )
                          : '',
                      })
                    }
                  >
                    {progress.srsDeck[`${lesson.id}-${activeGloss.term}`]
                      ? 'Đã kẹp Sổ ôn'
                      : '+ Kẹp vào Sổ ôn'}
                  </button>
                </div>
              </aside>
            )}

            <section className="dialogue-chat-stream" aria-label="Hội thoại đối đáp hai nhân vật">
              {lesson.listening.lines.map((line, idx) => {
                const isSpeaking = playingTurnIdx === idx;
                const isRoleB = line.role === 'B';
                const lineKey = `listen-${idx}`;
                return (
                  <div
                    key={`${lesson.id}-line-${idx}`}
                    className={`chat-bubble-row ${isRoleB ? 'is-right' : 'is-left'} ${
                      isSpeaking ? 'is-speaking' : ''
                    }`}
                  >
                    <span className={`chat-avatar-pill ${isRoleB ? 'tone-coral' : 'tone-indigo'}`}>
                      {line.speaker.split(/\s*\(/)[0]}
                    </span>

                    <div className={`chat-bubble-box ${isRoleB ? 'role-b' : 'role-a'}`}>
                      <div className="row-between">
                        <span className="kicker">{line.speaker}</span>
                        <button
                          type="button"
                          className="link-action text-xs"
                          onClick={() => playSingleTurn(idx)}
                        >
                          <IconVolume size={12} /> Nghe câu {idx + 1}
                        </button>
                      </div>

                      {transcriptVisible ? (
                        <div className="stack-xs">
                          <div className="jp-serif jp-ruby example-ruby-line">
                            <RubyText
                              markup={line.rubyHtml}
                              knownBases={knownBases}
                              glossary={lesson.listening?.keyTerms}
                              activeTerm={activeGloss?.term ?? null}
                              onSelectTerm={(kt) =>
                                setActiveGloss((prev) => (prev?.term === kt.term ? null : kt))
                              }
                            />
                          </div>
                          <button
                            type="button"
                            className={`vi-meaning-toggle text-sm ${
                              blurVi && !revealedViKeys[lineKey] ? 'is-blurred-vi' : ''
                            }`}
                            onClick={() => blurVi && toggleRevealViKey(lineKey)}
                          >
                            {line.vi}
                          </button>
                        </div>
                      ) : (
                        <div className="dialogue-blind-mask">
                          <span className="mono-folio text-xs text-muted">
                            {isSpeaking
                              ? 'Đang phát âm thanh lượt thoại này...'
                              : 'Chữ Nhật đang ẩn để luyện tai · Bấm "Mở kịch bản" ở trên khi muốn đối chiếu.'}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </section>

            <section className="stack-sm">
              <h2 className="title-item">Từ khóa trọng tâm trong đoạn băng</h2>
              <div className="toc-list">
                {lesson.listening.keyTerms.map((kt) => {
                  const customId = `${lesson.id}-${kt.term}`;
                  const saved = Boolean(progress.srsDeck[customId]);
                  return (
                    <div key={kt.term} className="row-between ruled-list-row">
                      <div className="stack-xs">
                        <div className="row-wrap">
                          <strong className="jp-serif dict-headword">{kt.term}</strong>
                          {kt.sinoViet && <span className="sino-tag">[{kt.sinoViet}]</span>}
                          <span>· {kt.meaningVi}</span>
                        </div>
                        <PitchDiagram reading={kt.reading} downstep={kt.pitchAccent} variant="tier" />
                      </div>
                      <div className="row-wrap">
                        <button
                          type="button"
                          className="btn btn-sm"
                          onClick={() => playAudio(kt.term)}
                        >
                          <IconVolume size={13} />
                        </button>
                        <button
                          type="button"
                          className="link-action"
                          onClick={() =>
                            onBookmarkCard(customId, {
                              headword: kt.term,
                              reading: kt.reading,
                              meaningVi: kt.meaningVi,
                              examplePlain: lesson.listening
                                ? extractListeningContextSentence(
                                    lesson.listening.lines,
                                    kt.term,
                                    kt.reading
                                  )
                                : '',
                            })
                          }
                        >
                          {saved ? 'Đã kẹp Sổ ôn' : '+ Kẹp Sổ ôn'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <footer className="row-between ink-top">
              <div>
                <div className="title-item">Khảo thí nghe hiểu</div>
                <div className="text-muted text-sm">
                  Trả lời câu hỏi tình huống dựa trên nội dung đoạn hội thoại vừa nghe.
                </div>
              </div>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  stopDialoguePlayback();
                  startQuizDirectly(1);
                }}
              >
                Vào khảo thí nghe →
              </button>
            </footer>
          </article>
        )}

        {mode === 'quiz' && !quizFinished && currentQuestion && (
          <section className="paper-sheet stack-lg">
            <div className="row-between hairline-bottom">
              <div className="row-wrap">
                <span className="rubric-tag">
                  {placementTest
                    ? `KHẢO THÍ NHẢY CÓC ${placementTest.level.toUpperCase()}`
                    : 'KHẢO THÍ ĐÓNG ẤN CHƯƠNG (可 · 良 · 極)'}
                </span>
                {isClozeQuestion && (
                  <span className="sino-tag">ĐIỀN KHUYẾT GÕ CHỦ ĐỘNG</span>
                )}
              </div>
              <span className="mono-folio kicker">
                CÂU {String(qIndex + 1).padStart(2, '0')} / {String(questions.length).padStart(2, '0')}
              </span>
            </div>

            <h2 className="title-section jp-sans">{currentQuestion.prompt}</h2>

            {isClozeQuestion ? (
              <form className="stack-md" onSubmit={handleSubmitCloze}>
                {currentQuestion.clozeHint && (
                  <div className="text-muted text-sm">Gợi ý: {currentQuestion.clozeHint}</div>
                )}
                <div className="field">
                  <label htmlFor="quiz-cloze-input">
                    Gõ trực tiếp đáp án tiếng Nhật bằng Hiragana hoặc Romaji
                  </label>
                  <div className="recall-input-row">
                    <div className="flex-fill">
                      <input
                        id="quiz-cloze-input"
                        className="ink-input jp-sans"
                        type="text"
                        autoComplete="off"
                        autoCapitalize="off"
                        spellCheck={false}
                        autoFocus
                        disabled={quizQuestionAnswered}
                        value={clozeInput}
                        onCompositionStart={() => {
                          imeComposingRef.current.composing = true;
                        }}
                        onCompositionEnd={(e) =>
                          applyLiveKanaCompositionEnd(e, imeComposingRef, (val) => {
                            setClozeInput(val);
                            if (clozeOutcome?.status === 'nudge') {
                              setClozeOutcome(null);
                            }
                          })
                        }
                        onKeyDown={(e) => guardLiveKanaKeyDown(e, imeComposingRef)}
                        onChange={(e) =>
                          applyLiveKanaChange(e, clozeInput, imeComposingRef, (val) => {
                            setClozeInput(val);
                            if (clozeOutcome?.status === 'nudge') {
                              setClozeOutcome(null);
                            }
                          })
                        }
                      />
                    </div>
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={quizQuestionAnswered}
                    >
                      Nộp đáp án
                    </button>
                  </div>
                </div>
                {liveClozeRomaji && !quizQuestionAnswered && (
                  <div className="text-muted jp-sans text-xs">
                    Romaji: <strong>{liveClozeRomaji}</strong>
                  </div>
                )}
              </form>
            ) : (
              <div className="stack-sm" role="group" aria-label="Các phương án trả lời">
                {shuffledMcView.options.map((opt, idx) => {
                  let cls = 'quiz-option jp-sans';
                  if (selectedOption !== null) {
                    if (idx === shuffledMcView.correctShuffledIndex) cls += ' correct';
                    else if (idx === selectedOption) cls += ' wrong';
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      className={cls}
                      aria-pressed={selectedOption === idx}
                      disabled={selectedOption !== null}
                      onClick={() => handleSelectQuizOption(idx)}
                    >
                      <strong className="mono-folio mr-xs">
                        {String.fromCharCode(65 + idx)}.
                      </strong>
                      {opt}
                    </button>
                  );
                })}
              </div>
            )}

            <div role="status" aria-live="polite" aria-atomic="true">
              {isClozeQuestion && clozeOutcome?.status === 'nudge' && !quizQuestionAnswered && (
                <div className="nudge-notice">{clozeOutcome.nudgeMessage}</div>
              )}
              {quizQuestionAnswered && (
                <div className="ruled-callout stack-sm">
                  <strong className={quizQuestionWasRight ? 'text-success' : 'text-danger'}>
                    {quizQuestionWasRight
                      ? 'Chính xác'
                      : isClozeQuestion
                        ? `Chưa chính xác · Đáp án chuẩn: ${currentQuestion.clozeAnswer}`
                        : 'Chưa chính xác'}
                  </strong>
                  <p className="prose-measure text-sm">{currentQuestion.explanation}</p>
                  <div className="row-between pt-xs">
                    <span />
                    <button type="button" className="btn btn-primary" onClick={handleNextQuestion}>
                      {qIndex + 1 < questions.length ? 'Câu tiếp theo →' : 'Tổng kết kết quả'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {mode === 'quiz' && quizFinished && (
          <section className="paper-sheet stack-lg">
            {(() => {
              const scorePercent = Math.round((correctCount / Math.max(1, questions.length)) * 100);
              if (placementTest) {
                const passed = scorePercent >= placementTest.passThresholdPercent;
                return (
                  <div className="row-between">
                    <div className="stack-sm">
                      <span className="kicker">PHIẾU KẾT QUẢ VƯỢT CẤP</span>
                      <h2 className="title-section">
                        Đúng {correctCount} / {questions.length} câu ({scorePercent}%)
                      </h2>
                      <p className="text-muted prose-narrow">
                        {passed
                          ? `Đã mở khóa toàn bộ quyển ${placementTest.level.toUpperCase()} và ghi nhận điểm thưởng vào Nhành mực tích lũy.`
                          : `Cần đạt từ ${placementTest.passThresholdPercent}% để mở khóa vượt cấp. Xem bảng đối chiếu các câu bên dưới trước khi thử sức lại.`}
                      </p>
                    </div>
                    <HankoSeal stars={passed ? 3 : 0} animate={passed} />
                  </div>
                );
              }
              const evalRes = evaluateQuizStars(correctCount, Math.max(1, questions.length), quizTier);
              return (
                <div className="row-between">
                  <div className="stack-sm">
                    <span className="kicker">PHIẾU ĐÓNG ẤN HOÀN THÀNH</span>
                    <h2 className="title-section">
                      Đúng {correctCount} / {questions.length} câu ({evalRes.scorePercent}%) ·{' '}
                      {SEAL_GRADE_SUMMARY[evalRes.earnedStars]}
                    </h2>
                    <p className="text-muted prose-narrow">
                      {evalRes.passed
                        ? 'Bài học đã tự động ghi nhận bậc ấn cao nhất đạt được vào mục lục quyển và điểm danh ngày học hôm nay.'
                        : 'Chưa đủ số câu đúng tối thiểu để đóng ấn mở khóa. Xem bảng chữa chi tiết bên dưới rồi khảo thí lại.'}
                    </p>
                  </div>
                  <HankoSeal stars={evalRes.earnedStars} animate={evalRes.passed} />
                </div>
              );
            })()}

            {quizHistory.length > 0 && (
              <div className="stack-md hairline-top">
                <div className="row-between">
                  <span className="kicker">正誤対照 · BẢNG CHỮA CHI TIẾT ({quizHistory.length} CÂU)</span>
                  <div className="row-wrap">
                    <span className="mono-folio text-xs text-muted">
                      Đúng {quizHistory.filter((item) => item.correct).length} · Sai{' '}
                      {quizHistory.filter((item) => !item.correct).length}
                    </span>
                    {onAddCustomCards &&
                      quizHistory.some((item) => !item.correct) &&
                      (() => {
                        const missed = quizHistory.filter((item) => !item.correct);
                        const allSaved = missed.every(
                          (item) => Boolean(progress.srsDeck[`quiz-miss-${item.question.id}`])
                        );
                        return (
                          <button
                            type="button"
                            className="btn btn-soft btn-sm"
                            disabled={allSaved}
                            onClick={() => {
                              const nowIso = new Date().toISOString();
                              const cardsToSave: CustomSrsCard[] = missed.map((item) => ({
                                id: `quiz-miss-${item.question.id}`.slice(0, 78),
                                headword: item.question.prompt.slice(0, 115),
                                reading: item.correctAnswerLabel.slice(0, 150),
                                meaningVi: item.question.explanation.slice(0, 290),
                                examplePlain: `Bạn từng chọn: ${item.userAnswerLabel}`.slice(0, 390),
                                createdAt: nowIso,
                              }));
                              onAddCustomCards(cardsToSave);
                            }}
                          >
                            {allSaved
                              ? 'Đã kẹp câu sai vào Sổ ôn'
                              : `+ Kẹp ${missed.length} câu làm sai vào Sổ ôn SRS`}
                          </button>
                        );
                      })()}
                  </div>
                </div>
                <div className="toc-list">
                  {quizHistory.map((item, idx) => (
                    <div key={`${item.question.id}-${idx}`} className="ruled-list-row stack-xs">
                      <div className="row-between">
                        <strong className="jp-sans">
                          Câu {String(idx + 1).padStart(2, '0')}: {item.question.prompt}
                        </strong>
                        <span className={`font-semibold text-xs ${item.correct ? 'text-success' : 'text-danger'}`}>
                          {item.correct ? 'Đúng' : 'Chưa đúng'}
                        </span>
                      </div>
                      <div className="row-wrap text-sm">
                        <span>
                          Bạn chọn / gõ:{' '}
                          <strong className={`jp-sans ${item.correct ? 'text-success' : 'text-danger'}`}>
                            {item.userAnswerLabel}
                          </strong>
                        </span>
                        {!item.correct && (
                          <span>
                            · Đáp án chuẩn:{' '}
                            <strong className="jp-sans text-success">{item.correctAnswerLabel}</strong>
                          </span>
                        )}
                      </div>
                      <div className="text-muted text-xs">{item.question.explanation}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="row-wrap hairline-top">
              {lesson &&
                nextOutline &&
                onOpenNextOutline &&
                evaluateQuizStars(correctCount, Math.max(1, questions.length), quizTier).passed && (
                  <button
                    type="button"
                    className="cta-pill-btn"
                    onClick={() => onOpenNextOutline(nextOutline)}
                  >
                    <span>Học phần kế tiếp →</span>
                    <span className="cta-arrow-orb" aria-hidden="true">
                      ↗
                    </span>
                  </button>
                )}
              <button type="button" className="btn btn-primary" onClick={onExit}>
                Về Bản đồ Đảo
              </button>
              {lesson && (
                <button type="button" className="btn" onClick={switchToLearn}>
                  Xem lại bài học
                </button>
              )}
              <button type="button" className="btn" onClick={() => startQuizDirectly(1)}>
                {lesson &&
                evaluateQuizStars(correctCount, Math.max(1, questions.length), quizTier).earnedStars < 3
                  ? 'Khảo thí lại để đạt ấn 極 (100%)'
                  : 'Khảo thí lại (đảo đề)'}
              </button>
            </div>
          </section>
        )}
    </div>
  );
}
