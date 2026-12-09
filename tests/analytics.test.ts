import { describe, expect, it } from 'vitest';
import { LESSON_OUTLINES } from '../src/content/manifest';
import {
  buildSrsAnkiTsv,
  computeStudyAnalytics,
  sanitizeTsvCell,
} from '../src/domain/analytics';
import { createEmptyProgress } from '../src/domain/progress';

describe('Mastery Analytics & Anki/Excel TSV Deck Exporter', () => {
  it('computes per-volume chapter mastery, mock exam pass counts, and SRS maturity buckets', () => {
    const progress = createEmptyProgress('2026-12-09T00:00:00.000Z');
    progress.studyDays = ['2026-12-07', '2026-12-08', '2026-12-09'];
    progress.lessonStars['kana-01'] = {
      stars: 3,
      bestScore: 100,
      updatedAt: '2026-12-09T00:00:00.000Z',
    };
    progress.lessonStars['kana-02'] = {
      stars: 1,
      bestScore: 80,
      updatedAt: '2026-12-09T00:00:00.000Z',
    };
    progress.lessonStars['n5-01'] = {
      stars: 3,
      bestScore: 100,
      updatedAt: '2026-12-09T00:00:00.000Z',
    };
    progress.mockExams = {
      n5: {
        totalScore: 160,
        vocabScore: 60,
        grammarReadingScore: 40,
        listeningScore: 60,
        passed: true,
        completedAt: '2026-12-09T00:00:00.000Z',
      },
    };
    progress.srsDeck = {
      c1: {
        cardId: 'c1',
        box: 1,
        intervalDays: 1,
        dueAt: '2026-12-10T00:00:00.000Z',
        lapses: 0,
        lastReviewedAt: '2026-12-09T00:00:00.000Z',
      },
      c2: {
        cardId: 'c2',
        box: 2,
        intervalDays: 3,
        dueAt: '2026-12-12T00:00:00.000Z',
        lapses: 4,
        lastReviewedAt: '2026-12-09T00:00:00.000Z',
      },
      c3: {
        cardId: 'c3',
        box: 4,
        intervalDays: 14,
        dueAt: '2026-12-23T00:00:00.000Z',
        lapses: 0,
        lastReviewedAt: '2026-12-09T00:00:00.000Z',
      },
    };

    const summary = computeStudyAnalytics(progress, LESSON_OUTLINES);
    expect(summary.totalChapters).toBe(100);
    expect(summary.totalStampedChapters).toBe(3);
    expect(summary.totalPerfectChapters).toBe(2);
    expect(summary.totalStudyDays).toBe(3);
    expect(summary.mockExamsPassedCount).toBe(1);
    expect(summary.srs).toEqual({
      totalCards: 3,
      newLearning: 1,
      young: 1,
      mature: 1,
      leechCount: 1,
    });

    const kanaVol = summary.volumes.find((v) => v.level === 'kana');
    expect(kanaVol?.stampedChapters).toBe(2);
    expect(kanaVol?.perfectChapters).toBe(1);

    const n5Vol = summary.volumes.find((v) => v.level === 'n5');
    expect(n5Vol?.mockExam?.totalScore).toBe(160);
    expect(n5Vol?.mockExam?.passed).toBe(true);
  });

  it('builds UTF-8 TSV output and neutralizes spreadsheet formula injection triggers', () => {
    expect(sanitizeTsvCell('=CMD("calc")')).toBe('\'=CMD("calc")');
    expect(sanitizeTsvCell('+SUM(A1:A2)')).toBe("'+SUM(A1:A2)");
    expect(sanitizeTsvCell('-2+3')).toBe("'-2+3");
    expect(sanitizeTsvCell('@IMPORTXML()')).toBe("'@IMPORTXML()");
    expect(sanitizeTsvCell('\u200B=HYPERLINK("http://evil")')).toBe('\'=HYPERLINK("http://evil")');
    expect(sanitizeTsvCell('\uFEFF|cmd /c calc')).toBe("'|cmd /c calc");
    expect(sanitizeTsvCell('%APPDATA%')).toBe("'%APPDATA%");
    expect(sanitizeTsvCell('食べる\t\nごはん')).toBe('食べる ごはん');

    const tsv = buildSrsAnkiTsv(
      [
        {
          headword: '食べる',
          reading: 'たべる',
          sinoViet: 'THỰC',
          meaningVi: 'Ăn',
          examplePlain: '朝ごはんを食べます。',
          box: 3,
        },
        {
          headword: '=HYPERLINK("http://evil.example")',
          reading: 'わるい',
          meaningVi: '+Bẫy công thức',
          examplePlain: '',
          box: 0,
        },
      ],
      { includeHeader: true, includeBom: true }
    );

    expect(tsv.startsWith('\uFEFFHeadword\tReading\tSinoViet\tMeaningVi\tExample\tSRS_Box\n')).toBe(
      true
    );
    const lines = tsv.slice(1).split('\n');
    expect(lines.length).toBe(3);
    expect(lines[1]).toBe('食べる\tたべる\tTHỰC\tĂn\t朝ごはんを食べます。\t3');
    expect(lines[2]).toBe(
      '\'=HYPERLINK("http://evil.example")\tわるい\t\t\'+Bẫy công thức\t\t0'
    );
  });
});
