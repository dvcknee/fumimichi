import { describe, expect, it } from 'vitest';
import {
  evaluateDrawnStroke,
  polylineLength,
  resamplePolyline,
  type Point2D,
} from '../src/domain/kanji_draw';

describe('Kanji Stroke-Order Vector Evaluator (v7.4)', () => {
  const expectedHorizontal: Point2D[] = [
    { x: 20, y: 50 },
    { x: 90, y: 50 },
  ];

  const expectedCurve: Point2D[] = [
    { x: 55, y: 15 },
    { x: 50, y: 50 },
    { x: 25, y: 90 },
  ];

  it('accepts natural matching strokes (horizontal & curved) with high accuracy score', () => {
    expect(polylineLength(expectedHorizontal)).toBeCloseTo(70, 3);
    const resampled = resamplePolyline(expectedHorizontal, 16);
    expect(resampled).toHaveLength(16);

    const slightlyJitteredHorizontal: Point2D[] = [
      { x: 23, y: 52 },
      { x: 55, y: 48 },
      { x: 88, y: 53 },
    ];
    const hResult = evaluateDrawnStroke(slightlyJitteredHorizontal, expectedHorizontal);
    expect(hResult.passed).toBe(true);
    expect(hResult.reason).toBe('ok');
    expect(hResult.accuracyPercent).toBeGreaterThanOrEqual(70);

    const curveAttempt: Point2D[] = [
      { x: 56, y: 18 },
      { x: 48, y: 52 },
      { x: 28, y: 88 },
    ];
    const cResult = evaluateDrawnStroke(curveAttempt, expectedCurve);
    expect(cResult.passed).toBe(true);
    expect(cResult.reason).toBe('ok');
  });

  it('rejects reversed strokes written in the wrong direction', () => {
    const reversedHorizontal: Point2D[] = [
      { x: 90, y: 50 },
      { x: 55, y: 51 },
      { x: 20, y: 50 },
    ];
    const res = evaluateDrawnStroke(reversedHorizontal, expectedHorizontal);
    expect(res.passed).toBe(false);
    expect(res.reason).toBe('reversed');
  });

  it('rejects accidental short taps and off-track strokes', () => {
    const shortTap: Point2D[] = [
      { x: 20, y: 50 },
      { x: 22, y: 51 },
    ];
    const shortRes = evaluateDrawnStroke(shortTap, expectedHorizontal);
    expect(shortRes.passed).toBe(false);
    expect(shortRes.reason).toBe('too_short');
    expect(shortRes.accuracyPercent).toBe(0);

    const farOffTrack: Point2D[] = [
      { x: 20, y: 12 },
      { x: 90, y: 12 },
    ];
    const offRes = evaluateDrawnStroke(farOffTrack, expectedHorizontal);
    expect(offRes.passed).toBe(false);
    expect(offRes.reason).toBe('off_track');
  });
});
