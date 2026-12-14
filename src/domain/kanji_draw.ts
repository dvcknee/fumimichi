export interface Point2D {
  x: number;
  y: number;
}

export interface StrokeEvalResult {
  passed: boolean;
  reason: 'ok' | 'too_short' | 'reversed' | 'off_track';
  accuracyPercent: number;
  feedbackVi: string;
}

function dist(a: Point2D, b: Point2D): number {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.hypot(dx, dy);
}

export function polylineLength(points: readonly Point2D[]): number {
  if (points.length < 2) return 0;
  let total = 0;
  for (let i = 1; i < points.length; i++) {
    total += dist(points[i - 1], points[i]);
  }
  return total;
}

export function resamplePolyline(points: readonly Point2D[], count: number = 16): Point2D[] {
  const safeCount = Math.max(2, count);
  if (points.length === 0) return [];
  if (points.length === 1) {
    return Array.from({ length: safeCount }, () => ({ x: points[0].x, y: points[0].y }));
  }

  const totalLen = polylineLength(points);
  if (totalLen <= 1e-6) {
    return Array.from({ length: safeCount }, () => ({ x: points[0].x, y: points[0].y }));
  }

  const cumLen: number[] = [0];
  for (let i = 1; i < points.length; i++) {
    cumLen.push(cumLen[i - 1] + dist(points[i - 1], points[i]));
  }

  const out: Point2D[] = [];
  let segIdx = 0;
  for (let k = 0; k < safeCount; k++) {
    const targetD = (k / (safeCount - 1)) * totalLen;
    while (segIdx + 1 < cumLen.length - 1 && cumLen[segIdx + 1] < targetD) {
      segIdx++;
    }
    const segStart = cumLen[segIdx];
    const segEnd = cumLen[segIdx + 1];
    const segSpan = segEnd - segStart;
    const t = segSpan <= 1e-6 ? 0 : Math.min(1, Math.max(0, (targetD - segStart) / segSpan));
    const p0 = points[segIdx];
    const p1 = points[segIdx + 1];
    out.push({
      x: p0.x + (p1.x - p0.x) * t,
      y: p0.y + (p1.y - p0.y) * t,
    });
  }

  return out;
}

function directionDot(
  aStart: Point2D,
  aEnd: Point2D,
  bStart: Point2D,
  bEnd: Point2D
): number | null {
  const ax = aEnd.x - aStart.x;
  const ay = aEnd.y - aStart.y;
  const bx = bEnd.x - bStart.x;
  const by = bEnd.y - bStart.y;
  const aMag = Math.hypot(ax, ay);
  const bMag = Math.hypot(bx, by);
  if (aMag < 8 || bMag < 8) return null;
  return (ax * bx + ay * by) / (aMag * bMag);
}

export function evaluateDrawnStroke(
  drawnRaw: readonly Point2D[],
  expectedRaw: readonly Point2D[]
): StrokeEvalResult {
  if (drawnRaw.length < 2 || polylineLength(drawnRaw) < 6) {
    return {
      passed: false,
      reason: 'too_short',
      accuracyPercent: 0,
      feedbackVi: 'Nét vẽ quá ngắn, hãy kéo bút rõ đường nét.',
    };
  }

  if (expectedRaw.length < 2) {
    return {
      passed: true,
      reason: 'ok',
      accuracyPercent: 100,
      feedbackVi: 'Đúng nét chuẩn · Độ khớp 100%',
    };
  }

  const sampleCount = 16;
  const drawn = resamplePolyline(drawnRaw, sampleCount);
  const expected = resamplePolyline(expectedRaw, sampleCount);

  const startDist = dist(drawn[0], expected[0]);
  const endDist = dist(drawn[sampleCount - 1], expected[sampleCount - 1]);

  let forwardSum = 0;
  let reverseSum = 0;
  for (let i = 0; i < sampleCount; i++) {
    forwardSum += dist(drawn[i], expected[i]);
    reverseSum += dist(drawn[i], expected[sampleCount - 1 - i]);
  }
  const forwardMeanDist = forwardSum / sampleCount;
  const reverseMeanDist = reverseSum / sampleCount;

  const dotDir = directionDot(
    drawn[0],
    drawn[sampleCount - 1],
    expected[0],
    expected[sampleCount - 1]
  );

  if (
    (reverseMeanDist + 4 < forwardMeanDist && reverseMeanDist <= 24) ||
    (dotDir !== null && dotDir < -0.35 && reverseMeanDist <= 28)
  ) {
    return {
      passed: false,
      reason: 'reversed',
      accuracyPercent: Math.max(0, Math.round(100 - forwardMeanDist * 2.5)),
      feedbackVi: 'Nét bị viết ngược chiều so với chuẩn Nhật. Hãy đặt bút từ đầu chấm đỏ đánh số.',
    };
  }

  if (forwardMeanDist <= 22 && startDist <= 30 && endDist <= 30) {
    const accuracyPercent = Math.max(55, Math.min(100, Math.round(100 - forwardMeanDist * 2.0)));
    return {
      passed: true,
      reason: 'ok',
      accuracyPercent,
      feedbackVi: `Đúng nét chuẩn · Độ khớp ${accuracyPercent}%`,
    };
  }

  return {
    passed: false,
    reason: 'off_track',
    accuracyPercent: Math.max(0, Math.min(54, Math.round(100 - forwardMeanDist * 2.2))),
    feedbackVi: 'Đường nét còn lệch vị trí mẫu. Bật nét mờ dẫn hướng và thử vẽ lại.',
  };
}
