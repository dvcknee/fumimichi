import { useEffect, useRef, useState } from 'react';
import {
  getLessonOutlineById,
  LESSON_OUTLINES,
  loadLessonById,
  PLACEMENT_TESTS,
} from '../content/index';
import {
  createEmptyProgress,
  deleteCardFromProgress,
  isBetterDojoKataRecord,
  isLessonUnlocked,
  mergeProgressStates,
  recomputeLevelUnlocks,
} from '../domain/progress';
import { formatAppRoute, parseAppRoute, type AppRoute } from '../domain/router';
import { createInitialSrsCard, getDueSrsCards, scheduleSrsReview, type SrsReviewGrade } from '../domain/srs';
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
  PlacementTest,
  UserProgressState,
} from '../domain/types';
import { AdminView } from './components/AdminView';
import { AuthModal } from './components/AuthModal';
import { ColophonView } from './components/ColophonView';
import { ConjugationView } from './components/ConjugationView';
import { HomeView } from './components/HomeView';
import { KanaChartView } from './components/KanaChartView';
import { MockExamView } from './components/MockExamView';
import {
  IconBook,
  IconExam,
  IconHome,
  IconLayers,
  IconMoon,
  IconPath,
  IconSun,
} from './components/Icons';
import { LessonPlayer } from './components/LessonPlayer';
import { LandingView } from './components/LandingView';
import { NotebookView, type NotebookTab } from './components/NotebookView';
import { ReviewView } from './components/ReviewView';
import { RoadmapView } from './components/RoadmapView';
import {
  apiFetchSession,
  apiSyncProgress,
  clearGuestProgress,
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
  saveSessionAdminPin,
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
  const [isOffline, setIsOffline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );

  const syncTimerRef = useRef<number | null>(null);
  const latestProgressRef = useRef<UserProgressState>(progress);
  latestProgressRef.current = progress;
  const activeUserRef = useRef<AuthUser | null>(user);
  activeUserRef.current = user;

  useEffect(() => {
    saveStoredTheme(theme);
  }, [theme]);

  useEffect(() => {
    const goOnline = () => setIsOffline(false);
    const goOffline = () => setIsOffline(true);
    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  // Listen to browser Back / Forward navigation
  useEffect(() => {
    const onPopState = () => {
      const parsed = parseAppRoute(window.location.pathname);
      setRoute(parsed);
      if (parsed.view !== 'lesson' && parsed.view !== 'placement') {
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
    if (nextRoute.view !== 'lesson' && nextRoute.view !== 'placement') {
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

  function handleStartPlacement(test: PlacementTest) {
    setLastRoadmapLevel(test.level);
    handleRecordStudyActivity();
    navigate({ view: 'placement', level: test.level });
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
      draft.unlockedLevels = recomputeLevelUnlocks(draft, LESSON_OUTLINES);
      return draft;
    });
  }

  function handleCompletePlacement(test: PlacementTest, passed: boolean, scorePercent: number) {
    const nowIso = new Date().toISOString();
    commitProgress((prev) => {
      const prevScore = prev.placementPassed[test.level]?.score ?? 0;
      const draft: UserProgressState = {
        ...prev,
        placementPassed:
          passed || scorePercent > prevScore
            ? {
                ...prev.placementPassed,
                [test.level]: {
                  score: Math.max(prevScore, scorePercent),
                  passedAt: nowIso,
                },
              }
            : prev.placementPassed,
        unlockedLevels: passed
          ? { ...prev.unlockedLevels, [test.level]: true }
          : prev.unlockedLevels,
        studyDays: recordStudyToday(prev.studyDays),
        updatedAt: nowIso,
      };
      draft.unlockedLevels = recomputeLevelUnlocks(draft, LESSON_OUTLINES);
      return draft;
    });
  }

  function handleCompleteMockExam(
    level: MockExamLevelId,
    record: MockExamRecord,
    mode?: MockExamMode
  ) {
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

  // Resolve active LessonOutline or PlacementTest synchronously from manifest, then lazy-load target volume
  const resolvedOutline: LessonOutline | null =
    route.view === 'lesson' ? getLessonOutlineById(route.lessonId) ?? null : null;
  const resolvedPlacement: PlacementTest | null =
    route.view === 'placement'
      ? PLACEMENT_TESTS.find((t) => t.level === route.level) ?? null
      : null;

  const isLockedLessonDirectUrl =
    resolvedOutline !== null &&
    !isLessonUnlocked(
      resolvedOutline,
      LESSON_OUTLINES.filter((l) => l.level === resolvedOutline.level),
      progress,
      { adminUnlockAll }
    );

  useEffect(() => {
    if (route.view !== 'lesson' || !resolvedOutline || isLockedLessonDirectUrl) {
      return;
    }
    if (loadedLesson?.id === route.lessonId) {
      return;
    }
    let cancelled = false;
    loadLessonById(route.lessonId).then((item) => {
      if (!cancelled) {
        setLoadedLesson(item);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [route, resolvedOutline, isLockedLessonDirectUrl, loadedLesson?.id]);

  const resolvedLesson: Lesson | null =
    route.view === 'lesson' && loadedLesson?.id === route.lessonId ? loadedLesson : null;

  const isLoadingLessonChunk =
    route.view === 'lesson' &&
    resolvedOutline !== null &&
    !isLockedLessonDirectUrl &&
    resolvedLesson === null;

  const inPlayer =
    (route.view === 'lesson' && resolvedLesson !== null && !isLockedLessonDirectUrl) ||
    (route.view === 'placement' && resolvedPlacement !== null);

  const dueCount = getDueSrsCards(progress.srsDeck, new Date().toISOString()).length;

  const isRoadmapActive = route.view === 'roadmap' || inPlayer;
  const isReviewHubActive =
    route.view === 'review' ||
    route.view === 'topics' ||
    route.view === 'conjugation' ||
    route.view === 'kana_chart';

  const isFullFocusTheatre =
    inPlayer ||
    (route.view === 'review' && reviewTheatreActive) ||
    (route.view === 'mock_exam' && examRunningActive);

  // Plan A Strict Public Gateway: unauthenticated visitors see the Public Landing Page (+ public Colophon if opened)
  if (!user) {
    return (
      <div className="app-shell">
        <main className="app-main">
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
            onClose={() => setAuthModalOpen(false)}
            onAuthSuccess={(authedUser, mergedProgress, consumedGuestProgress) => {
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
              onClick={() => navigate({ view: 'home' })}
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
                <span>Home khóa học</span>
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
                <span>Ôn tập{dueCount > 0 ? ` (${dueCount})` : ''}</span>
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
                aria-label="Chuyển chế độ Nền sáng hoặc Nền tối"
                onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
              >
                {theme === 'light' ? (
                  <>
                    <IconMoon size={13} /> <span>Đêm</span>
                  </>
                ) : (
                  <>
                    <IconSun size={13} /> <span>Sáng</span>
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
        {inPlayer ? (
          <LessonPlayer
            lesson={resolvedLesson}
            placementTest={resolvedPlacement}
            initialMode={route.view === 'lesson' ? route.mode : 'quiz'}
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
              const targetLvl = resolvedLesson
                ? resolvedLesson.level
                : resolvedPlacement
                  ? resolvedPlacement.level
                  : lastRoadmapLevel;
              navigate({ view: 'roadmap', level: targetLvl });
            }}
            onBookmarkCard={handleBookmarkCard}
            onAddCustomCards={handleAddCustomCards}
            onReviewCardResult={handleReviewCardResult}
            onSaveNote={handleSaveNote}
            onCompleteLessonQuiz={handleCompleteLessonQuiz}
            onCompletePlacement={handleCompletePlacement}
          />
        ) : isLoadingLessonChunk && resolvedOutline ? (
          <section className="paper-sheet stack-sm" aria-live="polite">
            <span className="kicker">ĐANG MỞ QUYỂN {resolvedOutline.level.toUpperCase()}</span>
            <h1 className="title-section">{resolvedOutline.title}</h1>
            <p className="text-muted text-sm">Đang dàn trang nội dung bài học...</p>
          </section>
        ) : isLockedLessonDirectUrl && resolvedOutline ? (
          (() => {
            const levelLessons = LESSON_OUTLINES.filter(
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
                <span className="kicker">CHƯƠNG SÁCH ĐANG KHÓA</span>
                <h1 className="title-section">
                  Bài "{resolvedOutline.title}" thuộc quyển {resolvedOutline.level.toUpperCase()} chưa mở khóa.
                </h1>
                <p className="text-muted prose-measure text-sm">
                  Bạn có thể học và đóng ấn bài đứng trước hoặc làm kỳ khảo thí nhảy cóc của quyển{' '}
                  {resolvedOutline.level.toUpperCase()} để mở ngay chương này.
                </p>
                <div className="row-wrap">
                  {nextPrerequisite && canOpenPrereq && (
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => handleOpenLesson(nextPrerequisite, 'learn')}
                    >
                      Học ngay chương cần mở trước: {nextPrerequisite.title} →
                    </button>
                  )}
                  <button
                    type="button"
                    className={`btn ${nextPrerequisite && canOpenPrereq ? '' : 'btn-primary'}`}
                    onClick={() => navigate({ view: 'roadmap', level: resolvedOutline.level })}
                  >
                    Đến mục lục quyển {resolvedOutline.level.toUpperCase()}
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
            onStartPlacement={handleStartPlacement}
            onOpenVocabSet={(setId) => {
              handleRecordStudyActivity();
              navigate({ view: 'topics', topicId: setId });
            }}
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
              if (lessonId.startsWith('set:')) {
                const setId = lessonId.slice('set:'.length);
                handleRecordStudyActivity();
                navigate({ view: 'topics', topicId: setId });
                return;
              }
              const outline = getLessonOutlineById(lessonId);
              if (!outline) return;
              const lessonsInLvl = LESSON_OUTLINES.filter((l) => l.level === outline.level);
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
      </main>

      {!isFullFocusTheatre && (
        <footer className="book-footer">
          <span className="text-xs text-muted">
            Fumimichi · {isOffline ? 'Ngoại tuyến · Tự lưu trên máy' : syncStatus}
          </span>
          <button
            type="button"
            className="link-action text-xs"
            onClick={() => navigate({ view: 'colophon' })}
          >
            Thông tin ấn bản & Giấy phép mở
          </button>
        </footer>
      )}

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
            <span>Ôn tập{dueCount > 0 ? ` (${dueCount})` : ''}</span>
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
          onClose={() => setAuthModalOpen(false)}
          onAuthSuccess={(authedUser, mergedProgress, consumedGuestProgress) => {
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
            saveSessionAdminPin(null);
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
