import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { loadKanaChartModule } from '../../content/index';
import type { ConfusableKanaPair, KanaCell, KanaRow } from '../../content/kana_chart';
import { evaluateActiveRecallAttempt } from '../../domain/romaji';
import type { UserProgressState } from '../../domain/types';
import { speakJapanese } from '../storage';
import { IconVolume } from './Icons';

type KanaTab = 'seion' | 'dakuten' | 'yoon' | 'pairs';
type ScriptDisplay = 'both' | 'hira' | 'kata';

interface KanaChartData {
  SEION_ROWS: KanaRow[];
  DAKUTEN_ROWS: KanaRow[];
  YOON_ROWS: KanaRow[];
  CONFUSABLE_KATAKANA_PAIRS: ConfusableKanaPair[];
}

interface KanaChartViewProps {
  progress: UserProgressState;
  onBackToRoadmap: () => void;
  onBookmarkCard: (
    cardId: string,
    customPayload?: { headword: string; reading: string; meaningVi: string; examplePlain: string }
  ) => void;
}

const SEION_HEADERS = ['あ段 (a)', 'い段 (i)', 'う段 (u)', 'え段 (e)', 'お段 (o)'];
const YOON_HEADERS = ['ゃ段 (ya)', 'ゅ段 (yu)', 'ょ段 (yo)'];

