import { describe, expect, it } from 'vitest';
import { createEmptyProgress, deleteCardFromProgress, mergeProgressStates } from '../src/domain/progress';
import { formatAppRoute, parseAppRoute } from '../src/domain/router';
import { createInitialSrsCard } from '../src/domain/srs';

describe('Phase A: URL Routing & Tombstone Offline Sync', () => {
  it('parses and formats all canonical application URLs cleanly (happy path)', () => {
    expect(parseAppRoute('/')).toEqual({ view: 'home' });
    expect(parseAppRoute('/roadmap/n3')).toEqual({ view: 'roadmap', level: 'n3' });
    expect(parseAppRoute('/lesson/n2-02')).toEqual({
      view: 'lesson',
      lessonId: 'n2-02',
      mode: 'learn',
      tier: 1,
    });
    expect(parseAppRoute('/lesson/n1-03/quiz/3')).toEqual({
      view: 'lesson',
      lessonId: 'n1-03',
      mode: 'quiz',
      tier: 3,
    });
    expect(parseAppRoute('/placement/n4')).toEqual({ view: 'placement', level: 'n4' });
    expect(parseAppRoute('/review/')).toEqual({ view: 'review' });
    expect(parseAppRoute('/notebook')).toEqual({ view: 'notebook' });
    expect(parseAppRoute('/colophon')).toEqual({ view: 'colophon' });

    expect(formatAppRoute({ view: 'lesson', lessonId: 'n3-01', mode: 'quiz', tier: 2 })).toBe(
      '/lesson/n3-01/quiz/2'
    );
  });

  it('routes unknown or malformed URLs to branded not_found state (failure path)', () => {
    expect(parseAppRoute('/roadmap/n99').view).toBe('not_found');
    expect(parseAppRoute('/placement/kana').view).toBe('not_found');
    expect(parseAppRoute('/lesson/../../etc/passwd').view).toBe('not_found');
    expect(parseAppRoute('/lesson/n5-01/quiz/9').view).toBe('not_found');
  });

  it('prevents deleted custom cards or SRS bookmarks from resurrecting across multi-device sync', () => {
    const t1 = '2026-12-09T01:00:00.000Z';
    const t2 = '2026-12-09T02:00:00.000Z';
    const t3 = '2026-12-09T03:00:00.000Z';

    // Remote still holds the card created at t1
    const remote = createEmptyProgress(t1);
    remote.customCards.push({
      id: 'custom-101',
      headword: '仕様',
      reading: 'しよう',
      meaningVi: 'Đặc tả',
      examplePlain: '',
      createdAt: t1,
    });
    remote.srsDeck['custom-101'] = createInitialSrsCard('custom-101', t1);

    // Local device synced at t1, then user deleted custom-101 at t2
    const localAfterDelete = deleteCardFromProgress(structuredClone(remote), 'custom-101', t2);
    expect(localAfterDelete.customCards).toHaveLength(0);
    expect(localAfterDelete.srsDeck['custom-101']).toBeUndefined();

    // Syncing local (with tombstone at t2) against remote (created at t1) keeps it deleted!
    const merged = mergeProgressStates(localAfterDelete, remote, t3);
    expect(merged.customCards).toHaveLength(0);
    expect(merged.srsDeck['custom-101']).toBeUndefined();
    expect(merged.deletedCardIds?.['custom-101']).toBe(t2);
  });
});
