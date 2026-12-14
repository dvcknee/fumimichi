import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { loadKanjiStrokeByChar } from '../../content/index';
import type { KanjiStrokeSpec } from '../../content/kanji_strokes';
import { evaluateDrawnStroke, type Point2D, type StrokeEvalResult } from '../../domain/kanji_draw';
import type { KanjiBreakdownItem } from '../../domain/types';

interface KanjiStrokeViewerProps {
  item: KanjiBreakdownItem;
  onClose: () => void;
}

export function KanjiStrokeViewer({ item, onClose }: KanjiStrokeViewerProps) {
  const [strokes, setStrokes] = useState<ReadonlyArray<KanjiStrokeSpec> | null>(null);
  const [mode, setMode] = useState<'watch' | 'practice'>('watch');
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [playing, setPlaying] = useState<boolean>(true);

  const [practiceIdx, setPracticeIdx] = useState<number>(0);
  const [showGhostGuide, setShowGhostGuide] = useState<boolean>(true);
  const [drawingPoints, setDrawingPoints] = useState<Point2D[]>([]);
  const [isDrawing, setIsDrawing] = useState<boolean>(false);
  const [lastEval, setLastEval] = useState<StrokeEvalResult | null>(null);
  const [scores, setScores] = useState<number[]>([]);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const expectedPathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    setStepIdx(0);
    setPlaying(true);
    setPracticeIdx(0);
    setDrawingPoints([]);
    setIsDrawing(false);
    setLastEval(null);
    setScores([]);
    loadKanjiStrokeByChar(item.kanji).then((found) => {
      if (cancelled) return;
      setStrokes(found);
    });
    return () => {
      cancelled = true;
    };
  }, [item.kanji]);

  useEffect(() => {
    if (mode !== 'watch' || !playing || !strokes || strokes.length === 0) return;
    const timer = window.setTimeout(() => {
      if (stepIdx + 1 < strokes.length) {
        setStepIdx((prev) => prev + 1);
      } else {
        setPlaying(false);
      }
    }, 520);
    return () => window.clearTimeout(timer);
  }, [mode, playing, stepIdx, strokes]);

  if (!strokes) {
    return (
      <aside className="ruled-callout stack-sm" aria-live="polite">
        <span className="kicker">筆順図解 · ĐANG MỞ ĐỒ HỌA NÉT VIẾT</span>
        <div className="text-sm">Đang tải đường nét chữ {item.kanji}...</div>
      </aside>
    );
  }

  if (strokes.length === 0) {
    return (
      <aside className="ruled-callout row-between">
        <span className="text-sm">Chưa có dữ liệu đường nét cho chữ {item.kanji}.</span>
        <button type="button" className="link-action" onClick={onClose}>
          Đóng
        </button>
      </aside>
    );
  }

  const safeStep = Math.min(stepIdx, strokes.length - 1);
  const activeStroke = strokes[safeStep];
  const practiceCompleted = practiceIdx >= strokes.length;
  const targetPracticeStroke = !practiceCompleted ? strokes[practiceIdx] : null;

  function handleReplay() {
    setMode('watch');
    setStepIdx(0);
    setPlaying(true);
  }

  function handleResetPractice() {
    setPracticeIdx(0);
    setDrawingPoints([]);
    setIsDrawing(false);
    setLastEval(null);
    setScores([]);
  }

  function switchMode(nextMode: 'watch' | 'practice') {
    setMode(nextMode);
    if (nextMode === 'practice') {
      setPlaying(false);
      handleResetPractice();
    } else {
      setStepIdx(0);
      setPlaying(true);
    }
  }

  function toSvgPoint(e: PointerEvent<SVGSVGElement>): Point2D | null {
    const svg = svgRef.current;
    if (!svg) return null;
    const rect = svg.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    const x = Math.max(0, Math.min(109, ((e.clientX - rect.left) / rect.width) * 109));
    const y = Math.max(0, Math.min(109, ((e.clientY - rect.top) / rect.height) * 109));
    return { x, y };
  }

  function sampleExpectedStrokePoints(): Point2D[] {
    const pathEl = expectedPathRef.current;
    if (!pathEl || typeof pathEl.getTotalLength !== 'function') return [];
    const totalLen = pathEl.getTotalLength();
    if (!Number.isFinite(totalLen) || totalLen <= 0) return [];
    const out: Point2D[] = [];
    for (let i = 0; i < 16; i++) {
      const pt = pathEl.getPointAtLength((i / 15) * totalLen);
      out.push({ x: pt.x, y: pt.y });
    }
    return out;
  }

  function handlePointerDown(e: PointerEvent<SVGSVGElement>) {
    if (mode !== 'practice' || practiceCompleted) return;
    const pt = toSvgPoint(e);
    if (!pt) return;
    if (typeof e.currentTarget.setPointerCapture === 'function') {
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore capture edge cases
      }
    }
    setIsDrawing(true);
    setDrawingPoints([pt]);
  }

  function handlePointerMove(e: PointerEvent<SVGSVGElement>) {
    if (mode !== 'practice' || !isDrawing) return;
    const pt = toSvgPoint(e);
    if (!pt) return;
    setDrawingPoints((prev) => {
      const last = prev[prev.length - 1];
      if (last && Math.hypot(pt.x - last.x, pt.y - last.y) < 1.2) {
        return prev;
      }
      return [...prev, pt];
    });
  }

  function finishCurrentStroke(e: PointerEvent<SVGSVGElement>, cancelled: boolean) {
    if (!isDrawing) return;
    if (typeof e.currentTarget.releasePointerCapture === 'function') {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if not captured
      }
    }
    setIsDrawing(false);
    if (cancelled || practiceCompleted) {
      setDrawingPoints([]);
      return;
    }
    const expectedPts = sampleExpectedStrokePoints();
    const res = evaluateDrawnStroke(drawingPoints, expectedPts);
    setLastEval(res);
    setDrawingPoints([]);
    if (res.passed) {
      setScores((prev) => [...prev, res.accuracyPercent]);
      setPracticeIdx((idx) => idx + 1);
    }
  }

  const avgScore =
    scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 100;
  const userPolylineStr = drawingPoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  return (
    <section className="ruled-callout stack-md" aria-label={`Thứ tự nét viết chữ ${item.kanji}`}>
      <div className="row-between hairline-bottom">
        <div className="row-wrap">
          <span className="kicker">筆順図解 · THỨ TỰ NÉT VIẾT CHUẨN NHẬT (KANJIVG)</span>
          <span className="sino-tag">
            {item.kanji} [{item.sinoViet}]
          </span>
          <span className="mono-folio text-xs text-muted">
            {mode === 'practice'
              ? practiceCompleted
                ? `Hoàn tất ${strokes.length}/${strokes.length} nét`
                : `Đang viết nét ${practiceIdx + 1} / ${strokes.length}`
              : `Nét ${safeStep + 1} / ${strokes.length}`}
          </span>
        </div>
        <div className="row-wrap">
          <div className="pill-switch" role="tablist" aria-label="Chế độ xem hoặc tập viết chữ Hán">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'watch'}
              className={`pill-switch-btn ${mode === 'watch' ? 'active' : ''}`}
              onClick={() => switchMode('watch')}
            >
              Xem mẫu nét
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'practice'}
              className={`pill-switch-btn ${mode === 'practice' ? 'active' : ''}`}
              onClick={() => switchMode('practice')}
            >
              Tập viết chấm nét (書き取り)
            </button>
          </div>
          <button type="button" className="link-action" onClick={onClose}>
            Đóng khung tập viết
          </button>
        </div>
      </div>

      <div className="stroke-stage-grid">
        <div className="stroke-canvas-frame">
          <svg
            ref={svgRef}
            viewBox="0 0 109 109"
            className={`stroke-svg-main ${mode === 'practice' && !practiceCompleted ? 'stroke-svg-interactive' : ''}`}
            role="img"
            aria-label={
              mode === 'practice'
                ? `Khung tập viết chữ ${item.kanji}, nét ${Math.min(practiceIdx + 1, strokes.length)} trên ${strokes.length}`
                : `Chữ ${item.kanji} nét thứ ${safeStep + 1} trên ${strokes.length}`
            }
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={(e) => finishCurrentStroke(e, false)}
            onPointerCancel={(e) => finishCurrentStroke(e, true)}
          >
            <line x1="0" y1="54.5" x2="109" y2="54.5" className="stroke-guide-line" />
            <line x1="54.5" y1="0" x2="54.5" y2="109" className="stroke-guide-line" />

            {mode === 'watch' ? (
              <>
                {strokes.map((st, idx) => (
                  <path key={`ghost-${idx}`} d={st.d} className="stroke-path-ghost" />
                ))}

                {strokes.slice(0, safeStep).map((st, idx) => (
                  <path key={`done-${idx}`} d={st.d} className="stroke-path-done" />
                ))}

                {activeStroke && (
                  <>
                    <path key={`active-${safeStep}`} d={activeStroke.d} className="stroke-path-active" />
                    <text x={activeStroke.nx} y={activeStroke.ny} className="stroke-num-label">
                      {safeStep + 1}
                    </text>
                  </>
                )}
              </>
            ) : (
              <>
                {showGhostGuide &&
                  strokes.slice(practiceIdx).map((st, idx) => (
                    <path key={`pghost-${idx}`} d={st.d} className="stroke-path-ghost" />
                  ))}

                {strokes.slice(0, practiceIdx).map((st, idx) => (
                  <path key={`pdone-${idx}`} d={st.d} className="stroke-path-done" />
                ))}

                {targetPracticeStroke && (
                  <>
                    <path
                      ref={expectedPathRef}
                      d={targetPracticeStroke.d}
                      className="stroke-path-measure"
                    />
                    {showGhostGuide && (
                      <>
                        <circle
                          cx={targetPracticeStroke.nx}
                          cy={targetPracticeStroke.ny}
                          r="3.2"
                          className="stroke-start-dot"
                        />
                        <text x={targetPracticeStroke.nx} y={targetPracticeStroke.ny} className="stroke-num-label">
                          {practiceIdx + 1}
                        </text>
                      </>
                    )}
                  </>
                )}

                {drawingPoints.length >= 2 && (
                  <polyline points={userPolylineStr} className="stroke-path-user" />
                )}
              </>
            )}
          </svg>
        </div>

        <div className="stack-md">
          <div className="stack-sm">
            <div className="title-item">
              Chữ {item.kanji} ({item.sinoViet}) · Tổng {strokes.length} nét
            </div>
            <div className="text-muted text-sm">Cấu tạo chiết tự: {item.components}</div>
            <div className="text-muted text-xs">
              {mode === 'practice'
                ? 'Kéo chuột hoặc ngón tay trực tiếp trên khung ô chữ theo đúng thứ tự và chiều nét chuẩn. Chấm điểm từng nét tự động.'
                : 'Nét màu đỏ chu sa kèm số thứ tự là nét đang đặt bút; các nét màu mực đen là nét đã viết xong.'}
            </div>
          </div>

          {mode === 'watch' ? (
            <div className="row-wrap">
              <button type="button" className="btn btn-primary btn-sm" onClick={handleReplay}>
                Viết động từ nét 1
              </button>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => setPlaying((p) => !p)}
                disabled={safeStep >= strokes.length - 1 && !playing}
              >
                {playing ? 'Tạm dừng' : 'Tiếp tục chạy'}
              </button>
              <button
                type="button"
                className="btn btn-sm"
                disabled={safeStep <= 0}
                onClick={() => {
                  setPlaying(false);
                  setStepIdx((i) => Math.max(0, i - 1));
                }}
              >
                ← Nét trước
              </button>
              <button
                type="button"
                className="btn btn-sm"
                disabled={safeStep >= strokes.length - 1}
                onClick={() => {
                  setPlaying(false);
                  setStepIdx((i) => Math.min(strokes.length - 1, i + 1));
                }}
              >
                Nét sau →
              </button>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => {
                  setPlaying(false);
                  setStepIdx(strokes.length - 1);
                }}
              >
                Hiện trọn chữ
              </button>
            </div>
          ) : (
            <div className="stack-sm">
              <div className="row-wrap">
                <button type="button" className="btn btn-primary btn-sm" onClick={handleResetPractice}>
                  Viết lại từ đầu
                </button>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => setShowGhostGuide((g) => !g)}
                >
                  {showGhostGuide ? 'Ẩn nét mờ dẫn hướng' : 'Hiện nét mờ dẫn hướng'}
                </button>
              </div>
              <div className="paper-sheet text-sm" role="status" aria-live="polite">
                {practiceCompleted ? (
                  <span className="text-success font-semibold">
                    Hoàn tất trọn bộ {strokes.length}/{strokes.length} nét chữ {item.kanji} · Độ khớp trung bình {avgScore}%
                  </span>
                ) : lastEval ? (
                  <span className={lastEval.passed ? 'text-success font-semibold' : 'text-danger'}>
                    {lastEval.feedbackVi}
                  </span>
                ) : (
                  <span className="text-muted">
                    Đặt bút tại chấm đỏ số 1 và kéo nét đầu tiên.
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {mode === 'watch' && (
        <div className="stroke-steps-strip" role="list" aria-label="Tiến trình từng nét từ đầu đến cuối">
          {strokes.map((_, idx) => {
            const isCurrent = idx === safeStep;
            return (
              <button
                key={`mini-${idx}`}
                type="button"
                role="listitem"
                className={`stroke-mini-btn ${isCurrent ? 'active' : ''}`}
                aria-label={`Xem nét thứ ${idx + 1}`}
                onClick={() => {
                  setPlaying(false);
                  setStepIdx(idx);
                }}
              >
                <svg viewBox="0 0 109 109" className="stroke-svg-mini" aria-hidden="true">
                  {strokes.slice(0, idx).map((s, j) => (
                    <path key={j} d={s.d} className="stroke-mini-done" />
                  ))}
                  <path d={strokes[idx].d} className="stroke-mini-current" />
                </svg>
                <span className="mono-folio stroke-mini-index">{idx + 1}</span>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
