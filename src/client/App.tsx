import { useEffect, useRef, useState } from 'react';
import { ALL_LESSONS } from '../content/index';
import { mergeProgressStates, recomputeLevelUnlocks } from '../domain/progress';
import { createInitialSrsCard, getDueSrsCards, scheduleSrsReview } from '../domain/srs';
import type {
  CustomSrsCard,
  Lesson,
  LevelId,
  PlacementTest,
  UserProgressState,
} from '../domain/types';
import { AuthModal } from './components/AuthModal';
import { HomeView } from './components/HomeView';
import {
  IconBook,
  IconHome,
  IconLayers,
  IconMoon,
  IconPath,
  IconSun,
} from './components/Icons';
import { LessonPlayer } from './components/LessonPlayer';
import { NotebookView } from './components/NotebookView';
import { ReviewView } from './components/ReviewView';
import { RoadmapView } from './components/RoadmapView';
import {
  apiFetchSession,
  apiSyncProgress,
  getTodayYmd,
  loadLocalProgress,
  loadStoredTheme,
  saveLocalProgress,
  saveStoredTheme,
  type AuthUser,
  type ThemeMode,
} from './storage';

type PrimaryTab = 'home' | 'roadmap' | 'review' | 'notebook';

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => loadStoredTheme());
  const [progress, setProgress] = useState<UserProgressState>(() => loadLocalProgress());
  const [user, setUser] = useState<AuthUser | null>(null);
  const [syncStatus, setSyncStatus] = useState<string>('Bản lưu cục bộ trên máy');
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);

  const [tab, setTab] = useState<PrimaryTab>('home');
  const [selectedLevel, setSelectedLevel] = useState<LevelId>('kana');
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [activePlacement, setActivePlacement] = useState<PlacementTest | null>(null);
  const [lessonMode, setLessonMode] = useState<'learn' | 'quiz'>('learn');
  const [lessonTier, setLessonTier] = useState<1 | 2 | 3>(1);
  const [zenMode, setZenMode] = useState<boolean>(false);

  const syncTimerRef = useRef<number | null>(null);

  useEffect(() => {
    saveStoredTheme(theme);
  }, [theme]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const session = await apiFetchSession();
        if (cancelled || !session.user) return;
        setUser(session.user);
        if (session.progress) {
          setProgress((prev) => {
            const merged = mergeProgressStates(prev, session.progress!, new Date().toISOString());
            saveLocalProgress(merged);
            return merged;
          });
        }
        setSyncStatus('Đã đồng bộ đám mây');
      } catch {
        // Offline guest fallback
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  function commitProgress(updater: (prev: UserProgressState) => UserProgressState) {
    setProgress((prev) => {
      const next = updater(prev);
      saveLocalProgress(next);

      if (user) {
        setSyncStatus('Đang đồng bộ...');
        if (syncTimerRef.current !== null) {
          window.clearTimeout(syncTimerRef.current);
        }
        syncTimerRef.current = window.setTimeout(async () => {
          try {
            const synced = await apiSyncProgress(next);
            saveLocalProgress(synced);
            setSyncStatus('Đã đồng bộ đám mây');
          } catch {
            setSyncStatus('Lưu tạm trên máy · Chờ mạng');
          }
        }, 450);
      }

      return next;
    });
  }

  function recordStudyToday(days: string[]): string[] {
    const today = getTodayYmd();
    return days.includes(today) ? days : [...days, today].sort();
  }

  function handleOpenLesson(lesson: Lesson, initialMode: 'learn' | 'quiz', tier: 1 | 2 | 3 = 1) {
    setSelectedLevel(lesson.level);
    setActivePlacement(null);
    setActiveLesson(lesson);
    setLessonMode(initialMode);
    setLessonTier(tier);
    commitProgress((prev) => ({
      ...prev,
      lastLessonId: lesson.id,
      updatedAt: new Date().toISOString(),
    }));
  }

  function handleStartPlacement(test: PlacementTest) {
    setActiveLesson(null);
    setActivePlacement(test);
    setLessonMode('quiz');
    setLessonTier(1);
  }

  function handleExitPlayer() {
    setActiveLesson(null);
    setActivePlacement(null);
    setZenMode(false);
    setTab('roadmap');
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
      return {
        ...prev,
        srsDeck: {
          ...prev.srsDeck,
          [cardId]: createInitialSrsCard(cardId, nowIso),
        },
        customCards: nextCustom,
        studyDays: recordStudyToday(prev.studyDays),
        updatedAt: nowIso,
      };
    });
  }

  function handleReviewCardResult(cardId: string, remembered: boolean) {
    const nowIso = new Date().toISOString();
    commitProgress((prev) => {
      const existing = prev.srsDeck[cardId] ?? createInitialSrsCard(cardId, nowIso);
      const updatedCard = scheduleSrsReview(existing, remembered, nowIso);
      return {
        ...prev,
        srsDeck: {
          ...prev.srsDeck,
          [cardId]: updatedCard,
        },
        studyDays: recordStudyToday(prev.studyDays),
        updatedAt: nowIso,
      };
    });
  }

  function handleAddCustomCards(cards: CustomSrsCard[]) {
    const nowIso = new Date().toISOString();
    commitProgress((prev) => {
      const nextDeck = { ...prev.srsDeck };
      for (const c of cards) {
        nextDeck[c.id] = createInitialSrsCard(c.id, nowIso);
      }
      return {
        ...prev,
        srsDeck: nextDeck,
        customCards: [...prev.customCards, ...cards],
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
      draft.unlockedLevels = recomputeLevelUnlocks(draft, ALL_LESSONS);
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
      draft.unlockedLevels = recomputeLevelUnlocks(draft, ALL_LESSONS);
      return draft;
    });
  }

  const inPlayer = activeLesson !== null || activePlacement !== null;
  const dueCount = getDueSrsCards(progress.srsDeck, new Date().toISOString()).length;

  function navigateTab(nextTab: PrimaryTab) {
    setActiveLesson(null);
    setActivePlacement(null);
    setZenMode(false);
    setTab(nextTab);
  }

  return (
    <div className="app-shell">
      {!(inPlayer && zenMode) && (
        <header className="top-header">
          <div className="top-header-inner">
            <button
              type="button"
              className="brand-btn"
              onClick={() => navigateTab('home')}
            >
              <span className="brand-seal">文道</span>
              <span className="brand-name">Fumimichi</span>
              <span className="brand-sub">Độc tập Kana - N1</span>
            </button>

            <nav className="desktop-nav" aria-label="Điều hướng chính">
              <button
                type="button"
                className={`nav-tab ${!inPlayer && tab === 'home' ? 'active' : ''}`}
                onClick={() => navigateTab('home')}
              >
                <span className="nav-kanji">扉</span> Trang chủ
              </button>
              <button
                type="button"
                className={`nav-tab ${inPlayer || tab === 'roadmap' ? 'active' : ''}`}
                onClick={() => navigateTab('roadmap')}
              >
                <span className="nav-kanji">目次</span> Lộ trình
              </button>
              <button
                type="button"
                className={`nav-tab ${!inPlayer && tab === 'review' ? 'active' : ''}`}
                onClick={() => navigateTab('review')}
              >
                <span className="nav-kanji">単語帳</span> Ôn tập{dueCount > 0 ? ` (${dueCount})` : ''}
              </button>
              <button
                type="button"
                className={`nav-tab ${!inPlayer && tab === 'notebook' ? 'active' : ''}`}
                onClick={() => navigateTab('notebook')}
              >
                <span className="nav-kanji">索引</span> Sổ tay
              </button>
            </nav>

            <div className="header-actions">
              <button
                type="button"
                className="btn btn-sm"
                aria-label="Chuyển giao diện Sách Sáng hoặc Đọc Đêm"
                onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
              >
                {theme === 'light' ? (
                  <>
                    <IconMoon size={13} /> <span>Đọc đêm</span>
                  </>
                ) : (
                  <>
                    <IconSun size={13} /> <span>Sách sáng</span>
                  </>
                )}
              </button>

              <button
                type="button"
                className={`btn btn-sm ${user ? 'btn-soft' : 'btn-primary'}`}
                onClick={() => setAuthModalOpen(true)}
              >
                {user ? user.displayName : 'Hồ sơ / Đồng bộ'}
              </button>
            </div>
          </div>
        </header>
      )}

      <main className="app-main">
        {inPlayer ? (
          <LessonPlayer
            lesson={activeLesson}
            placementTest={activePlacement}
            initialMode={lessonMode}
            initialTier={lessonTier}
            zenMode={zenMode}
            progress={progress}
            onToggleZen={() => setZenMode((z) => !z)}
            onExit={handleExitPlayer}
            onBookmarkCard={handleBookmarkCard}
            onReviewCardResult={handleReviewCardResult}
            onSaveNote={handleSaveNote}
            onCompleteLessonQuiz={handleCompleteLessonQuiz}
            onCompletePlacement={handleCompletePlacement}
          />
        ) : tab === 'home' ? (
          <HomeView
            progress={progress}
            onSelectLevel={(lvl) => {
              setSelectedLevel(lvl);
              setTab('roadmap');
            }}
            onOpenLesson={(lesson, mode) => handleOpenLesson(lesson, mode)}
            onOpenReview={() => setTab('review')}
          />
        ) : tab === 'roadmap' ? (
          <RoadmapView
            selectedLevel={selectedLevel}
            progress={progress}
            onSelectLevel={setSelectedLevel}
            onOpenLesson={handleOpenLesson}
            onStartPlacement={handleStartPlacement}
          />
        ) : tab === 'review' ? (
          <ReviewView
            progress={progress}
            onReviewCardResult={handleReviewCardResult}
            onAddCustomCards={handleAddCustomCards}
          />
        ) : (
          <NotebookView
            progress={progress}
            onBookmarkCard={handleBookmarkCard}
            onSaveNote={handleSaveNote}
          />
        )}
      </main>

      {!(inPlayer && zenMode) && (
        <nav className="bottom-nav" aria-label="Điều hướng di động">
          <button
            type="button"
            className={`bottom-nav-btn ${!inPlayer && tab === 'home' ? 'active' : ''}`}
            onClick={() => navigateTab('home')}
          >
            <IconHome size={16} />
            <span>Trang chủ</span>
          </button>
          <button
            type="button"
            className={`bottom-nav-btn ${inPlayer || tab === 'roadmap' ? 'active' : ''}`}
            onClick={() => navigateTab('roadmap')}
          >
            <IconPath size={16} />
            <span>Lộ trình</span>
          </button>
          <button
            type="button"
            className={`bottom-nav-btn ${!inPlayer && tab === 'review' ? 'active' : ''}`}
            onClick={() => navigateTab('review')}
          >
            <IconLayers size={16} />
            <span>Ôn tập{dueCount > 0 ? ` (${dueCount})` : ''}</span>
          </button>
          <button
            type="button"
            className={`bottom-nav-btn ${!inPlayer && tab === 'notebook' ? 'active' : ''}`}
            onClick={() => navigateTab('notebook')}
          >
            <IconBook size={16} />
            <span>Sổ tay</span>
          </button>
        </nav>
      )}

      {authModalOpen && (
        <AuthModal
          user={user}
          progress={progress}
          syncStatus={syncStatus}
          onClose={() => setAuthModalOpen(false)}
          onAuthSuccess={(authedUser, mergedProgress) => {
            setUser(authedUser);
            setProgress(mergedProgress);
            saveLocalProgress(mergedProgress);
            setSyncStatus('Đã đồng bộ đám mây');
          }}
          onLoggedOut={() => {
            setUser(null);
            setSyncStatus('Bản lưu cục bộ trên máy');
          }}
          onImportProgress={(imported) => {
            commitProgress((prev) => mergeProgressStates(imported, prev, new Date().toISOString()));
          }}
        />
      )}
    </div>
  );
}
