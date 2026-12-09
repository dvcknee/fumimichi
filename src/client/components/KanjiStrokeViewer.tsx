import { useEffect, useState } from 'react';
import { loadKanjiStrokesModule } from '../../content/index';
import type { KanjiStrokeSpec } from '../../content/kanji_strokes';
import type { KanjiBreakdownItem } from '../../domain/types';

interface KanjiStrokeViewerProps {
  item: KanjiBreakdownItem;
  onClose: () => void;
}

export function KanjiStrokeViewer({ item, onClose }: KanjiStrokeViewerProps) {
  const [strokes, setStrokes] = useState<ReadonlyArray<KanjiStrokeSpec> | null>(null);
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [playing, setPlaying] = useState<boolean>(true);

  useEffect(() => {
    let cancelled = false;
    setStepIdx(0);
    setPlaying(true);
    loadKanjiStrokesModule().then((mod) => {
      if (cancelled) return;
      const found = mod.KANJI_STROKES[item.kanji] ?? [];
      setStrokes(found);
    });
    return () => {
      cancelled = true;
    };
  }, [item.kanji]);

  useEffect(() => {
    if (!playing || !strokes || strokes.length === 0) return;
    const timer = window.setTimeout(() => {
      if (stepIdx + 1 < strokes.length) {
        setStepIdx((prev) => prev + 1);
      } else {
        setPlaying(false);
      }
    }, 520);
    return () => window.clearTimeout(timer);
  }, [playing, stepIdx, strokes]);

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

  function handleReplay() {
    setStepIdx(0);
    setPlaying(true);
  }

  return (
    <section className="ruled-callout stack-md" aria-label={`Thứ tự nét viết chữ ${item.kanji}`}>
      <div className="row-between hairline-bottom">
        <div className="row-wrap">
          <span className="kicker">筆順図解 · THỨ TỰ NÉT VIẾT CHUẨN NHẬT (KANJIVG)</span>
          <span className="sino-tag">
            {item.kanji} [{item.sinoViet}]
          </span>
          <span className="mono-folio text-xs text-muted">
            Nét {safeStep + 1} / {strokes.length}
          </span>
        </div>
        <button type="button" className="link-action" onClick={onClose}>
          Đóng khung tập viết
        </button>
      </div>

      <div className="stroke-stage-grid">
        <div className="stroke-canvas-frame">
          <svg
            viewBox="0 0 109 109"
            className="stroke-svg-main"
            role="img"
            aria-label={`Chữ ${item.kanji} nét thứ ${safeStep + 1} trên ${strokes.length}`}
          >
            <line x1="0" y1="54.5" x2="109" y2="54.5" className="stroke-guide-line" />
            <line x1="54.5" y1="0" x2="54.5" y2="109" className="stroke-guide-line" />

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
          </svg>
        </div>

        <div className="stack-md">
          <div className="stack-sm">
            <div className="title-item">
              Chữ {item.kanji} ({item.sinoViet}) · Tổng {strokes.length} nét
            </div>
            <div className="text-muted text-sm">Cấu tạo chiết tự: {item.components}</div>
            <div className="text-muted text-xs">
              Nét màu đỏ chu sa kèm số thứ tự là nét đang đặt bút; các nét màu mực đen là nét đã viết xong.
            </div>
          </div>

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
        </div>
      </div>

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
    </section>
  );
}
