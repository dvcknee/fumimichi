import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { loadConjugationBankModule } from '../../content/index';
import {
  checkConjugationAnswer,
  CONJUGATION_FORMS,
  conjugateWord,
  evaluatePairTrapAttempt,
  getApplicableForms,
  getKataTierSpec,
  KATA_TIER_SPECS,
  KIND_LABELS,
  matchesPosFilter,
  type ConjugatableWord,
  type ConjugationFormMeta,
  type ConjugationPosFilter,
  type ConjugationResult,
  type ConjugationTierFilter,
  type PairTrapCategory,
  type VerbPairTrapChallenge,
} from '../../domain/conjugation';
import {
  finalizeLiveKanaInput,
  hiraganaToRomaji,
  romajiToHiragana,
} from '../../domain/romaji';
import type {
  CustomSrsCard,
  DojoKataRecord,
  DojoKataTierId,
  UserProgressState,
} from '../../domain/types';
import {
  applyLiveKanaChange,
  applyLiveKanaCompositionEnd,
  createLiveKanaImeState,
  formatClock,
  guardLiveKanaKeyDown,
  useJapaneseVoice,
  type LiveKanaImeState,
} from '../utils';
import { IconVolume } from './Icons';

interface ConjugationViewProps {
  progress?: UserProgressState;
  onBackHome: () => void;
  onAddCustomCards?: (cards: CustomSrsCard[]) => void;
  onRecordStudyActivity?: () => void;
  onCompleteDojoKata?: (tierId: DojoKataTierId, record: DojoKataRecord) => void;
}

type DojoMode = 'free' | 'kata' | 'pairs' | 'table';
type PairFilter = 'all' | PairTrapCategory;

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

const TIER_BADGES: Record<ConjugationFormMeta['tier'], string> = {
  n5: 'N5',
  n4: 'N4',
  n3_n2: 'N3 · N2',
};

