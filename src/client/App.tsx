import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import {
  CURRICULUM_OUTLINES,
  getLessonOutlineById,
  loadLessonById,
} from '../content/index';
import type { GateTargetLevel } from '../domain/placement_engine';
import {
  applyCalibratedPlacementUnlock,
  createEmptyProgress,
  deleteCardFromProgress,
  isBetterDojoKataRecord,
  isLessonUnlocked,
  mergeProgressStates,
  recomputeLevelUnlocks,
} from '../domain/progress';
import { formatAppRoute, parseAppRoute, type AppRoute } from '../domain/router';
import { createInitialSrsCard, scheduleSrsReview, type SrsReviewGrade } from '../domain/srs';
import type {
  CustomSrsCard,
  DojoKataRecord,
  DojoKataTierId,
  Lesson,
  LessonOutline,
  LevelId,
  MockExamLevelId,
  MockExamMode,
  MockExamRecord,
  UserProgressState,
} from '../domain/types';
import { AuthModal } from './components/AuthModal';
import {
  IconBook,
  IconExam,
  IconHome,
  IconLayers,
  IconMoon,
  IconPath,
  IconSun,
} from './components/Icons';
import { type NotebookTab } from './components/NotebookView';

const HomeView = lazy(() =>
  import('./components/HomeView').then((m) => ({ default: m.HomeView }))
);
const LandingView = lazy(() =>
  import('./components/LandingView').then((m) => ({ default: m.LandingView }))
);
const RoadmapView = lazy(() =>
  import('./components/RoadmapView').then((m) => ({ default: m.RoadmapView }))
);
const AdminView = lazy(() =>
  import('./components/AdminView').then((m) => ({ default: m.AdminView }))
);
const ColophonView = lazy(() =>
  import('./components/ColophonView').then((m) => ({ default: m.ColophonView }))
);
const ConjugationView = lazy(() =>
  import('./components/ConjugationView').then((m) => ({ default: m.ConjugationView }))
);
const KanaChartView = lazy(() =>
  import('./components/KanaChartView').then((m) => ({ default: m.KanaChartView }))
);
const LessonPlayer = lazy(() =>
  import('./components/LessonPlayer').then((m) => ({ default: m.LessonPlayer }))
);
const MockExamView = lazy(() =>
  import('./components/MockExamView').then((m) => ({ default: m.MockExamView }))
);
const NotebookView = lazy(() =>
  import('./components/NotebookView').then((m) => ({ default: m.NotebookView }))
);
const PlacementExamView = lazy(() =>
  import('./components/PlacementExamView').then((m) => ({ default: m.PlacementExamView }))
);
const ReviewView = lazy(() =>
  import('./components/ReviewView').then((m) => ({ default: m.ReviewView }))
);
import {
  apiFetchSession,
  apiSyncProgress,
  clearGuestProgress,
  clearLegacySessionAdminPin,
  clearLegacySharedProgress,
  getTodayYmd,
  isUserSyncDirty,
  loadCachedAuthUser,
  loadGuestProgress,
  loadInitialScopedProgress,
  loadStoredTheme,
  loadUserProgressCache,
  saveActiveStorageOwner,
  saveCachedAuthUser,
  saveGuestProgress,
  saveStoredTheme,
  saveUserProgressCache,
  setUserSyncDirty,
  type AuthUser,
  type ThemeMode,
} from './storage';

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => loadStoredTheme());
  const [progress, setProgress] = useState<UserProgressState>(() => loadInitialScopedProgress());
  const [user, setUser] = useState<AuthUser | null>(() => loadCachedAuthUser());
  const [turnstileSitekey, setTurnstileSitekey] = useState<string | null>(() =>
    typeof window !== 'undefined' && window.location.hostname === 'fumimichi.fumimichi.workers.dev'
      ? '0x4AAAAAAGnabPAbbDCbmt5r'
      : null
  );
  const [syncStatus, setSyncStatus] = useState<string>('Đã đồng bộ đám mây');
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);
  const [authInitialTab, setAuthInitialTab] = useState<'login' | 'register'>('login');
  const [pendingAuthLevel, setPendingAuthLevel] = useState<LevelId | null>(null);
  const [googleAuthEnabled, setGoogleAuthEnabled] = useState<boolean>(false);
  const [authBannerError, setAuthBannerError] = useState<string | null>(null);
  const [reviewTheatreActive, setReviewTheatreActive] = useState<boolean>(false);
  const [examRunningActive, setExamRunningActive] = useState<boolean>(false);
  const [adminPreviewAsReader, setAdminPreviewAsReader] = useState<boolean>(false);

  const [route, setRoute] = useState<AppRoute>(() =>
    parseAppRoute(typeof window !== 'undefined' ? window.location.pathname : '/')
  );
  const [lastRoadmapLevel, setLastRoadmapLevel] = useState<LevelId>('kana');
  const [lastMockExamLevel, setLastMockExamLevel] = useState<MockExamLevelId>('n5');
  const [notebookTab, setNotebookTab] = useState<NotebookTab>('vocab');
  const [zenMode, setZenMode] = useState<boolean>(false);
  const [loadedLesson, setLoadedLesson] = useState<Lesson | null>(null);

  const syncTimerRef = useRef<number | null>(null);
  const latestProgressRef = useRef<UserProgressState>(progress);
  latestProgressRef.current = progress;
  const activeUserRef = useRef<AuthUser | null>(user);
  activeUserRef.current = user;

  useEffect(() => {
    saveStoredTheme(theme);
  }, [theme]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const errCode = params.get('auth_error');
    if (!errCode) return;
    const errorMap: Record<string, string> = {
      google_cancelled: 'Bạn đã hủy đăng nhập bằng Google.',
      google_state_invalid: 'Phiên xác thực Google đã hết hạn hoặc không hợp lệ. Vui lòng thử lại.',
      google_email_unverified: 'Tài khoản Google này chưa xác minh địa chỉ email.',
      google_exchange_failed: 'Không thể kết nối máy chủ Google lúc này. Vui lòng thử lại.',
      google_conflict: 'Email này đã được liên kết với một tài khoản Google khác.',
      google_rate_limited: 'Hệ thống đang tạm giới hạn tạo tài khoản mới. Vui lòng thử lại sau ít phút.',
      google_not_configured: 'Đăng nhập bằng Google chưa được kích hoạt trên máy chủ.',
    };
    setAuthBannerError(errorMap[errCode] ?? 'Đăng nhập bằng Google chưa thành công. Vui lòng thử lại.');
    setAuthModalOpen(true);
    params.delete('auth_error');
    const cleanQuery = params.toString();
    const cleanUrl = `${window.location.pathname}${cleanQuery ? `?${cleanQuery}` : ''}${window.location.hash}`;
    window.history.replaceState(null, '', cleanUrl);
  }, []);

  // Listen to browser Back / Forward navigation
  useEffect(() => {
    const onPopState = () => {
      const parsed = parseAppRoute(window.location.pathname);
      setRoute(parsed);
      if (
        parsed.view !== 'lesson' &&
        parsed.view !== 'placement' &&
        parsed.view !== 'placement_adaptive'
      ) {
        setZenMode(false);
      }
      if (parsed.view === 'roadmap') {
        setLastRoadmapLevel(parsed.level);
        if (parsed.level !== 'kana') {
          setLastMockExamLevel(parsed.level);
        }
      }
      if (parsed.view === 'mock_exam') {
        setLastMockExamLevel(parsed.level);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  function navigate(nextRoute: AppRoute, replace: boolean = false) {
    const nextPath = formatAppRoute(nextRoute);
    if (typeof window !== 'undefined' && window.location.pathname !== nextPath) {
      if (replace) {
        window.history.replaceState(null, '', nextPath);
      } else {
        window.history.pushState(null, '', nextPath);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    if (
      nextRoute.view !== 'lesson' &&
      nextRoute.view !== 'placement' &&
      nextRoute.view !== 'placement_adaptive'
    ) {
      setZenMode(false);
    }
    if (nextRoute.view === 'roadmap') {
      setLastRoadmapLevel(nextRoute.level);
      if (nextRoute.level !== 'kana') {
        setLastMockExamLevel(nextRoute.level);
      }
    }
    if (nextRoute.view === 'mock_exam') {
      setLastMockExamLevel(nextRoute.level);
    }
    setRoute(nextRoute);
  }

  // Restore session and load strictly the authenticated account's progress (never mixing accounts on shared browsers)
  useEffect(() => {
    let cancelled = false;
    clearLegacySharedProgress();

    (async () => {
      try {
        const session = await apiFetchSession();
        if (cancelled) return;
        if (session.turnstileSitekey !== undefined) {
          setTurnstileSitekey(session.turnstileSitekey);
        }
        if (typeof session.googleAuthEnabled === 'boolean') {
          setGoogleAuthEnabled(session.googleAuthEnabled);
        }
        if (!session.user) {
          saveActiveStorageOwner('guest');
          saveCachedAuthUser(null);
          setUser(null);
          setProgress(loadGuestProgress());
          setSyncStatus('Bản lưu cục bộ trên máy');
          return;
        }

        const uid = session.user.id;
        saveActiveStorageOwner(uid);
        saveCachedAuthUser(session.user);
        setUser(session.user);

        const cachedForUser = loadUserProgressCache(uid);
        const dirtyForUser = isUserSyncDirty(uid);

        if (dirtyForUser && cachedForUser) {
          const baseMerged = session.progress
            ? mergeProgressStates(cachedForUser, session.progress, new Date().toISOString())
            : cachedForUser;
          saveUserProgressCache(uid, baseMerged);
          setProgress(baseMerged);
          setSyncStatus('Đang đồng bộ bản lưu ngoại tuyến...');
          try {
            const synced = await apiSyncProgress(baseMerged);
            if (!cancelled && activeUserRef.current?.id === uid) {
              saveUserProgressCache(uid, synced);
              setProgress(synced);
              setUserSyncDirty(uid, false);
              setSyncStatus('Đã đồng bộ đám mây');
            }
          } catch {
            if (!cancelled) {
              setSyncStatus('Lưu tạm trên máy · Chờ mạng');
            }
          }
        } else {
          const authoritative =
            session.progress ?? cachedForUser ?? createEmptyProgress(new Date().toISOString());
          saveUserProgressCache(uid, authoritative);
          setProgress(authoritative);
          setSyncStatus('Đã đồng bộ đám mây');
        }
      } catch {
        // Offline fallback preserves the scoped owner cache loaded at startup
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Auto-flush dirty progress when network comes back online for the active user only
  useEffect(() => {
    if (!user) return;
    const uid = user.id;
    const onOnline = async () => {
      if (!isUserSyncDirty(uid)) return;
      setSyncStatus('Đang đồng bộ lại...');
      try {
        const synced = await apiSyncProgress(latestProgressRef.current);
        if (activeUserRef.current?.id === uid) {
          saveUserProgressCache(uid, synced);
          setProgress(synced);
          setUserSyncDirty(uid, false);
          setSyncStatus('Đã đồng bộ đám mây');
        }
      } catch {
        setSyncStatus('Lưu tạm trên máy · Chờ mạng');
      }
    };
    window.addEventListener('online', onOnline);
    return () => window.removeEventListener('online', onOnline);
  }, [user]);

  function commitProgress(updater: (prev: UserProgressState) => UserProgressState) {
    setProgress((prev) => {
      const next = updater(prev);
      const currentUser = activeUserRef.current;

      if (currentUser) {
        const targetUid = currentUser.id;
        saveUserProgressCache(targetUid, next);
        setUserSyncDirty(targetUid, true);
        setSyncStatus('Đang đồng bộ...');
        if (syncTimerRef.current !== null) {
          window.clearTimeout(syncTimerRef.current);
        }
        syncTimerRef.current = window.setTimeout(async () => {
          try {
            const synced = await apiSyncProgress(next);
            if (activeUserRef.current?.id === targetUid) {
              saveUserProgressCache(targetUid, synced);
              setUserSyncDirty(targetUid, false);
              setSyncStatus('Đã đồng bộ đám mây');
            }
          } catch {
            if (activeUserRef.current?.id === targetUid) {
              setSyncStatus('Lưu tạm trên máy · Chờ mạng');
            }
          }
        }, 450);
      } else {
        saveGuestProgress(next);
      }

      return next;
    });
  }

  function recordStudyToday(days: string[]): string[] {
    const today = getTodayYmd();
    return days.includes(today) ? days : [...days, today].sort();
  }

  function handleOpenLesson(
    lesson: Pick<LessonOutline, 'id' | 'level'>,
    initialMode: 'learn' | 'quiz',
    tier: 1 | 2 | 3 = 1
  ) {
    setLastRoadmapLevel(lesson.level);
    commitProgress((prev) => ({
      ...prev,
      lastLessonId: lesson.id,
      studyDays: recordStudyToday(prev.studyDays),
      updatedAt: new Date().toISOString(),
    }));
    navigate({
      view: 'lesson',
      lessonId: lesson.id,
      mode: initialMode,
      tier,
    });
  }

  function handleStartGatePlacement(targetLevel: GateTargetLevel) {
    setLastRoadmapLevel(targetLevel);
    handleRecordStudyActivity();
    navigate({ view: 'placement', level: targetLevel });
  }

  function handleOpenAdaptivePlacement() {
    handleRecordStudyActivity();
    navigate({ view: 'placement_adaptive' });
  }

  function handleBookmarkCard(
    cardId: string,
    customPayload?: { headword: string; reading: string; meaningVi: string; examplePlain: string }
  ) {
    const nowIso = new Date().toISOString();
    commitProgress((prev) => {
      if (prev.srsDeck[cardId]) {
        return prev;
      }
      const nextCustom = [...prev.customCards];
      if (customPayload && !nextCustom.some((c) => c.id === cardId)) {
        nextCustom.push({
          id: cardId,
          ...customPayload,
          createdAt: nowIso,
        });
      }
      const nextDeleted = { ...(prev.deletedCardIds ?? {}) };
      delete nextDeleted[cardId];

      return {
        ...prev,
        srsDeck: {
          ...prev.srsDeck,
          [cardId]: createInitialSrsCard(cardId, nowIso),
        },
        customCards: nextCustom,
        deletedCardIds: nextDeleted,
        studyDays: recordStudyToday(prev.studyDays),
        updatedAt: nowIso,
      };
    });
  }

  function handleBookmarkCardsBatch(cardIds: string[]) {
    if (cardIds.length === 0) return;
    const nowIso = new Date().toISOString();
    commitProgress((prev) => {
      let changed = false;
      const nextDeck = { ...prev.srsDeck };
      const nextDeleted = { ...(prev.deletedCardIds ?? {}) };
      for (const cardId of cardIds) {
        if (!nextDeck[cardId]) {
          nextDeck[cardId] = createInitialSrsCard(cardId, nowIso);
          changed = true;
        }
        if (nextDeleted[cardId]) {
          delete nextDeleted[cardId];
          changed = true;
        }
      }
      if (!changed) return prev;
      return {
        ...prev,
        srsDeck: nextDeck,
        deletedCardIds: nextDeleted,
        studyDays: recordStudyToday(prev.studyDays),
        updatedAt: nowIso,
      };
    });
  }

  function handleDeleteCard(cardId: string) {
    const nowIso = new Date().toISOString();
    commitProgress((prev) => deleteCardFromProgress(prev, cardId, nowIso));
  }

  function handleReviewCardResult(cardId: string, grade: SrsReviewGrade) {
    const nowIso = new Date().toISOString();
    commitProgress((prev) => {
      const existing = prev.srsDeck[cardId] ?? createInitialSrsCard(cardId, nowIso);
      const updatedCard = scheduleSrsReview(existing, grade, nowIso);
      const nextDeleted = { ...(prev.deletedCardIds ?? {}) };
      delete nextDeleted[cardId];

      return {
        ...prev,
        srsDeck: {
          ...prev.srsDeck,
          [cardId]: updatedCard,
        },
        deletedCardIds: nextDeleted,
        studyDays: recordStudyToday(prev.studyDays),
        updatedAt: nowIso,
      };
    });
  }

  function handleAddCustomCards(cards: CustomSrsCard[]) {
    const nowIso = new Date().toISOString();
    commitProgress((prev) => {
      const nextDeck = { ...prev.srsDeck };
      const nextDeleted = { ...(prev.deletedCardIds ?? {}) };
      const incomingIds = new Set<string>();
      for (const c of cards) {
        incomingIds.add(c.id);
        nextDeck[c.id] = prev.srsDeck[c.id] ?? createInitialSrsCard(c.id, nowIso);
        delete nextDeleted[c.id];
      }
      const keptExisting = prev.customCards.filter((c) => !incomingIds.has(c.id));
      return {
        ...prev,
        srsDeck: nextDeck,
        customCards: [...keptExisting, ...cards],
        deletedCardIds: nextDeleted,
        studyDays: recordStudyToday(prev.studyDays),
        updatedAt: nowIso,
      };
    });
  }

  function handleRecordStudyActivity() {
    const today = getTodayYmd();
    if (latestProgressRef.current.studyDays.includes(today)) {
      return;
    }
    const nowIso = new Date().toISOString();
    commitProgress((prev) => ({
      ...prev,
      studyDays: recordStudyToday(prev.studyDays),
      updatedAt: nowIso,
    }));
  }

  function handleCompleteDojoKata(tierId: DojoKataTierId, record: DojoKataRecord) {
    const nowIso = new Date().toISOString();
    commitProgress((prev) => {
      const prevRec = prev.dojoKatas?.[tierId];
      const keepNew = isBetterDojoKataRecord(record, prevRec);
      return {
        ...prev,
        dojoKatas: {
          ...(prev.dojoKatas ?? {}),
          [tierId]: keepNew ? record : prevRec!,
        },
        studyDays: recordStudyToday(prev.studyDays),
        updatedAt: nowIso,
      };
    });
  }

  function handleSaveNote(noteKey: string, text: string) {
    const nowIso = new Date().toISOString();
    commitProgress((prev) => ({
      ...prev,
      notes: {
        ...prev.notes,
        [noteKey]: { text, updatedAt: nowIso },
      },
      updatedAt: nowIso,
    }));
  }

  function handleCompleteLessonQuiz(lesson: Lesson, earnedStars: 0 | 1 | 2 | 3, scorePercent: number) {
    const nowIso = new Date().toISOString();
    commitProgress((prev) => {
      const oldRec = prev.lessonStars[lesson.id];
      const bestStars = Math.max(oldRec?.stars ?? 0, earnedStars) as 0 | 1 | 2 | 3;
      const bestScore = Math.max(oldRec?.bestScore ?? 0, scorePercent);

      const draft: UserProgressState = {
        ...prev,
        lessonStars: {
          ...prev.lessonStars,
          [lesson.id]: {
            stars: bestStars,
            bestScore,
            updatedAt: nowIso,
          },
        },
        lastLessonId: lesson.id,
        studyDays: recordStudyToday(prev.studyDays),
        updatedAt: nowIso,
      };
      draft.unlockedLevels = recomputeLevelUnlocks(draft, CURRICULUM_OUTLINES);
      return draft;
    });
  }

  function handleApplyCalibratedPlacementUnlock(
    targetLevel: LevelId,
    clearedUnitsInTarget: number,
    scorePercent: number,
    serverProgress?: UserProgressState
  ) {
    setLastRoadmapLevel(targetLevel);
    if (serverProgress) {
      setProgress((prev) => {
        const next: UserProgressState = {
          ...prev,
          placementPassed: serverProgress.placementPassed,
          unlockedUpToUnit: serverProgress.unlockedUpToUnit,
          unlockedLevels: serverProgress.unlockedLevels,
          studyDays: recordStudyToday(prev.studyDays),
          updatedAt: serverProgress.updatedAt,
        };
        const currentUser = activeUserRef.current;
        if (currentUser) {
          saveUserProgressCache(currentUser.id, next);
          if (syncTimerRef.current === null) {
            setUserSyncDirty(currentUser.id, false);
            setSyncStatus('Đã đồng bộ đám mây');
          }
        }
        return next;
      });
      return;
    }
    const nowIso = new Date().toISOString();
    commitProgress((prev) => {
      const calibrated = applyCalibratedPlacementUnlock(
        prev,
        targetLevel,
        clearedUnitsInTarget,
        scorePercent,
        CURRICULUM_OUTLINES,
        nowIso
      );
      return {
        ...calibrated,
        studyDays: recordStudyToday(prev.studyDays),
      };
    });
  }

  function handleCompleteMockExam(
    level: MockExamLevelId,
    record: MockExamRecord,
    mode?: MockExamMode,
    serverProgress?: UserProgressState
  ) {
    if (serverProgress) {
      setProgress((prev) => {
        const next: UserProgressState = {
          ...prev,
          mockExams: serverProgress.mockExams,
          mockExamPapers: serverProgress.mockExamPapers,
          studyDays: recordStudyToday(prev.studyDays),
          updatedAt: serverProgress.updatedAt,
        };
        const currentUser = activeUserRef.current;
        if (currentUser) {
          saveUserProgressCache(currentUser.id, next);
          if (syncTimerRef.current === null) {
            setUserSyncDirty(currentUser.id, false);
            setSyncStatus('Đã đồng bộ đám mây');
          }
        }
        return next;
      });
      return;
    }

    const nowIso = new Date().toISOString();
    commitProgress((prev) => {
      const prevRec = prev.mockExams?.[level];
      const keepNew =
        !prevRec ||
        (record.passed && !prevRec.passed) ||
        (record.passed === prevRec.passed && record.totalScore >= prevRec.totalScore);

      let nextMockExamPapers = prev.mockExamPapers ?? {};
      if (mode) {
        const paperKey = `${level}:${mode}`;
        const prevPaper = nextMockExamPapers[paperKey];
        const keepPaper =
          !prevPaper ||
          (record.passed && !prevPaper.passed) ||
          (record.passed === prevPaper.passed && record.totalScore >= prevPaper.totalScore);
        nextMockExamPapers = {
          ...nextMockExamPapers,
          [paperKey]: keepPaper ? record : prevPaper,
        };
      }

      return {
        ...prev,
        mockExams: {
          ...(prev.mockExams ?? {}),
          [level]: keepNew ? record : prevRec,
        },
        mockExamPapers: nextMockExamPapers,
        studyDays: recordStudyToday(prev.studyDays),
        updatedAt: nowIso,
      };
    });
  }

  const isAdmin = user?.role === 'admin';
  const adminUnlockAll = isAdmin && !adminPreviewAsReader;

  // Resolve active LessonOutline (including mandatory UnitVocabSets) or PlacementTest synchronously from manifest
  const activeLessonRouteId: string | null =
    route.view === 'lesson'
      ? route.lessonId
      : route.view === 'topics' && route.topicId?.startsWith('set-')
        ? route.topicId
        : null;

  const resolvedOutline: LessonOutline | null =
    activeLessonRouteId !== null ? getLessonOutlineById(activeLessonRouteId) ?? null : null;

  const isLockedLessonDirectUrl =
    resolvedOutline !== null &&
    !isLessonUnlocked(
      resolvedOutline,
      CURRICULUM_OUTLINES.filter((l) => l.level === resolvedOutline.level),
      progress,
      { adminUnlockAll }
    );

  useEffect(() => {
    if (!activeLessonRouteId || !resolvedOutline || isLockedLessonDirectUrl) {
      return;
    }
    if (loadedLesson?.id === activeLessonRouteId) {
      return;
    }
    let cancelled = false;
    loadLessonById(activeLessonRouteId).then((item) => {
      if (!cancelled) {
        setLoadedLesson(item);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [activeLessonRouteId, resolvedOutline, isLockedLessonDirectUrl, loadedLesson?.id]);

  const resolvedLesson: Lesson | null =
    activeLessonRouteId !== null && loadedLesson?.id === activeLessonRouteId ? loadedLesson : null;

  const nextOutlineForPlayer: LessonOutline | null = (() => {
    if (!resolvedOutline) return null;
    const levelList = CURRICULUM_OUTLINES.filter((l) => l.level === resolvedOutline.level).sort(
      (a, b) => a.order - b.order
    );
    const curIdx = levelList.findIndex((l) => l.id === resolvedOutline.id);
    return curIdx >= 0 && curIdx + 1 < levelList.length ? levelList[curIdx + 1] : null;
  })();

  const isLoadingLessonChunk =
    activeLessonRouteId !== null &&
    resolvedOutline !== null &&
    !isLockedLessonDirectUrl &&
    resolvedLesson === null;

  const inPlayer =
    activeLessonRouteId !== null && resolvedLesson !== null && !isLockedLessonDirectUrl;
  const inPlacementExam =
    route.view === 'placement' || route.view === 'placement_adaptive';

  const isRoadmapActive = route.view === 'roadmap' || inPlayer || inPlacementExam;
  const isReviewHubActive =
    route.view === 'review' ||
    route.view === 'topics' ||
    route.view === 'conjugation' ||
    route.view === 'kana_chart';

  const isFullFocusTheatre =
    inPlayer ||
    inPlacementExam ||
    (route.view === 'review' && reviewTheatreActive) ||
    (route.view === 'mock_exam' && examRunningActive);

  // Plan A Strict Public Gateway: unauthenticated visitors see the Public Landing Page (+ public Colophon if opened)
  if (!user) {
    return (
      <div className="app-shell">
        <main className="app-main">
          <Suspense
            fallback={
              <section className="paper-sheet stack-sm" aria-live="polite">
                <span className="kicker">文道 FUMIMICHI</span>
                <p className="text-muted text-sm">Đang mở trang thông tin...</p>
              </section>
            }
          >
            {route.view === 'colophon' ? (
              <ColophonView onReturnHome={() => navigate({ view: 'home' })} />
            ) : (
              <LandingView
                theme={theme}
                onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
                onOpenAuth={(mode, targetLvl) => {
                  setAuthInitialTab(mode);
                  setPendingAuthLevel(targetLvl ?? null);
                  setAuthModalOpen(true);
                }}
                onOpenColophon={() => navigate({ view: 'colophon' })}
              />
            )}
          </Suspense>
        </main>

        {authModalOpen && (
          <AuthModal
            user={null}
            initialTab={authInitialTab}
            progress={progress}
            guestProgress={loadGuestProgress()}
            syncStatus={syncStatus}
            theme={theme}
            turnstileSitekey={turnstileSitekey}
            googleAuthEnabled={googleAuthEnabled}
            initialError={authBannerError}
            oauthReturnPath={pendingAuthLevel ? `/roadmap/${pendingAuthLevel}` : '/'}
            onClose={() => {
              setAuthModalOpen(false);
              setAuthBannerError(null);
            }}
            onAuthSuccess={(authedUser, mergedProgress, consumedGuestProgress) => {
              setAuthBannerError(null);
              if (syncTimerRef.current !== null) {
                window.clearTimeout(syncTimerRef.current);
                syncTimerRef.current = null;
              }
              clearLegacySharedProgress();
              if (consumedGuestProgress) {
                clearGuestProgress();
              }
              saveActiveStorageOwner(authedUser.id);
              saveCachedAuthUser(authedUser);
              saveUserProgressCache(authedUser.id, mergedProgress);
              setUserSyncDirty(authedUser.id, false);
              activeUserRef.current = authedUser;
              setAdminPreviewAsReader(false);
              setUser(authedUser);
              setProgress(mergedProgress);
              setSyncStatus('Đã đồng bộ đám mây');
              if (pendingAuthLevel) {
                const target = pendingAuthLevel;
                setPendingAuthLevel(null);
                navigate({ view: 'roadmap', level: target });
              } else {
                navigate({ view: 'home' });
              }
            }}
            onLoggedOut={() => {
              saveCachedAuthUser(null);
              setUser(null);
            }}
            onImportProgress={(imported) => {
              commitProgress((prev) => mergeProgressStates(imported, prev, new Date().toISOString()));
            }}
            onOpenAdmin={() => navigate({ view: 'admin' })}
          />
        )}
      </div>
    );
  }

  return (
    <div className="app-shell">
      {!isFullFocusTheatre && (
        <header className="top-header">
          <div className="top-header-inner">
            <button
              type="button"
              className="brand-btn"
              onClick={() => {
                if (route.view === 'home') {
                  window.location.reload();
                } else {
                  navigate({ view: 'home' });
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
            >
              <img src="/favicon.svg" alt="" width={26} height={26} className="brand-mark-img" />
              <span className="brand-name">Fumimichi</span>
            </button>

            <nav className="desktop-nav" aria-label="Điều hướng khóa học">
              <button
                type="button"
                className={`nav-tab ${route.view === 'home' ? 'active' : ''}`}
                onClick={() => navigate({ view: 'home' })}
              >
                <IconHome size={15} />
                <span>Home</span>
              </button>
              <button
                type="button"
                className={`nav-tab ${isRoadmapActive ? 'active' : ''}`}
                onClick={() => navigate({ view: 'roadmap', level: lastRoadmapLevel })}
              >
                <IconPath size={15} />
                <span>Bản đồ Đảo</span>
              </button>
              <button
                type="button"
                className={`nav-tab ${isReviewHubActive ? 'active' : ''}`}
                onClick={() => navigate({ view: 'review' })}
              >
                <IconLayers size={15} />
                <span>Ôn tập</span>
              </button>
              <button
                type="button"
                className={`nav-tab ${route.view === 'mock_exam' ? 'active' : ''}`}
                onClick={() => navigate({ view: 'mock_exam', level: lastMockExamLevel })}
              >
                <IconExam size={15} />
                <span>Thi thử</span>
              </button>
              <button
                type="button"
                className={`nav-tab ${route.view === 'notebook' ? 'active' : ''}`}
                onClick={() => {
                  setNotebookTab('vocab');
                  navigate({ view: 'notebook' });
                }}
              >
                <IconBook size={15} />
                <span>Sổ tay</span>
              </button>
              {user?.role === 'admin' && (
                <button
                  type="button"
                  className={`nav-tab ${route.view === 'admin' ? 'active' : ''}`}
                  onClick={() => navigate({ view: 'admin' })}
                >
                  <span>Quản trị</span>
                </button>
              )}
            </nav>

            <div className="header-actions">
              <button
                type="button"
                className="pill-ghost-btn"
                aria-label="Đổi chế độ màu giao diện"
                onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
              >
                {theme === 'light' ? (
                  <>
                    <IconMoon size={14} /> <span>Đêm Tinh Vân</span>
                  </>
                ) : (
                  <>
                    <IconSun size={14} /> <span>Sáng Ngọc Sứ</span>
                  </>
                )}
              </button>

              <button
                type="button"
                className="user-profile-pill"
                onClick={() => setAuthModalOpen(true)}
              >
                <span>{user.displayName}</span>
              </button>
            </div>
          </div>
        </header>
      )}

      <main className="app-main">
        <Suspense
          fallback={
            <section className="paper-sheet stack-sm" aria-live="polite">
              <span className="kicker">文道 FUMIMICHI</span>
              <p className="text-muted text-sm">Đang mở không gian học...</p>
            </section>
          }
        >
        {inPlacementExam ? (
          <PlacementExamView
            mode={
              route.view === 'placement_adaptive' ||
              (route.view === 'placement' && route.level === 'n5')
                ? 'adaptive'
                : 'gate'
            }
            gateTargetLevel={
              route.view === 'placement' && route.level !== 'n5' ? route.level : 'n4'
            }
            userId={user.id}
            onApplyCalibratedUnlock={handleApplyCalibratedPlacementUnlock}
            onOpenIslandRoadmap={(lvl) => navigate({ view: 'roadmap', level: lvl })}
            onExit={() => {
              if (route.view === 'placement') {
                navigate({ view: 'roadmap', level: route.level });
              } else {
                navigate({ view: 'home' });
              }
            }}
          />
        ) : inPlayer ? (
          <LessonPlayer
            lesson={resolvedLesson}
            placementTest={null}
            initialMode={route.view === 'lesson' ? route.mode : 'learn'}
            initialTier={route.view === 'lesson' ? route.tier : 1}
            zenMode={zenMode}
            progress={progress}
            onModeChange={(nextMode, nextTier) => {
              if (resolvedLesson) {
                navigate(
                  {
                    view: 'lesson',
                    lessonId: resolvedLesson.id,
                    mode: nextMode,
                    tier: nextTier,
                  },
                  true
                );
              }
            }}
            onToggleZen={() => setZenMode((z) => !z)}
            onExit={() => {
              const targetLvl = resolvedLesson ? resolvedLesson.level : lastRoadmapLevel;
              navigate({ view: 'roadmap', level: targetLvl });
            }}
            onBookmarkCard={handleBookmarkCard}
            onBookmarkCardsBatch={handleBookmarkCardsBatch}
            onAddCustomCards={handleAddCustomCards}
            onReviewCardResult={handleReviewCardResult}
            onSaveNote={handleSaveNote}
            onCompleteLessonQuiz={handleCompleteLessonQuiz}
            onCompletePlacement={() => {}}
            nextOutline={nextOutlineForPlayer}
            onOpenNextOutline={(next) => handleOpenLesson(next, 'learn')}
          />
        ) : isLoadingLessonChunk && resolvedOutline ? (
          <section className="paper-sheet stack-sm" aria-live="polite">
            <span className="kicker">ĐANG MỞ ĐẢO {resolvedOutline.level.toUpperCase()}</span>
            <h1 className="title-section">{resolvedOutline.title}</h1>
            <p className="text-muted text-sm">Đang tải nội dung học phần...</p>
          </section>
        ) : isLockedLessonDirectUrl && resolvedOutline ? (
          (() => {
            const levelLessons = CURRICULUM_OUTLINES.filter(
              (l) => l.level === resolvedOutline.level
            ).sort((a, b) => a.order - b.order);
            const idxInLvl = levelLessons.findIndex((l) => l.id === resolvedOutline.id);
            const nextPrerequisite =
              levelLessons.find(
                (l) =>
                  (progress.lessonStars[l.id]?.stars ?? 0) === 0 &&
                  isLessonUnlocked(l, levelLessons, progress)
              ) ?? (idxInLvl > 0 ? levelLessons[idxInLvl - 1] : null);
            const canOpenPrereq =
              nextPrerequisite !== null &&
              isLessonUnlocked(nextPrerequisite, levelLessons, progress);

            return (
              <section className="paper-sheet stack-md">
                <span className="kicker">HỌC PHẦN TRONG CHẶNG ĐANG KHÓA</span>
                <h1 className="title-section">
                  Mục "{resolvedOutline.title}" trên Đảo {resolvedOutline.level.toUpperCase()} chưa mở khóa.
                </h1>
                <p className="text-muted prose-measure text-sm">
                  Bạn cần hoàn thành và đóng ấn lần lượt toàn bộ học phần đứng trước trong Chặng (hoặc thi đỗ vượt cấp Đảo{' '}
                  {resolvedOutline.level.toUpperCase()}) để mở khóa mục này.
                </p>
                <div className="row-wrap">
                  {nextPrerequisite && canOpenPrereq && (
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => handleOpenLesson(nextPrerequisite, 'learn')}
                    >
                      Học ngay mục cần hoàn thành trước: {nextPrerequisite.title} →
                    </button>
                  )}
                  <button
                    type="button"
                    className={`btn ${nextPrerequisite && canOpenPrereq ? '' : 'btn-primary'}`}
                    onClick={() => navigate({ view: 'roadmap', level: resolvedOutline.level })}
                  >
                    Về Bản đồ Đảo {resolvedOutline.level.toUpperCase()}
                  </button>
                </div>
              </section>
            );
          })()
        ) : route.view === 'home' ? (
          <HomeView
            userDisplayName={user.displayName}
            progress={progress}
            isAdmin={isAdmin}
            adminUnlockAll={adminUnlockAll}
            onToggleAdminPreview={() => setAdminPreviewAsReader((v) => !v)}
            onSelectLevel={(lvl) => navigate({ view: 'roadmap', level: lvl })}
            onOpenLesson={(lesson, mode) => handleOpenLesson(lesson, mode)}
            onOpenReview={() => navigate({ view: 'review' })}
            onOpenKanaChart={() => {
              handleRecordStudyActivity();
              navigate({ view: 'kana_chart' });
            }}
            onOpenConjugation={() => {
              handleRecordStudyActivity();
              navigate({ view: 'conjugation' });
            }}
            onOpenMockExam={() => navigate({ view: 'mock_exam', level: lastMockExamLevel })}
            onOpenAdaptivePlacement={handleOpenAdaptivePlacement}
            onCheckInToday={handleRecordStudyActivity}
          />
        ) : route.view === 'kana_chart' ? (
          <KanaChartView
            progress={progress}
            onBackToRoadmap={() => navigate({ view: 'review' })}
            onBookmarkCard={handleBookmarkCard}
          />
        ) : route.view === 'conjugation' ? (
          <ConjugationView
            progress={progress}
            onBackHome={() => navigate({ view: 'review' })}
            onAddCustomCards={handleAddCustomCards}
            onRecordStudyActivity={handleRecordStudyActivity}
            onCompleteDojoKata={handleCompleteDojoKata}
          />
        ) : route.view === 'mock_exam' ? (
          <MockExamView
            selectedLevel={route.level}
            progress={progress}
            onSelectLevel={(lvl) => navigate({ view: 'mock_exam', level: lvl })}
            onBackToRoadmap={() => navigate({ view: 'roadmap', level: route.level })}
            onCompleteMockExam={handleCompleteMockExam}
            onAddCustomCards={handleAddCustomCards}
            onRunningStateChange={setExamRunningActive}
          />
        ) : route.view === 'roadmap' ? (
          <RoadmapView
            selectedLevel={route.level}
            progress={progress}
            isAdmin={isAdmin}
            adminUnlockAll={adminUnlockAll}
            onToggleAdminPreview={() => setAdminPreviewAsReader((v) => !v)}
            onSelectLevel={(lvl) => navigate({ view: 'roadmap', level: lvl })}
            onOpenLesson={handleOpenLesson}
            onStartGatePlacement={handleStartGatePlacement}
            onOpenAdaptivePlacement={handleOpenAdaptivePlacement}
            onOpenKanaChart={() => {
              handleRecordStudyActivity();
              navigate({ view: 'kana_chart' });
            }}
          />
        ) : route.view === 'review' || route.view === 'topics' ? (
          <ReviewView
            progress={progress}
            adminUnlockAll={adminUnlockAll}
            initialZone={route.view === 'topics' ? 'topics' : 'srs'}
            initialTopicId={route.view === 'topics' ? route.topicId : null}
            onBackToRoadmapLevel={(lvl) => navigate({ view: 'roadmap', level: lvl })}
            onSelectTopicRoute={(topicId) => {
              if (topicId) {
                handleRecordStudyActivity();
                navigate({ view: 'topics', topicId }, true);
              } else if (route.view === 'topics') {
                navigate({ view: 'review' }, true);
              }
            }}
            onReviewCardResult={handleReviewCardResult}
            onBookmarkCardsBatch={handleBookmarkCardsBatch}
            onAddCustomCards={handleAddCustomCards}
            onDeleteCard={handleDeleteCard}
            onOpenKanaChart={() => {
              handleRecordStudyActivity();
              navigate({ view: 'kana_chart' });
            }}
            onOpenConjugation={() => {
              handleRecordStudyActivity();
              navigate({ view: 'conjugation' });
            }}
            onFocusTheatreChange={setReviewTheatreActive}
          />
        ) : route.view === 'notebook' ? (
          <NotebookView
            progress={progress}
            adminUnlockAll={adminUnlockAll}
            initialTab={notebookTab}
            onBookmarkCard={handleBookmarkCard}
            onAddCustomCards={handleAddCustomCards}
            onDeleteCard={handleDeleteCard}
            onSaveNote={handleSaveNote}
            onOpenLessonById={(lessonId) => {
              if (lessonId.startsWith('topic:')) {
                const topicId = lessonId.slice('topic:'.length);
                handleRecordStudyActivity();
                navigate({ view: 'topics', topicId });
                return;
              }
              const normalizedId = lessonId.startsWith('set:')
                ? lessonId.slice('set:'.length)
                : lessonId;
              const outline = getLessonOutlineById(normalizedId);
              if (!outline) return;
              const lessonsInLvl = CURRICULUM_OUTLINES.filter((l) => l.level === outline.level);
              if (isLessonUnlocked(outline, lessonsInLvl, progress, { adminUnlockAll })) {
                handleOpenLesson(outline, 'learn');
              } else {
                navigate({ view: 'roadmap', level: outline.level });
              }
            }}
          />
        ) : route.view === 'colophon' ? (
          <ColophonView onReturnHome={() => navigate({ view: 'home' })} />
        ) : route.view === 'admin' ? (
          <AdminView
            user={user}
            onOpenAuth={() => setAuthModalOpen(true)}
            onReturnHome={() => navigate({ view: 'home' })}
          />
        ) : (
          <section className="paper-sheet stack-md">
            <span className="kicker">404 · KHÔNG TÌM THẤY TRANG SÁCH</span>
            <h1 className="title-section">Đường dẫn bạn vừa mở không khớp với mục lục nào trong sách.</h1>
            <p className="text-muted prose-measure text-sm">
              Hãy kiểm tra lại địa chỉ URL hoặc quay về Tổng mục lục để chọn quyển đang đọc.
            </p>
            <div className="row-wrap">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => navigate({ view: 'home' })}
              >
                Về trang Tổng mục lục
              </button>
            </div>
          </section>
        )}
        </Suspense>
      </main>

      {!isFullFocusTheatre && (
        <nav className="bottom-nav" aria-label="Điều hướng di động">
          <button
            type="button"
            className={`bottom-nav-btn ${route.view === 'home' ? 'active' : ''}`}
            onClick={() => navigate({ view: 'home' })}
          >
            <IconHome size={16} />
            <span>Home</span>
          </button>
          <button
            type="button"
            className={`bottom-nav-btn ${isRoadmapActive ? 'active' : ''}`}
            onClick={() => navigate({ view: 'roadmap', level: lastRoadmapLevel })}
          >
            <IconPath size={16} />
            <span>Đảo học</span>
          </button>
          <button
            type="button"
            className={`bottom-nav-btn ${isReviewHubActive ? 'active' : ''}`}
            onClick={() => navigate({ view: 'review' })}
          >
            <IconLayers size={16} />
            <span>Ôn tập</span>
          </button>
          <button
            type="button"
            className={`bottom-nav-btn ${route.view === 'mock_exam' ? 'active' : ''}`}
            onClick={() => navigate({ view: 'mock_exam', level: lastMockExamLevel })}
          >
            <IconExam size={16} />
            <span>Thi thử</span>
          </button>
          <button
            type="button"
            className={`bottom-nav-btn ${route.view === 'notebook' ? 'active' : ''}`}
            onClick={() => {
              setNotebookTab('vocab');
              navigate({ view: 'notebook' });
            }}
          >
            <IconBook size={16} />
            <span>Sổ tay</span>
          </button>
        </nav>
      )}

      {authModalOpen && (
        <AuthModal
          user={user}
          initialTab={authInitialTab}
          progress={progress}
          guestProgress={createEmptyProgress(new Date().toISOString())}
          syncStatus={syncStatus}
          theme={theme}
          turnstileSitekey={turnstileSitekey}
          googleAuthEnabled={googleAuthEnabled}
          initialError={authBannerError}
          oauthReturnPath="/"
          onClose={() => {
            setAuthModalOpen(false);
            setAuthBannerError(null);
          }}
          onAuthSuccess={(authedUser, mergedProgress, consumedGuestProgress) => {
            setAuthBannerError(null);
            if (syncTimerRef.current !== null) {
              window.clearTimeout(syncTimerRef.current);
              syncTimerRef.current = null;
            }
            clearLegacySharedProgress();
            if (consumedGuestProgress) {
              clearGuestProgress();
            }
            saveActiveStorageOwner(authedUser.id);
            saveCachedAuthUser(authedUser);
            saveUserProgressCache(authedUser.id, mergedProgress);
            setUserSyncDirty(authedUser.id, false);
            activeUserRef.current = authedUser;
            setAdminPreviewAsReader(false);
            setUser(authedUser);
            setProgress(mergedProgress);
            setSyncStatus('Đã đồng bộ đám mây');
          }}
          onLoggedOut={() => {
            if (syncTimerRef.current !== null) {
              window.clearTimeout(syncTimerRef.current);
              syncTimerRef.current = null;
            }
            clearLegacySessionAdminPin();
            clearLegacySharedProgress();
            saveActiveStorageOwner('guest');
            saveCachedAuthUser(null);
            const cleanGuest = loadGuestProgress();
            activeUserRef.current = null;
            setAdminPreviewAsReader(false);
            setReviewTheatreActive(false);
            setExamRunningActive(false);
            setUser(null);
            setProgress(cleanGuest);
            setSyncStatus('Bản lưu cục bộ trên máy');
            navigate({ view: 'home' });
          }}
          onImportProgress={(imported) => {
            commitProgress((prev) => mergeProgressStates(imported, prev, new Date().toISOString()));
          }}
          onOpenAdmin={() => navigate({ view: 'admin' })}
        />
      )}
    </div>
  );
}
