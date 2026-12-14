import { LEVEL_ORDER, type LevelId } from './types';

export type PlacementLevelId = Exclude<LevelId, 'kana'>;

export type AppRoute =
  | { view: 'home' }
  | { view: 'kana_chart' }
  | { view: 'conjugation' }
  | { view: 'topics'; topicId: string | null }
  | { view: 'mock_exam'; level: PlacementLevelId }
  | { view: 'roadmap'; level: LevelId }
  | { view: 'lesson'; lessonId: string; mode: 'learn' | 'quiz'; tier: 1 | 2 | 3 }
  | { view: 'placement'; level: PlacementLevelId }
  | { view: 'placement_adaptive' }
  | { view: 'review' }
  | { view: 'notebook' }
  | { view: 'colophon' }
  | { view: 'admin' }
  | { view: 'not_found'; rawPath: string };

const PLACEMENT_LEVELS: readonly PlacementLevelId[] = ['n5', 'n4', 'n3', 'n2', 'n1'] as const;
const SAFE_LESSON_SLUG = /^[a-z0-9-]{2,48}$/;

function isLevelId(val: string): val is LevelId {
  return (LEVEL_ORDER as readonly string[]).includes(val);
}

function isPlacementLevelId(val: string): val is PlacementLevelId {
  return (PLACEMENT_LEVELS as readonly string[]).includes(val);
}

export function parseAppRoute(pathname: string): AppRoute {
  const clean = pathname.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';
  if (clean === '/') {
    return { view: 'home' };
  }

  const parts = clean.slice(1).split('/');

  if (parts[0] === 'roadmap') {
    if (parts.length === 1) {
      return { view: 'roadmap', level: 'kana' };
    }
    if (parts.length === 2 && isLevelId(parts[1])) {
      return { view: 'roadmap', level: parts[1] };
    }
    return { view: 'not_found', rawPath: clean };
  }

  if (parts[0] === 'lesson') {
    const lessonId = parts[1] ?? '';
    if (!SAFE_LESSON_SLUG.test(lessonId)) {
      return { view: 'not_found', rawPath: clean };
    }
    if (parts.length === 2) {
      return { view: 'lesson', lessonId, mode: 'learn', tier: 1 };
    }
    if (parts.length === 3 && parts[2] === 'quiz') {
      return { view: 'lesson', lessonId, mode: 'quiz', tier: 1 };
    }
    if (parts.length === 4 && parts[2] === 'quiz' && (parts[3] === '1' || parts[3] === '2' || parts[3] === '3')) {
      return { view: 'lesson', lessonId, mode: 'quiz', tier: Number(parts[3]) as 1 | 2 | 3 };
    }
    return { view: 'not_found', rawPath: clean };
  }

  if (parts[0] === 'topics') {
    if (parts.length === 1) {
      return { view: 'topics', topicId: null };
    }
    if (parts.length === 2 && SAFE_LESSON_SLUG.test(parts[1])) {
      return { view: 'topics', topicId: parts[1] };
    }
    return { view: 'not_found', rawPath: clean };
  }

  if (parts[0] === 'mock-exam') {
    if (parts.length === 1) {
      return { view: 'mock_exam', level: 'n5' };
    }
    if (parts.length === 2 && isPlacementLevelId(parts[1])) {
      return { view: 'mock_exam', level: parts[1] };
    }
    return { view: 'not_found', rawPath: clean };
  }

  if (parts[0] === 'placement' && parts.length === 2) {
    if (parts[1] === 'adaptive') {
      return { view: 'placement_adaptive' };
    }
    if (isPlacementLevelId(parts[1])) {
      return { view: 'placement', level: parts[1] };
    }
  }

  if (parts.length === 1 && parts[0] === 'kana-chart') {
    return { view: 'kana_chart' };
  }

  if (parts.length === 1 && parts[0] === 'conjugation') {
    return { view: 'conjugation' };
  }

  if (parts.length === 1 && parts[0] === 'review') {
    return { view: 'review' };
  }

  if (parts.length === 1 && parts[0] === 'notebook') {
    return { view: 'notebook' };
  }

  if (parts.length === 1 && parts[0] === 'colophon') {
    return { view: 'colophon' };
  }

  if (parts.length === 1 && parts[0] === 'admin') {
    return { view: 'admin' };
  }

  return { view: 'not_found', rawPath: clean };
}

export function formatAppRoute(route: AppRoute): string {
  switch (route.view) {
    case 'home':
      return '/';
    case 'kana_chart':
      return '/kana-chart';
    case 'conjugation':
      return '/conjugation';
    case 'topics':
      return route.topicId ? `/topics/${route.topicId}` : '/topics';
    case 'mock_exam':
      return `/mock-exam/${route.level}`;
    case 'roadmap':
      return `/roadmap/${route.level}`;
    case 'lesson':
      return route.mode === 'quiz'
        ? `/lesson/${route.lessonId}/quiz/${route.tier}`
        : `/lesson/${route.lessonId}`;
    case 'placement':
      return `/placement/${route.level}`;
    case 'placement_adaptive':
      return '/placement/adaptive';
    case 'review':
      return '/review';
    case 'notebook':
      return '/notebook';
    case 'colophon':
      return '/colophon';
    case 'admin':
      return '/admin';
    case 'not_found':
      return route.rawPath || '/';
  }
}