const SEAL_CHARS: Record<0 | 1 | 2 | 3, '未' | '可' | '良' | '極'> = {
  0: '未',
  1: '可',
  2: '良',
  3: '極',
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

function buildCustomCardFromPairChallenge(
  challenge: VerbPairTrapChallenge,
  targetWord: ConjugatableWord,
  partnerWord: ConjugatableWord,
  targetExpected: ConjugationResult,
  nowIso: string
): CustomSrsCard {
  const formMeta = CONJUGATION_FORMS.find((f) => f.id === challenge.targetForm)!;
  return {
    id: `conj-pair-${challenge.id}`,
    headword: `${targetWord.kanji} vs ${partnerWord.kanji} [${formMeta.labelJp}]`,
    reading: targetExpected.hiraganaForm,
    meaningVi: `${targetExpected.kanjiForm} · ${challenge.sentenceVi}`,
    examplePlain: `${challenge.sentenceBeforeBlankJp}${targetExpected.kanjiForm}${challenge.sentenceAfterBlankJp}`,
    createdAt: nowIso,
  };
}

function evaluateKataSeal(correctCount: number, total: number): {
  sealNum: 0 | 1 | 2 | 3;
  sealChar: '極' | '良' | '可' | '未';
  accuracyPercent: number;
  verdictVi: string;
  passed: boolean;
} {
  const accuracyPercent = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  if (accuracyPercent === 100) {
    return {
      sealNum: 3,
      sealChar: '極',
      accuracyPercent,
      verdictVi: 'Tinh thông tuyệt đối (100% · Ấn 極)',
      passed: true,
    };
  }
  if (accuracyPercent >= 85) {
    return {
      sealNum: 2,
      sealChar: '良',
      accuracyPercent,
      verdictVi: 'Phản xạ vững vàng (Đạt chuẩn Khá · Ấn 良)',
      passed: true,
    };
  }
  if (accuracyPercent >= 80) {
    return {
      sealNum: 1,
      sealChar: '可',
      accuracyPercent,
      verdictVi: 'Đạt chuẩn qua ải (80% · Ấn 可)',
      passed: true,
    };
  }
  return {
    sealNum: 0,
    sealChar: '未',
    accuracyPercent,
    verdictVi: 'Chưa đủ ngưỡng 80% để đóng ấn cấp độ này, hãy ôn lại các câu sai bên dưới',
    passed: false,
  };
}

export function ConjugationView({
  progress,
  onBackHome,
  onAddCustomCards,
  onRecordStudyActivity,
  onCompleteDojoKata,
}: ConjugationViewProps) {
  const [words, setWords] = useState<readonly ConjugatableWord[] | null>(null);
  const [pairChallenges, setPairChallenges] = useState<readonly VerbPairTrapChallenge[]>([]);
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

  // Timed Multi-Tier Kata Challenge (10 / 20 / 30 bouts)
  const [kataTierId, setKataTierId] = useState<DojoKataTierId>('10_bouts');
  const [kataStage, setKataStage] = useState<'brief' | 'running' | 'result'>('brief');
  const [kataQueue, setKataQueue] = useState<ConjugationPrompt[]>([]);
  const [kataIdx, setKataIdx] = useState<number>(0);
  const [kataHistory, setKataHistory] = useState<KataAttemptRecord[]>([]);
  const [kataSecondsLeft, setKataSecondsLeft] = useState<number>(180);
  const [kataElapsedSec, setKataElapsedSec] = useState<number>(0);

  // Contextual Pair-Trap Dojo (Homophone & Transitive/Intransitive)
  const [pairFilter, setPairFilter] = useState<PairFilter>('all');
  const [pairIdx, setPairIdx] = useState<number>(0);
  const [pairInput, setPairInput] = useState<string>('');
  const [pairNudge, setPairNudge] = useState<string | null>(null);
  const [pairResult, setPairResult] = useState<{
    correct: boolean;
    messageVi: string;
    targetWord: ConjugatableWord;
    partnerWord: ConjugatableWord;
    targetExpected: ConjugationResult;
  } | null>(null);
  const [pairCorrectTotal, setPairCorrectTotal] = useState<number>(0);
  const [pairAttemptTotal, setPairAttemptTotal] = useState<number>(0);

  // Paradigm Table Inspector state
  const [inspectQuery, setInspectQuery] = useState<string>('');
  const [inspectWordId, setInspectWordId] = useState<string>('cj-01');

  const [showRuleSheet, setShowRuleSheet] = useState<boolean>(false);
  const [showGroupHint, setShowGroupHint] = useState<boolean>(false);
  const { voiceMissing, playAudio } = useJapaneseVoice();

  const inputRef = useRef<HTMLInputElement | null>(null);
  const pairInputRef = useRef<HTMLInputElement | null>(null);
  const imeComposingRef = useRef<LiveKanaImeState>(createLiveKanaImeState());
  const focusTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (focusTimerRef.current !== null) {
        window.clearTimeout(focusTimerRef.current);
      }
    };
  }, []);

  function scheduleInputFocus(targetRef: { current: HTMLInputElement | null }) {
    if (focusTimerRef.current !== null) {
      window.clearTimeout(focusTimerRef.current);
    }
    focusTimerRef.current = window.setTimeout(() => {
      focusTimerRef.current = null;
      targetRef.current?.focus();
    }, 20);
  }

  useEffect(() => {
    let cancelled = false;
    loadConjugationBankModule().then((mod) => {
      if (!cancelled) {
        setWords(mod.CONJUGATION_WORD_BANK);
        setPairChallenges(mod.VERB_PAIR_TRAP_CHALLENGES);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const wordMap = useMemo(() => {
    const map = new Map<string, ConjugatableWord>();
    if (words) {
      for (const w of words) {
        map.set(w.id, w);
      }
    }
    return map;
  }, [words]);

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

  const activeKataSpec = getKataTierSpec(kataTierId);

  function launchTimedKata(targetTierId: DojoKataTierId = kataTierId) {
    const spec = getKataTierSpec(targetTierId);
    if (promptPool.length === 0) return;

    const copy = [...promptPool];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    // If active filter has fewer unique prompts than spec.bouts, cycle cleanly to reach exact spec.bouts
    const picked: ConjugationPrompt[] = [];
    while (picked.length < spec.bouts) {
      picked.push(copy[picked.length % copy.length]);
    }

    setKataTierId(targetTierId);
    setKataQueue(picked);
    setKataIdx(0);
    setKataHistory([]);
    setKataSecondsLeft(spec.timeLimitSec);
    setKataElapsedSec(0);
    setAnswerInput('');
    setNudgeText(null);
    setResultState(null);
    setKataStage('running');
    scheduleInputFocus(inputRef);
  }

  function finalizeKataRun(finalHistory: KataAttemptRecord[], elapsedSec: number) {
    const spec = getKataTierSpec(kataTierId);
    // Pad any unanswered bouts (on timeout) as wrong
    const padded: KataAttemptRecord[] = [...finalHistory];
    for (let i = padded.length; i < kataQueue.length; i++) {
      padded.push({
        prompt: kataQueue[i],
        userTyped: '(hết giờ)',
        correct: false,
      });
    }
    const rightCount = padded.filter((h) => h.correct).length;
    const verdict = evaluateKataSeal(rightCount, spec.bouts);
    const safeDuration = Math.max(1, Math.min(spec.timeLimitSec, elapsedSec));
    const rec: DojoKataRecord = {
      bestCorrect: rightCount,
      totalBouts: spec.bouts,
      bestAccuracyPercent: verdict.accuracyPercent,
      bestDurationSec: safeDuration,
      bestSeal: verdict.sealNum,
      completedAt: new Date().toISOString(),
    };

    setKataHistory(padded);
    setKataElapsedSec(safeDuration);
    setKataStage('result');
    if (onCompleteDojoKata) {
      onCompleteDojoKata(spec.id, rec);
    } else {
      onRecordStudyActivity?.();
    }
  }

  useEffect(() => {
    if (dojoMode !== 'kata' || kataStage !== 'running') return;
    if (kataSecondsLeft <= 0) {
      finalizeKataRun(kataHistory, activeKataSpec.timeLimitSec);
      return;
    }
    const id = window.setTimeout(() => {
      setKataSecondsLeft((s) => s - 1);
      setKataElapsedSec((e) => e + 1);
    }, 1000);
    return () => window.clearTimeout(id);
  }, [dojoMode, kataStage, kataSecondsLeft, kataHistory, activeKataSpec.timeLimitSec]);

  useEffect(() => {
    setPromptIdx(0);
    setAnswerInput('');
    setNudgeText(null);
    setResultState(null);
    if (dojoMode === 'kata' && kataStage === 'running') {
      setKataStage('brief');
    }
  }, [promptPool]);

  const filteredPairChallenges = useMemo(() => {
    const base =
      pairFilter === 'all'
        ? [...pairChallenges]
        : pairChallenges.filter((c) => c.category === pairFilter);
    return base;
  }, [pairChallenges, pairFilter]);

  useEffect(() => {
    setPairIdx(0);
    setPairInput('');
    setPairNudge(null);
    setPairResult(null);
  }, [pairFilter]);

  const currentPairChallenge =
    filteredPairChallenges.length > 0
      ? filteredPairChallenges[pairIdx % filteredPairChallenges.length]
      : null;

  const activePrompt: ConjugationPrompt | null =
    dojoMode === 'kata'
      ? kataQueue[kataIdx] ?? null
      : promptPool.length > 0
        ? promptPool[promptIdx % promptPool.length]
        : null;

  const liveRomajiPreview = useMemo(() => {
    return hiraganaToRomaji(answerInput);
  }, [answerInput]);

  const livePairRomajiPreview = useMemo(() => {
    return hiraganaToRomaji(pairInput);
  }, [pairInput]);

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
        (w.sinoViet && w.sinoViet.toLowerCase().includes(q)) ||
        (w.pairKanji && w.pairKanji.includes(q))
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
    return getApplicableForms(inspectedWord, 'all').map((formMeta) => {
      const result = conjugateWord(inspectedWord, formMeta.id);
      return {
        formMeta,
        result,
        prompt: {
          key: `${inspectedWord.id}:${formMeta.id}`,
          word: inspectedWord,
          formMeta,
          expected: result,
        },
      };
    });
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

  function pinPairChallengeToSrs() {
    if (!onAddCustomCards || !currentPairChallenge || !pairResult) return;
    const nowIso = new Date().toISOString();
    const card = buildCustomCardFromPairChallenge(
      currentPairChallenge,
      pairResult.targetWord,
      pairResult.partnerWord,
      pairResult.targetExpected,
      nowIso
    );
    onAddCustomCards([card]);
  }

  function advanceNextPrompt() {
    if (dojoMode === 'kata') {
      if (kataIdx + 1 >= kataQueue.length) {
        finalizeKataRun(kataHistory, kataElapsedSec);
        return;
      }
      setKataIdx((i) => i + 1);
    } else {
      setPromptIdx((idx) => idx + 1);
    }
    setAnswerInput('');
    setNudgeText(null);
    setResultState(null);
    scheduleInputFocus(inputRef);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!activePrompt) return;

    if (resultState) {
      advanceNextPrompt();
      return;
    }

    imeComposingRef.current.nasal = 'none';
    const finalized = finalizeLiveKanaInput(answerInput);
    const check = checkConjugationAnswer(finalized, activePrompt.expected);
    if (check.status === 'nudge') {
      setNudgeText(check.messageVi);
      return;
    }

    setAnswerInput(finalized);
    setNudgeText(null);
    const isCorrect = check.status === 'correct';
    const typedEcho = finalized || '(trống)';
    setResultState({
      correct: isCorrect,
      messageVi: isCorrect ? check.messageVi : `Bạn vừa gõ: "${typedEcho}" · ${check.messageVi}`,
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
          userTyped: finalized,
          correct: isCorrect,
        },
      ]);
    }
  }

  function advanceNextPair() {
    setPairIdx((i) => i + 1);
    setPairInput('');
    setPairNudge(null);
    setPairResult(null);
    scheduleInputFocus(pairInputRef);
  }

  function handlePairSubmit(e: FormEvent) {
    e.preventDefault();
    if (!currentPairChallenge || wordMap.size === 0) return;

    if (pairResult) {
      advanceNextPair();
      return;
    }

    imeComposingRef.current.nasal = 'none';
    const finalized = finalizeLiveKanaInput(pairInput);
    const evalRes = evaluatePairTrapAttempt(finalized, currentPairChallenge, wordMap);
    if (evalRes.status === 'nudge') {
      setPairNudge(evalRes.messageVi);
      return;
    }

    setPairInput(finalized);
    setPairNudge(null);
    const isCorrect = evalRes.status === 'correct';
    const typedPairEcho = finalized || '(trống)';
    setPairResult({
      correct: isCorrect,
      messageVi: isCorrect
        ? evalRes.messageVi
        : `Bạn vừa gõ: "${typedPairEcho}" · ${evalRes.messageVi}`,
      targetWord: evalRes.targetWord,
      partnerWord: evalRes.partnerWord,
      targetExpected: evalRes.targetExpected,
    });
    setPairAttemptTotal((n) => n + 1);
    if (isCorrect) {
      setPairCorrectTotal((n) => n + 1);
    }
    onRecordStudyActivity?.();
  }

  const accuracyPercent =
    attemptTotal > 0 ? Math.round((correctTotal / attemptTotal) * 100) : 0;

  const kataCorrectCount = kataHistory.filter((h) => h.correct).length;
  const kataMissedPrompts = kataHistory.filter((h) => !h.correct).map((h) => h.prompt);
  const kataVerdict = evaluateKataSeal(kataCorrectCount, activeKataSpec.bouts);
  const kataEarnedXp = activeKataSpec.xpRewards[kataVerdict.sealNum];

  const leftPairWord = currentPairChallenge ? wordMap.get(currentPairChallenge.leftWordId) ?? null : null;
  const rightPairWord = currentPairChallenge ? wordMap.get(currentPairChallenge.rightWordId) ?? null : null;
  const pairTargetFormMeta = currentPairChallenge
    ? CONJUGATION_FORMS.find((f) => f.id === currentPairChallenge.targetForm) ?? null
    : null;

  return (
    <div className="stack-lg">
        <header className="stack-sm section-divider-bottom">
          <div className="row-between">
            <span className="kicker">活用道場 · VÕ ĐƯỜNG CHIA 17 THỂ, TAM ĐẲNG SÁT HẠCH & TỰ/THA ĐỒNG ÂM</span>
            <div className="row-wrap">
              {dojoMode === 'kata' && kataStage === 'running' && (
                <span className={`mono-folio exam-timer ${kataSecondsLeft <= 30 ? 'urgent' : ''}`}>
                  残り {formatClock(kataSecondsLeft)}
                </span>
              )}
              <button type="button" className="link-action" onClick={onBackHome}>
                ← Về khu Ôn tập & Võ luyện
              </button>
            </div>
          </div>
          <h1 className="title-section">
            Phản xạ biến đổi đuôi từ, sát hạch bấm giờ & gỡ bẫy Tự / Tha động từ
          </h1>
          <p className="text-muted prose-measure text-sm">
            Ngân hàng 96 mục từ (1,392 tổ hợp qua 17 thể từ N5 đến N2), kèm phòng khảo bài bấm giờ 3 cấp (10 / 20 / 30 hiệp lưu kỷ lục ấn Hanko và thưởng XP) cùng 24 bài thực chiến câu ngữ cảnh phân biệt động từ đồng âm và trợ từ が / を.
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
                setKataStage('brief');
                setAnswerInput('');
                setNudgeText(null);
                setResultState(null);
              }}
            >
              <span>段位勝負 · Khảo bài 10 / 20 / 30 hiệp</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={dojoMode === 'pairs'}
              className={`volume-tab ${dojoMode === 'pairs' ? 'active' : ''}`}
              onClick={() => setDojoMode('pairs')}
            >
              <span>自他・同音 · Bẫy Tự/Tha & Đồng âm (24)</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={dojoMode === 'table'}
              className={`volume-tab ${dojoMode === 'table' ? 'active' : ''}`}
              onClick={() => setDojoMode('table')}
            >
              <span>活用一覧表 · Bảng tra 17 thể</span>
            </button>
          </div>
        </header>

        {voiceMissing && (
          <div className="voice-notice" role="status">
            Trình duyệt hiện tại chưa cài gói giọng đọc tiếng Nhật (ja-JP). Bạn vẫn luyện gõ chia thể bình thường.
          </div>
        )}

        {(dojoMode === 'free' || (dojoMode === 'kata' && kataStage === 'brief')) && (
          <section className="paper-sheet stack-md" aria-label="Bộ lọc và bảng điểm phiên luyện">
            <div className="split-2">
              <div className="field">
                <label htmlFor="conj-tier-select">Bậc thể ngữ pháp</label>
                <select
                  id="conj-tier-select"
                  className="select"
                  value={tierFilter}
                  disabled={dojoMode === 'kata' && kataStage === 'running'}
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
                  disabled={dojoMode === 'kata' && kataStage === 'running'}
                  onChange={(e) => setPosFilter(e.target.value as ConjugationPosFilter)}
                >
                  <option value="all">Toàn bộ 96 Động từ & Tính từ ({promptPool.length} tổ hợp)</option>
                  <option value="verbs">Chỉ luyện Động từ (80 từ · Nhóm 1 · 2 · 3)</option>
                  <option value="trap_godan_ru">Đặc trị 12 Động từ Bẫy Nhóm 1 đuôi -iru / -eru (帰る · 切る · 練る · 湿る...)</option>
                  <option value="homophone_and_pairs">Đặc trị Cặp Đồng âm & Tự / Tha động từ (かえる · きる · いる · 決まる/決める...)</option>
                  <option value="irregular">Đặc trị Nhóm 3 & Ngoại lệ (する · 来る · 行く · いい / かっこいい)</option>
                  <option value="adjectives">Chỉ luyện Tính từ (16 từ · Đuôi い & Đuôi な)</option>
                </select>
              </div>
            </div>

            {dojoMode === 'free' && (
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
            )}
          </section>
        )}

        {/* ================= MODE 2 BRIEFING: MULTI-TIER KATA RECORD BOARD ================= */}
        {dojoMode === 'kata' && kataStage === 'brief' && (
          <section className="okuzuke-frame stack-lg" aria-label="Bảng kỷ lục và chọn cấp độ sát hạch bấm giờ">
            <div className="row-between hairline-bottom">
              <div>
                <span className="kicker">段位認定要項 · SÁT HẠCH BẤM GIỜ TAM ĐẲNG (10 · 20 · 30 HIỆP)</span>
                <h2 className="title-section mt-xs">Bảng Kỷ Lục Ấn Cấp Trên Hồ Sơ Này</h2>
              </div>
              <span className="brand-seal">道場印</span>
            </div>

            <div className="exam-score-grid">
              {KATA_TIER_SPECS.map((spec) => {
                const rec = progress?.dojoKatas?.[spec.id];
                const sealChar = rec ? SEAL_CHARS[rec.bestSeal] : '未';
                const earnedXp = rec ? spec.xpRewards[rec.bestSeal] : 0;
                return (
                  <div key={spec.id} className="exam-score-cell stack-xs">
                    <div className="row-between">
                      <span className="kicker">{spec.rankJp}</span>
                      <span className="sino-tag">Ấn {sealChar}</span>
                    </div>
                    <div className="title-item">{spec.shortVi}</div>
                    {rec ? (
                      <div className="text-xs text-muted">
                        Kỷ lục: <strong>{rec.bestCorrect}/{rec.totalBouts} hiệp</strong> ({rec.bestAccuracyPercent}%) ·{' '}
                        <strong>{formatClock(rec.bestDurationSec)}</strong>
                        {earnedXp > 0 && <span className="text-success"> (+{earnedXp} XP)</span>}
                      </div>
                    ) : (
                      <div className="text-xs text-muted">
                        Chưa sát hạch · Đạt ≥80% thưởng +{spec.xpRewards[1]} đến +{spec.xpRewards[3]} XP
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="ruled-callout stack-sm">
              <div className="field">
                <label htmlFor="conj-kata-tier-select">
                  Chọn cấp độ sát hạch bấm giờ (Áp dụng trên nhóm lọc đang chọn phía trên)
                </label>
                <select
                  id="conj-kata-tier-select"
                  className="select"
                  value={kataTierId}
                  onChange={(e) => setKataTierId(e.target.value as DojoKataTierId)}
                >
                  {KATA_TIER_SPECS.map((spec) => (
                    <option key={spec.id} value={spec.id}>
                      {spec.rankJp} · {spec.titleVi}
                    </option>
                  ))}
                </select>
              </div>
              <p className="text-muted text-xs">
                Quy chế đóng ấn: <strong>可 (80%)</strong> +{activeKataSpec.xpRewards[1]} XP ·{' '}
                <strong>良 (85%+)</strong> +{activeKataSpec.xpRewards[2]} XP ·{' '}
                <strong>極 (100%)</strong> +{activeKataSpec.xpRewards[3]} XP. Đồng hồ tự động thu bài khi hết {formatClock(activeKataSpec.timeLimitSec)}.
              </p>
            </div>

            <div className="row-between">
              <span className="text-muted text-xs">
                Kho đề hiện tại: {promptPool.length} tổ hợp khả dụng.
              </span>
              <button
                type="button"
                className="btn btn-primary"
                disabled={promptPool.length === 0}
                onClick={() => launchTimedKata(kataTierId)}
              >
                Bắt đầu bấm giờ {activeKataSpec.bouts} hiệp →
              </button>
            </div>
          </section>
        )}

        {/* ================= MODE 2 RESULT: KATA VERDICT CERTIFICATE ================= */}
        {dojoMode === 'kata' && kataStage === 'result' ? (
          <section className="stack-lg" aria-live="polite">
            <article className="okuzuke-frame stack-lg">
              <div className="row-between hairline-bottom">
                <div>
                  <span className="kicker">活用道場・{activeKataSpec.rankJp}判定証</span>
                  <h2 className="title-section mt-xs">
                    {activeKataSpec.shortVi}: {kataCorrectCount} / {activeKataSpec.bouts} hiệp ({kataVerdict.accuracyPercent}%)
                  </h2>
                  <p className="text-muted text-sm mt-xs">
                    {kataVerdict.verdictVi} · Thời gian hoàn thành: <strong>{formatClock(kataElapsedSec)}</strong>
                    {kataEarnedXp > 0 && (
                      <strong className="text-success"> · Mức thưởng cấp độ: +{kataEarnedXp} XP</strong>
                    )}
                  </p>
                </div>
                <span className={`exam-verdict-seal ${kataVerdict.passed ? 'pass' : 'fail'}`}>
                  {kataVerdict.sealChar}
                </span>
              </div>

              <div className="row-wrap">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => launchTimedKata(kataTierId)}
                >
                  Đấu lại {activeKataSpec.bouts} hiệp mới →
                </button>
                <button
                  type="button"
                  className="btn"
                  onClick={() => setKataStage('brief')}
                >
                  Đổi cấp độ (10 / 20 / 30 hiệp)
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
              </div>
            </article>

            <section className="stack-md">
              <h3 className="title-item">Biên bản chi tiết {kataHistory.length} hiệp vừa sát hạch</h3>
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
        ) : dojoMode === 'pairs' ? (
          /* ================= MODE 3: CONTEXTUAL HOMOPHONE & TRANSITIVITY PAIR DOJO ================= */
          <section className="stack-lg" aria-live="polite">
            <div className="paper-sheet split-2">
              <div className="field">
                <label htmlFor="conj-pair-cat-select">Chuyên đề phân biệt cặp động từ</label>
                <select
                  id="conj-pair-cat-select"
                  className="select"
                  value={pairFilter}
                  onChange={(e) => setPairFilter(e.target.value as PairFilter)}
                >
                  <option value="all">Toàn bộ 24 bài thực chiến Đồng âm & Tự / Tha động từ</option>
                  <option value="homophone">Bẫy Động từ Đồng âm Nhóm 1 vs Nhóm 2 (8 câu: かえる · きる · いる · ねる · しめる)</option>
                  <option value="transitivity">Thực chiến Tự động từ (が) vs Tha động từ (を) (16 câu từ N5 đến N1)</option>
                </select>
              </div>

              <div className="exam-score-cell">
                <span className="kicker">ĐỘ CHÍNH XÁC CHUYÊN ĐỀ CẶP BẪY</span>
                <div className="mono-folio title-item mt-xs">
                  {pairCorrectTotal}/{pairAttemptTotal}{' '}
                  ({pairAttemptTotal > 0 ? `${Math.round((pairCorrectTotal / pairAttemptTotal) * 100)}%` : 'Chưa chấm'})
                </div>
              </div>
            </div>

            {currentPairChallenge && leftPairWord && rightPairWord && pairTargetFormMeta ? (
              <article className="okuzuke-frame stack-lg">
                <div className="row-between hairline-bottom">
                  <div className="row-wrap">
                    <span className="rubric-tag">
                      {currentPairChallenge.category === 'homophone'
                        ? '同音異義 · BẪY ĐỒNG ÂM KHÁC NHÓM'
                        : '自動詞・他動詞 · PHÂN BIỆT TỰ / THA ĐỘNG TỪ'}
                    </span>
                    <span className="sino-tag">Trình độ {currentPairChallenge.levelTag}</span>
                  </div>
                  <span className="mono-folio text-muted text-xs">
                    Bài #{(pairIdx % filteredPairChallenges.length) + 1} / {filteredPairChallenges.length}
                  </span>
                </div>

                <div className="split-2">
                  {[leftPairWord, rightPairWord].map((cand) => (
                    <div key={cand.id} className="paper-sheet stack-xs">
                      <div className="row-between">
                        <strong className="title-item jp-serif">
                          {cand.kanji} <span className="text-muted text-sm">({cand.reading})</span>
                        </strong>
                        {pairResult ? (
                          <span className="sino-tag">{KIND_LABELS[cand.kind]}</span>
                        ) : (
                          <span className="mono-folio text-xs text-muted">Ẩn nhóm từ khi làm bài</span>
                        )}
                      </div>
                      <div className="text-sm">{cand.meaningVi}</div>
                      {pairResult && cand.transitivity && (
                        <span className="kicker">
                          {cand.transitivity === 'intransitive'
                            ? '自動詞 · Tự động từ (thường đi với が / に)'
                            : '他動詞 · Tha động từ (tác động lên tân ngữ を)'}
                        </span>
                      )}
                    </div>
                  ))}
                </div>

                <div className="ruled-callout stack-sm">
                  <span className="kicker">
                    CHỌN ĐÚNG ĐỘNG TỪ TRONG CẶP TRÊN VÀ CHIA SANG: {pairTargetFormMeta.labelJp} ({pairTargetFormMeta.labelVi})
                  </span>
                  <div className="title-section jp-serif">
                    「{currentPairChallenge.sentenceBeforeBlankJp}
                    <span className="mono-folio"> [______] </span>
                    {currentPairChallenge.sentenceAfterBlankJp}」
                  </div>
                  <div className="text-muted text-sm">Nghĩa câu: {currentPairChallenge.sentenceVi}</div>
                </div>

                <form className="stack-md" onSubmit={handlePairSubmit}>
                  <div className="recall-input-row">
                    <div className="field flex-fill">
                      <label htmlFor="conj-pair-input">
                        Gõ động từ đã chia bằng Hiragana hoặc Romaji (nếu chọn nhầm từ cặp, hệ thống sẽ chỉ rõ trợ từ gợi ý)
                      </label>
                      <input
                        ref={pairInputRef}
                        id="conj-pair-input"
                        type="text"
                        className="ink-input jp-sans"
                        autoComplete="off"
                        autoCapitalize="off"
                        spellCheck={false}
                        value={pairInput}
                        readOnly={pairResult !== null}
                        onCompositionStart={() => {
                          imeComposingRef.current.composing = true;
                        }}
                        onCompositionEnd={(e) =>
                          applyLiveKanaCompositionEnd(e, imeComposingRef, (val) => {
                            setPairInput(val);
                            if (pairNudge) setPairNudge(null);
                          })
                        }
                        onKeyDown={(e) => guardLiveKanaKeyDown(e, imeComposingRef)}
                        onChange={(e) =>
                          applyLiveKanaChange(e, pairInput, imeComposingRef, (val) => {
                            setPairInput(val);
                            if (pairNudge) setPairNudge(null);
                          })
                        }
                      />
                    </div>
                    <button type="submit" className="btn btn-primary">
                      {pairResult ? 'Bài đối chiếu tiếp →' : 'Đối chiếu đáp án'}
                    </button>
                    {!pairResult && (
                      <button type="button" className="btn" onClick={advanceNextPair}>
                        Qua câu khác
                      </button>
                    )}
                  </div>

                  {livePairRomajiPreview && !pairResult && (
                    <div className="text-muted text-xs jp-sans">
                      Romaji: <strong>{livePairRomajiPreview}</strong>
                    </div>
                  )}

                  {pairNudge && (
                    <div className="nudge-notice" role="status">
                      {pairNudge}
                    </div>
                  )}
                </form>

                {pairResult && (
                  <div className="ruled-callout stack-sm" role="status">
                    <div className="row-between">
                      <div className={`title-item ${pairResult.correct ? 'text-success' : 'text-danger'}`}>
                        {pairResult.correct ? '印 Chính xác!' : 'Chưa khớp quy tắc'} · {pairResult.messageVi}
                      </div>
                      <div className="row-wrap">
                        <button
                          type="button"
                          className="btn btn-sm"
                          onClick={() =>
                            playAudio(
                              `${currentPairChallenge.sentenceBeforeBlankJp}${pairResult.targetExpected.kanjiForm}${currentPairChallenge.sentenceAfterBlankJp}`
                            )
                          }
                        >
                          <IconVolume size={14} /> <span>Nghe cả câu hoàn chỉnh</span>
                        </button>
                        {onAddCustomCards && (
                          <button
                            type="button"
                            className="btn btn-sm"
                            disabled={savedSrsIds.has(`conj-pair-${currentPairChallenge.id}`)}
                            onClick={pinPairChallengeToSrs}
                          >
                            {savedSrsIds.has(`conj-pair-${currentPairChallenge.id}`)
                              ? 'Đã lưu cặp này trong SRS'
                              : '+ Ghim câu đối chiếu vào SRS'}
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="text-sm">
                      <strong>Dấu hiệu nhận biết:</strong> {currentPairChallenge.particleCue}
                    </div>
                    <div className="text-sm">{currentPairChallenge.contrastExplanationVi}</div>
                  </div>
                )}
              </article>
            ) : (
              <section className="paper-sheet stack-sm">
                <p className="text-muted text-sm">Đang mở bộ 24 câu thực chiến phân biệt cặp động từ...</p>
              </section>
            )}
          </section>
        ) : dojoMode === 'table' ? (
          /* ================= MODE 4: 17-FORM PARADIGM TABLE INSPECTOR ================= */
          <section className="okuzuke-frame stack-lg" aria-label="Bảng tra cứu đầy đủ các thể của từng từ">
            <div className="split-2">
              <div className="field">
                <label htmlFor="conj-inspect-filter">
                  Tìm nhanh theo chữ Hán, Hiragana, Romaji, từ cặp hoặc nghĩa tiếng Việt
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
                    {inspectedWord.transitivity && (
                      <span className="sino-tag">
                        {inspectedWord.transitivity === 'intransitive' ? '自動詞 (が)' : '他動詞 (を)'}
                      </span>
                    )}
                    {inspectedWord.pairKanji && (
                      <span className="sino-tag">Đối chiếu: {inspectedWord.pairKanji}</span>
                    )}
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
                : 'Đang tải danh mục 96 từ vựng và bảng quy tắc 17 thể...'}
            </p>
          </section>
        ) : (
          /* ================= MODE 1 & ACTIVE TIMED MODE 2 DRILL CARD ================= */
          <section className="okuzuke-frame stack-lg" aria-live="polite">
            <div className="row-between hairline-bottom">
              <div className="row-wrap">
                {resultState !== null || (dojoMode === 'free' && showGroupHint) ? (
                  <>
                    <span className="rubric-tag">{KIND_LABELS[activePrompt.word.kind]}</span>
                    {activePrompt.word.transitivity && (
                      <span className="sino-tag">
                        {activePrompt.word.transitivity === 'intransitive' ? '自動詞 (が)' : '他動詞 (を)'}
                      </span>
                    )}
                    {activePrompt.word.pairKanji && (
                      <span className="sino-tag">Đối chiếu: {activePrompt.word.pairKanji}</span>
                    )}
                    {activePrompt.word.isTrapGodanRu && (
                      <span className="sino-tag">Bẫy Nhóm 1 (-iru/-eru)</span>
                    )}
                  </>
                ) : (
                  <span className="rubric-tag">
                    {dojoMode === 'kata' ? 'Sát hạch tự nhận diện nhóm từ' : 'Đang ẩn nhóm từ để rèn phản xạ'}
                  </span>
                )}
                {activePrompt.word.sinoViet && (
                  <span className="sino-tag">[{activePrompt.word.sinoViet}]</span>
                )}
              </div>
              <div className="row-wrap">
                {dojoMode === 'free' && resultState === null && (
                  <button
                    type="button"
                    className={`btn btn-sm ${showGroupHint ? 'btn-soft' : ''}`}
                    onClick={() => setShowGroupHint((v) => !v)}
                  >
                    {showGroupHint ? 'Ẩn gợi ý nhóm từ' : 'Gợi ý nhóm từ'}
                  </button>
                )}
                <span className="mono-folio text-muted text-xs">
                  {dojoMode === 'kata'
                    ? `${activeKataSpec.rankJp} · HIỆP ${String(kataIdx + 1).padStart(2, '0')} / ${String(kataQueue.length).padStart(2, '0')}`
                    : `Thẻ #${(promptIdx % promptPool.length) + 1} / ${promptPool.length}`}
                </span>
              </div>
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
                    onCompositionStart={() => {
                      imeComposingRef.current.composing = true;
                    }}
                    onCompositionEnd={(e) =>
                      applyLiveKanaCompositionEnd(e, imeComposingRef, (val) => {
                        setAnswerInput(val);
                        if (nudgeText) setNudgeText(null);
                      })
                    }
                    onKeyDown={(e) => guardLiveKanaKeyDown(e, imeComposingRef)}
                    onChange={(e) =>
                      applyLiveKanaChange(e, answerInput, imeComposingRef, (val) => {
                        setAnswerInput(val);
                        if (nudgeText) setNudgeText(null);
                      })
                    }
                  />
                </div>
                <button type="submit" className="btn btn-primary">
                  {resultState
                    ? dojoMode === 'kata' && kataIdx + 1 >= kataQueue.length
                      ? 'Nộp kết quả sát hạch →'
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

              {liveRomajiPreview && !resultState && (
                <div className="text-muted text-xs jp-sans">
                  Romaji: <strong>{liveRomajiPreview}</strong>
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
              <span className="kicker">早見表 · BẢNG TRA NHANH 17 THỂ, ĐỒNG ÂM & CẶP TỰ / THA ĐỘNG TỪ</span>
              <h2 className="title-item mt-xs">Tóm lược quy tắc biến âm & 5 cặp đồng âm khác nhóm hay bẫy nhất</h2>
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
                  <th>5 Cặp Đồng âm khác nhóm (五段 vs 一段)</th>
                  <td>
                    <strong>帰る</strong> (かえる · về · Nhóm 1: かえらない / かえって) ↔ <strong>変える</strong> (かえる · đổi · Nhóm 2: かえない / かえて) ·{' '}
                    <strong>切る</strong> (きる · cắt · Nhóm 1: きらない) ↔ <strong>着る</strong> (きる · mặc · Nhóm 2: きない) ·{' '}
                    <strong>要る</strong> (いる · cần · Nhóm 1: いらない) ↔ <strong>居る</strong> (いる · ở · Nhóm 2: いない) ·{' '}
                    <strong>練る</strong> (ねる · trau chuốt · Nhóm 1: ねった) ↔ <strong>寝る</strong> (ねる · ngủ · Nhóm 2: ねた) ·{' '}
                    <strong>湿る</strong> (しめる · ẩm · Nhóm 1: しめった) ↔ <strong>閉める</strong> (しめる · đóng · Nhóm 2: しめた).
                  </td>
                </tr>
                <tr>
                  <th>Quy luật nhận diện Tự (が) / Tha (を)</th>
                  <td>
                    Đuôi <strong>-aru</strong> hầu hết là <strong>Tự động từ Nhóm 1</strong> đi với <strong>が</strong> (決まる · 閉まる · 集まる), đối xứng với đuôi <strong>-eru Tha động từ Nhóm 2</strong> đi với <strong>を</strong> (決める · 閉める · 集める). Ngược lại, đuôi <strong>-su</strong> luôn là <strong>Tha động từ Nhóm 1</strong> đi với <strong>を</strong> (落とす · 壊す · 直す · 覆す).
                  </td>
                </tr>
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
                  <th>Sai khiến, Bị động sai khiến & Cổ ngữ N2</th>
                  <td>
                    <strong>Nhóm 1</strong>: cột <strong>a + せる / される</strong> (riêng đuôi <strong>す</strong> như <strong>話す</strong> giữ nguyên <strong>話させられる</strong>).{' '}
                    <strong>Cổ ngữ phủ định</strong>: <strong>する → せず / せざるを得ない</strong>; <strong>来る → こい (mệnh lệnh) / こず / こざるを得ない</strong>.
                  </td>
                </tr>
              </tbody>
            </table>
          )}
        </section>
    </div>
  );
}