export function KanaChartView({
  progress,
  onBackToRoadmap,
  onBookmarkCard,
}: KanaChartViewProps) {
  const [data, setData] = useState<KanaChartData | null>(null);
  const [tab, setTab] = useState<KanaTab>('seion');
  const [scriptDisplay, setScriptDisplay] = useState<ScriptDisplay>('both');
  const [selectedCell, setSelectedCell] = useState<KanaCell | null>(null);
  const [voiceMissing, setVoiceMissing] = useState<boolean>(false);

  const [drillQueue, setDrillQueue] = useState<KanaCell[]>([]);
  const [drillIdx, setDrillIdx] = useState<number>(0);
  const [drillInput, setDrillInput] = useState<string>('');
  const [drillFeedback, setDrillFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [drillScore, setDrillScore] = useState<number>(0);

  useEffect(() => {
    let cancelled = false;
    loadKanaChartModule().then((mod) => {
      if (cancelled) return;
      setData(mod);
      const first = mod.SEION_ROWS[0]?.cells[0] ?? null;
      setSelectedCell(first);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  function playAudio(text: string) {
    if (speakJapanese(text) === 'missing_voice') {
      setVoiceMissing(true);
    }
  }

  const activeRows: KanaRow[] = useMemo(() => {
    if (!data) return [];
    if (tab === 'seion') return data.SEION_ROWS;
    if (tab === 'dakuten') return data.DAKUTEN_ROWS;
    if (tab === 'yoon') return data.YOON_ROWS;
    return [];
  }, [data, tab]);

  const flatActiveCells: KanaCell[] = useMemo(() => {
    const out: KanaCell[] = [];
    for (const row of activeRows) {
      for (const cell of row.cells) {
        if (cell) out.push(cell);
      }
    }
    return out;
  }, [activeRows]);

  function startQuickDrill() {
    if (flatActiveCells.length === 0) return;
    const pool = [...flatActiveCells];
    // Deterministic Fisher-Yates shuffle seeded by Date.now()
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = pool[i];
      pool[i] = pool[j];
      pool[j] = tmp;
    }
    setDrillQueue(pool.slice(0, 5));
    setDrillIdx(0);
    setDrillInput('');
    setDrillFeedback(null);
    setDrillScore(0);
  }

  function handleSelectCell(cell: KanaCell) {
    setSelectedCell(cell);
    playAudio(cell.hira);
  }

  const currentDrillCell = drillQueue[drillIdx];
  const drillFinished = drillQueue.length > 0 && drillIdx >= drillQueue.length;

  function handleDrillSubmit(e: FormEvent) {
    e.preventDefault();
    if (!currentDrillCell) return;
    if (drillFeedback) {
      setDrillIdx((i) => i + 1);
      setDrillInput('');
      setDrillFeedback(null);
      return;
    }
    const res = evaluateActiveRecallAttempt(
      drillInput,
      currentDrillCell.hira,
      currentDrillCell.romaji
    );
    if (res.status === 'nudge') {
      setDrillFeedback({ ok: false, text: res.nudgeMessage ?? 'Hãy gõ bằng Romaji hoặc Kana.' });
      return;
    }
    if (res.correct) {
      setDrillScore((s) => s + 1);
      playAudio(currentDrillCell.hira);
      setDrillFeedback({
        ok: true,
        text: `Chính xác: ${currentDrillCell.hira} / ${currentDrillCell.kata} (${currentDrillCell.romaji}) · Bấm Tiếp tục`,
      });
    } else {
      setDrillFeedback({
        ok: false,
        text: `Đáp án chuẩn: ${currentDrillCell.hira} / ${currentDrillCell.kata} (${currentDrillCell.romaji}) · Bấm Tiếp tục`,
      });
    }
  }

  if (!data) {
    return (
      <section className="paper-sheet stack-sm" aria-live="polite">
        <span className="kicker">五十音図 · ĐANG MỞ BẢNG CHỮ CÁI</span>
        <h1 className="title-section">Đang dàn trang Bảng 50 âm Hiragana & Katakana...</h1>
      </section>
    );
  }

  const colHeaders = tab === 'yoon' ? YOON_HEADERS : SEION_HEADERS;
  const sampleBookmarkId = selectedCell ? `kana-ref-${selectedCell.romaji}` : '';
  const sampleSaved = sampleBookmarkId ? Boolean(progress.srsDeck[sampleBookmarkId]) : false;

  return (
    <div className="book-spread">
      <aside className="book-spine" aria-hidden="true">
        <span>文道・五十音図総覧</span>
        <span className="book-spine-accent">平仮名・片仮名</span>
      </aside>

      <div className="stack-xl">
        <header className="stack-sm section-divider-bottom">
          <div className="row-between">
            <button type="button" className="link-action" onClick={onBackToRoadmap}>
              ← Về mục lục Quyển 零 · Kana
            </button>
            <div className="row-wrap" role="group" aria-label="Chế độ hiển thị mặt chữ">
              <button
                type="button"
                className={`btn btn-sm ${scriptDisplay === 'both' ? 'btn-soft' : ''}`}
                onClick={() => setScriptDisplay('both')}
              >
                Song song (あ / ア)
              </button>
              <button
                type="button"
                className={`btn btn-sm ${scriptDisplay === 'hira' ? 'btn-soft' : ''}`}
                onClick={() => setScriptDisplay('hira')}
              >
                Chỉ Hiragana (あ)
              </button>
              <button
                type="button"
                className={`btn btn-sm ${scriptDisplay === 'kata' ? 'btn-soft' : ''}`}
                onClick={() => setScriptDisplay('kata')}
              >
                Chỉ Katakana (ア)
              </button>
            </div>
          </div>

          <span className="kicker">五十音図 · BẢNG TRA CỨU & PHÁT ÂM TOÀN BỘ HỆ CHỮ KANA</span>
          <h1 className="title-section">
            Bảng 50 âm Hiragana & Katakana (104 âm tiết chuẩn)
          </h1>
          <p className="text-muted prose-measure text-sm">
            Bấm trực tiếp vào bất kỳ ô chữ nào trong bảng để nghe phát âm, xem đối chiếu chữ mềm (Hiragana) với chữ cứng (Katakana) trên ô tập viết và kẹp từ mẫu vào Sổ ôn tập.
          </p>
        </header>

        {voiceMissing && (
          <div className="voice-notice">
            Trình duyệt hoặc hệ điều hành hiện chưa cài gói giọng tiếng Nhật (ja-JP). Bạn có thể cài gói ngôn ngữ Japanese trong Cài đặt máy để nghe phát âm trực tiếp.
          </div>
        )}

        <div className="volume-strip" role="tablist" aria-label="Phân nhóm bảng chữ Kana">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'seion'}
            className={`volume-tab ${tab === 'seion' ? 'active' : ''}`}
            onClick={() => {
              setTab('seion');
              setDrillQueue([]);
              setSelectedCell(data.SEION_ROWS[0]?.cells[0] ?? null);
            }}
          >
            清音 · Âm cơ bản (46)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'dakuten'}
            className={`volume-tab ${tab === 'dakuten' ? 'active' : ''}`}
            onClick={() => {
              setTab('dakuten');
              setDrillQueue([]);
              setSelectedCell(data.DAKUTEN_ROWS[0]?.cells[0] ?? null);
            }}
          >
            濁音・半濁音 · Âm đục & bán đục (25)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'yoon'}
            className={`volume-tab ${tab === 'yoon' ? 'active' : ''}`}
            onClick={() => {
              setTab('yoon');
              setDrillQueue([]);
              setSelectedCell(data.YOON_ROWS[0]?.cells[0] ?? null);
            }}
          >
            拗音 · Âm ghép nhỏ (24)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'pairs'}
            className={`volume-tab ${tab === 'pairs' ? 'active' : ''}`}
            onClick={() => {
              setTab('pairs');
              setDrillQueue([]);
            }}
          >
            弁別 · 6 cặp Katakana dễ nhầm
          </button>
        </div>

        {tab !== 'pairs' && selectedCell && (
          <section className="paper-sheet stack-md" aria-label="Chi tiết con chữ đang chọn">
            <div className="row-between hairline-bottom">
              <div className="row-wrap">
                <span className="rubric-tag">CON CHỮ ĐANG CHỌN</span>
                <span className="mono-folio font-semibold">ROMAJI: {selectedCell.romaji.toUpperCase()}</span>
              </div>
              <div className="row-wrap">
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => playAudio(selectedCell.hira)}
                >
                  <IconVolume size={13} /> Phát âm chữ ({selectedCell.romaji})
                </button>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={startQuickDrill}
                >
                  Khảo nhanh 5 chữ ngẫu nhiên
                </button>
              </div>
            </div>

            <div className="kana-inspector-grid">
              <div className="row-wrap">
                <div className="stack-sm">
                  <span className="kicker">平仮名 · HIRAGANA</span>
                  <div className="genko-box genko-box-lg" aria-hidden="true">
                    <span className="kanji-glyph">{selectedCell.hira}</span>
                  </div>
                </div>
                <div className="stack-sm">
                  <span className="kicker">片仮名 · KATAKANA</span>
                  <div className="genko-box genko-box-lg" aria-hidden="true">
                    <span className="kanji-glyph">{selectedCell.kata}</span>
                  </div>
                </div>
              </div>

              <div className="stack-sm">
                <div className="row-between">
                  <div>
                    <span className="kicker">TỪ VỰNG MẪU GẮN VỚI ÂM NÀY</span>
                    <div className="title-section mt-xs">
                      <span className="jp-serif">{selectedCell.wordJp}</span>{' '}
                      <span className="text-muted text-sm">({selectedCell.wordReading})</span> · {selectedCell.wordVi}
                    </div>
                  </div>
                  <div className="row-wrap">
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => playAudio(selectedCell.wordJp)}
                    >
                      <IconVolume size={13} /> Nghe từ mẫu
                    </button>
                    <button
                      type="button"
                      className={`btn btn-sm ${sampleSaved ? 'btn-soft' : ''}`}
                      onClick={() =>
                        onBookmarkCard(sampleBookmarkId, {
                          headword: selectedCell.wordJp,
                          reading: selectedCell.wordReading,
                          meaningVi: selectedCell.wordVi,
                          examplePlain: `${selectedCell.hira} / ${selectedCell.kata} (${selectedCell.romaji})`,
                        })
                      }
                    >
                      {sampleSaved ? 'Đã kẹp Sổ ôn' : '+ Kẹp từ mẫu vào Sổ ôn'}
                    </button>
                  </div>
                </div>
                {selectedCell.note && (
                  <p className="text-muted prose-measure text-sm">
                    Lưu ý nét viết & phát âm: {selectedCell.note}
                  </p>
                )}
              </div>
            </div>
          </section>
        )}

        {tab !== 'pairs' && drillQueue.length > 0 && (
          <section className="ruled-callout stack-md" aria-label="Khảo nhanh phản xạ 5 chữ Kana">
            {!drillFinished && currentDrillCell ? (
              <>
                <div className="row-between">
                  <span className="kicker">
                    LUYỆN PHẢN XẠ MẶT CHỮ · CÂU {drillIdx + 1} / {drillQueue.length}
                  </span>
                  <button
                    type="button"
                    className="link-action"
                    onClick={() => setDrillQueue([])}
                  >
                    Đóng khung luyện nhanh
                  </button>
                </div>

                <div className="row-wrap">
                  <div className="genko-box genko-box-lg">
                    <span className="kanji-glyph">
                      {scriptDisplay === 'kata' ? currentDrillCell.kata : currentDrillCell.hira}
                    </span>
                  </div>
                  <form className="flex-fill stack-sm" onSubmit={handleDrillSubmit}>
                    <div className="field">
                      <label htmlFor="kana-quick-drill-input">
                        Gõ âm Romaji (hoặc Hiragana) của chữ bên trái rồi nhấn Enter
                      </label>
                      <div className="recall-input-row">
                        <div className="flex-fill">
                          <input
                            id="kana-quick-drill-input"
                            className="ink-input jp-sans"
                            type="text"
                            autoFocus
                            value={drillInput}
                            onChange={(e) => setDrillInput(e.target.value)}
                          />
                        </div>
                        <button type="submit" className="btn btn-primary btn-sm">
                          {drillFeedback ? 'Chữ tiếp theo →' : 'Đối chiếu'}
                        </button>
                      </div>
                    </div>
                    {drillFeedback && (
                      <div className={`text-sm font-semibold ${drillFeedback.ok ? 'text-success' : 'text-danger'}`}>
                        {drillFeedback.text}
                      </div>
                    )}
                  </form>
                </div>
              </>
            ) : (
              <div className="row-between">
                <div>
                  <div className="title-item">
                    Hoàn thành khảo nhanh: đúng {drillScore} / {drillQueue.length} con chữ.
                  </div>
                  <div className="text-muted text-sm">
                    Bạn có thể đảo đề mới để luyện tiếp hoặc đóng khung này để tra bảng chữ.
                  </div>
                </div>
                <div className="row-wrap">
                  <button type="button" className="btn btn-primary btn-sm" onClick={startQuickDrill}>
                    Đảo 5 chữ khác
                  </button>
                  <button type="button" className="btn btn-sm" onClick={() => setDrillQueue([])}>
                    Đóng
                  </button>
                </div>
              </div>
            )}
          </section>
        )}

        {tab !== 'pairs' ? (
          <div className="kana-table-scroll">
            <table className="kana-matrix" aria-label="Bảng chữ cái Kana">
              <thead>
                <tr>
                  <th scope="col" className="kana-row-head">Hàng</th>
                  {colHeaders.map((h) => (
                    <th key={h} scope="col">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {activeRows.map((row) => (
                  <tr key={row.rowLabel}>
                    <th scope="row" className="kana-row-head">
                      <div className="jp-serif font-semibold">{row.rowLabel}</div>
                      <div className="kicker">{row.consonantHint}</div>
                    </th>
                    {row.cells.map((cell, idx) => {
                      if (!cell) {
                        return (
                          <td key={`${row.rowLabel}-empty-${idx}`} className="kana-empty-slot" aria-hidden="true">
                            ·
                          </td>
                        );
                      }
                      const isSelected = selectedCell?.romaji === cell.romaji && selectedCell?.hira === cell.hira;
                      return (
                        <td key={cell.hira}>
                          <button
                            type="button"
                            className={`kana-cell-btn ${isSelected ? 'active' : ''}`}
                            onClick={() => handleSelectCell(cell)}
                          >
                            <span className="kana-cell-glyphs jp-serif">
                              {scriptDisplay === 'both' && (
                                <>
                                  <span>{cell.hira}</span>
                                  <span className="kana-cell-sub">{cell.kata}</span>
                                </>
                              )}
                              {scriptDisplay === 'hira' && <span>{cell.hira}</span>}
                              {scriptDisplay === 'kata' && <span>{cell.kata}</span>}
                            </span>
                            <span className="mono-folio kana-cell-romaji">{cell.romaji}</span>
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <section className="stack-md" aria-label="Sáu cặp chữ Katakana dễ nhầm lẫn">
            {data.CONFUSABLE_KATAKANA_PAIRS.map((pair) => (
              <article key={pair.id} className="paper-sheet stack-sm">
                <div className="row-between hairline-bottom">
                  <div className="row-wrap">
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => playAudio(pair.leftHira)}
                    >
                      <strong className="jp-serif dict-headword">{pair.leftKata}</strong>
                      <span className="text-muted">({pair.leftHira} · {pair.leftRomaji})</span>
                      <IconVolume size={13} />
                    </button>
                    <span className="kicker">ĐỐI CHIẾU VỚI</span>
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => playAudio(pair.rightHira)}
                    >
                      <strong className="jp-serif dict-headword">{pair.rightKata}</strong>
                      <span className="text-muted">({pair.rightHira} · {pair.rightRomaji})</span>
                      <IconVolume size={13} />
                    </button>
                  </div>
                </div>
                <p className="prose-measure text-sm">{pair.tipVi}</p>
                <div className="text-muted jp-sans text-xs">Ví dụ đối chứng: {pair.examplePairVi}</div>
              </article>
            ))}
          </section>
        )}
      </div>
    </div>
  );
}
