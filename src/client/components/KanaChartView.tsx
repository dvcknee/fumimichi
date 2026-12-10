import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { loadKanaChartModule } from '../../content/index';
import type { ConfusableKanaPair, KanaCell, KanaRow } from '../../content/kana_chart';
import { evaluateActiveRecallAttempt } from '../../domain/romaji';
import type { UserProgressState } from '../../domain/types';
import { speakJapanese } from '../storage';
import { IconVolume } from './Icons';

type KanaTab = 'seion' | 'dakuten' | 'yoon' | 'gairaigo' | 'pairs';
type ScriptDisplay = 'both' | 'hira' | 'kata';
type KanaDrillMode = 'visual' | 'audio';

interface KanaChartData {
  SEION_ROWS: KanaRow[];
  DAKUTEN_ROWS: KanaRow[];
  YOON_ROWS: KanaRow[];
  EXTENDED_KATAKANA_ROWS: KanaRow[];
  CONFUSABLE_KATAKANA_PAIRS: ConfusableKanaPair[];
  CONFUSABLE_HIRAGANA_PAIRS: ConfusableKanaPair[];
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
const GAIRAIGO_HEADERS = ['列 1 (a)', '列 2 (i / e)', '列 3 (u / je)', '列 4 (e / di)', '列 5 (o / dyu)'];

function buildAudioKanaChoices(target: KanaCell, pool: KanaCell[], stepIdx: number): KanaCell[] {
  const others = pool.filter((c) => !(c.romaji === target.romaji && c.hira === target.hira));
  const targetLast = target.romaji.slice(-1);
  const targetFirst = target.romaji[0] ?? '';

  const ranked = others
    .map((cell, idx) => {
      let sim = 0;
      if (cell.romaji.slice(-1) === targetLast) sim += 2;
      if ((cell.romaji[0] ?? '') === targetFirst) sim += 2;
      const tieBreak = (idx * 7 + stepIdx * 13 + target.hira.charCodeAt(0)) % 17;
      return { cell, weight: sim * 20 + tieBreak };
    })
    .sort((a, b) => b.weight - a.weight)
    .slice(0, 3)
    .map((item) => item.cell);

  const combined = [target, ...ranked];
  const shift = (stepIdx * 3 + target.romaji.charCodeAt(0)) % combined.length;
  return combined.map((_, i) => combined[(i + shift) % combined.length]);
}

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

  const [drillSize, setDrillSize] = useState<5 | 10 | 15>(5);
  const [drillMode, setDrillMode] = useState<KanaDrillMode>('visual');
  const [drillQueue, setDrillQueue] = useState<KanaCell[]>([]);
  const [drillIdx, setDrillIdx] = useState<number>(0);
  const [drillInput, setDrillInput] = useState<string>('');
  const [selectedAudioKey, setSelectedAudioKey] = useState<string | null>(null);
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
    if (tab === 'gairaigo') return data.EXTENDED_KATAKANA_ROWS;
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

  function startQuickDrill(targetMode: KanaDrillMode = drillMode, targetSize: 5 | 10 | 15 = drillSize) {
    if (flatActiveCells.length === 0) return;
    const pool = [...flatActiveCells];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = pool[i];
      pool[i] = pool[j];
      pool[j] = tmp;
    }
    const picked = pool.slice(0, Math.min(targetSize, pool.length));
    setDrillMode(targetMode);
    setDrillSize(targetSize);
    setDrillQueue(picked);
    setDrillIdx(0);
    setDrillInput('');
    setSelectedAudioKey(null);
    setDrillFeedback(null);
    setDrillScore(0);
    if (targetMode === 'audio' && picked[0]) {
      playAudio(tab === 'gairaigo' ? picked[0].kata : picked[0].hira);
    }
  }

  function handleSelectCell(cell: KanaCell) {
    setSelectedCell(cell);
    playAudio(tab === 'gairaigo' ? cell.kata : cell.hira);
  }

  const currentDrillCell = drillQueue[drillIdx];
  const drillFinished = drillQueue.length > 0 && drillIdx >= drillQueue.length;

  const audioChoices = useMemo(() => {
    if (drillMode !== 'audio' || !currentDrillCell) return [];
    return buildAudioKanaChoices(currentDrillCell, flatActiveCells, drillIdx);
  }, [drillMode, currentDrillCell, flatActiveCells, drillIdx]);

  function advanceDrillQuestion() {
    const nextIdx = drillIdx + 1;
    setDrillIdx(nextIdx);
    setDrillInput('');
    setSelectedAudioKey(null);
    setDrillFeedback(null);
    if (drillMode === 'audio' && drillQueue[nextIdx]) {
      playAudio(tab === 'gairaigo' ? drillQueue[nextIdx].kata : drillQueue[nextIdx].hira);
    }
  }

  function handleSelectAudioChoice(choice: KanaCell) {
    if (!currentDrillCell || drillFeedback) return;
    const key = `${choice.hira}-${choice.romaji}`;
    setSelectedAudioKey(key);
    const isRight =
      choice.hira === currentDrillCell.hira && choice.romaji === currentDrillCell.romaji;
    if (isRight) {
      setDrillScore((s) => s + 1);
    }
    playAudio(tab === 'gairaigo' ? currentDrillCell.kata : currentDrillCell.hira);
    setDrillFeedback({
      ok: isRight,
      text: isRight
        ? `Chính xác: ${currentDrillCell.hira} / ${currentDrillCell.kata} (${currentDrillCell.romaji}) · Ví dụ: ${currentDrillCell.wordJp} (${currentDrillCell.wordVi})`
        : `Chưa đúng (bạn chọn ${choice.hira} / ${choice.kata} · ${choice.romaji}) · Đáp án chuẩn: ${currentDrillCell.hira} / ${currentDrillCell.kata} (${currentDrillCell.romaji})`,
    });
  }

  function handleDrillSubmit(e: FormEvent) {
    e.preventDefault();
    if (!currentDrillCell) return;
    if (drillFeedback) {
      advanceDrillQuestion();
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
      playAudio(tab === 'gairaigo' ? currentDrillCell.kata : currentDrillCell.hira);
      setDrillFeedback({
        ok: true,
        text: `Chính xác: ${currentDrillCell.hira} / ${currentDrillCell.kata} (${currentDrillCell.romaji}) · Ví dụ: ${currentDrillCell.wordJp} (${currentDrillCell.wordVi})`,
      });
    } else {
      setDrillFeedback({
        ok: false,
        text: `Đáp án chuẩn: ${currentDrillCell.hira} / ${currentDrillCell.kata} (${currentDrillCell.romaji}) · Ví dụ: ${currentDrillCell.wordJp} (${currentDrillCell.wordVi})`,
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

  const colHeaders =
    tab === 'yoon'
      ? YOON_HEADERS
      : tab === 'gairaigo'
        ? GAIRAIGO_HEADERS
        : SEION_HEADERS;
  const sampleBookmarkId = selectedCell ? `kana-ref-${selectedCell.romaji}` : '';
  const sampleSaved = sampleBookmarkId ? Boolean(progress.srsDeck[sampleBookmarkId]) : false;

  return (
    <div className="book-spread">
      <aside className="book-spine" aria-hidden="true">
        <span>文道・五十音図総覧</span>
        <span className="book-spine-accent">平仮名・片仮名・外来音</span>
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

          <span className="kicker">五十音図 · BẢNG TRA CỨU, ÂM NGOẠI LAI & NGHE ĐOÁN CHỮ KANA</span>
          <h1 className="title-section">
            Hệ thống Hiragana, Katakana, Âm ghép ngoại lai & 12 cặp chữ dễ nhầm
          </h1>
          <p className="text-muted prose-measure text-sm">
            Bấm vào bất kỳ ô chữ nào để nghe phát âm, tra từ mẫu trên ô tập viết, hoặc mở khung khảo bài 5 / 10 / 15 chữ theo cả hai chiều: nhìn mặt chữ gõ âm đọc và nghe phát âm đoán chữ (聴き取り).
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
            濁音・半濁音 · Âm đục (25)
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
            aria-selected={tab === 'gairaigo'}
            className={`volume-tab ${tab === 'gairaigo' ? 'active' : ''}`}
            onClick={() => {
              setTab('gairaigo');
              setDrillQueue([]);
              setSelectedCell(data.EXTENDED_KATAKANA_ROWS[0]?.cells[0] ?? null);
            }}
          >
            外来音 · Katakana ngoại lai (19)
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
            弁別 · 12 cặp chữ dễ nhầm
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
                  onClick={() => playAudio(tab === 'gairaigo' ? selectedCell.kata : selectedCell.hira)}
                >
                  <IconVolume size={13} /> Phát âm chữ ({selectedCell.romaji})
                </button>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => startQuickDrill(drillMode, drillSize)}
                >
                  Mở khảo bài phản xạ ({drillSize} chữ)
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
                      {selectedCell.wordReading !== selectedCell.wordJp && (
                        <span className="text-muted text-sm">({selectedCell.wordReading}) </span>
                      )}
                      · {selectedCell.wordVi}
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

                <div className="split-2 pt-xs">
                  <div className="field">
                    <label htmlFor="kana-drill-mode-select">Chiều khảo bài Kana</label>
                    <select
                      id="kana-drill-mode-select"
                      className="select"
                      value={drillMode}
                      onChange={(e) => {
                        const nextMode = e.target.value as KanaDrillMode;
                        setDrillMode(nextMode);
                        if (drillQueue.length > 0) {
                          startQuickDrill(nextMode, drillSize);
                        }
                      }}
                    >
                      <option value="visual">Nhìn mặt chữ → Gõ âm Romaji / Kana</option>
                      <option value="audio">聴き取り · Nghe âm đọc → Nhận diện đúng mặt chữ Kana</option>
                    </select>
                  </div>

                  <div className="field">
                    <label htmlFor="kana-drill-size-select">Số lượng chữ mỗi lượt khảo</label>
                    <select
                      id="kana-drill-size-select"
                      className="select"
                      value={drillSize}
                      onChange={(e) => {
                        const nextSize = Number(e.target.value) as 5 | 10 | 15;
                        setDrillSize(nextSize);
                        if (drillQueue.length > 0) {
                          startQuickDrill(drillMode, nextSize);
                        }
                      }}
                    >
                      <option value={5}>Khảo nhanh 5 chữ</option>
                      <option value={10}>Khảo tiêu chuẩn 10 chữ</option>
                      <option value={15}>Khảo bền bỉ 15 chữ</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {tab !== 'pairs' && drillQueue.length > 0 && (
          <section className="ruled-callout stack-md" aria-label="Khảo phản xạ chữ Kana">
            {!drillFinished && currentDrillCell ? (
              <>
                <div className="row-between">
                  <span className="kicker">
                    {drillMode === 'audio' ? '聴き取り · NGHE ÂM ĐOÁN CHỮ' : 'LUYỆN PHẢN XẠ MẶT CHỮ'} · CÂU{' '}
                    {drillIdx + 1} / {drillQueue.length}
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
                      {drillMode === 'audio' && !drillFeedback
                        ? '?'
                        : tab === 'gairaigo' || scriptDisplay === 'kata'
                          ? currentDrillCell.kata
                          : currentDrillCell.hira}
                    </span>
                  </div>
                  {drillMode === 'audio' ? (
                    <div className="flex-fill stack-sm">
                      <div className="row-between">
                        <span className="text-sm font-semibold">
                          Nghe âm phát ra rồi bấm chọn đúng mặt chữ Kana tương ứng:
                        </span>
                        <button
                          type="button"
                          className="btn btn-sm"
                          onClick={() =>
                            playAudio(tab === 'gairaigo' ? currentDrillCell.kata : currentDrillCell.hira)
                          }
                        >
                          <IconVolume size={13} /> Nghe lại âm này
                        </button>
                      </div>
                      <div className="row-wrap" role="group" aria-label="Bốn lựa chọn mặt chữ Kana">
                        {audioChoices.map((choice) => {
                          const choiceKey = `${choice.hira}-${choice.romaji}`;
                          const isTarget =
                            choice.hira === currentDrillCell.hira &&
                            choice.romaji === currentDrillCell.romaji;
                          const isChosen = selectedAudioKey === choiceKey;
                          let cls = 'quiz-option jp-serif';
                          if (drillFeedback) {
                            if (isTarget) cls += ' correct';
                            else if (isChosen) cls += ' wrong';
                          }
                          const labelGlyph =
                            tab === 'gairaigo' || scriptDisplay === 'kata'
                              ? choice.kata
                              : scriptDisplay === 'hira'
                                ? choice.hira
                                : `${choice.hira} · ${choice.kata}`;
                          return (
                            <button
                              key={choiceKey}
                              type="button"
                              className={cls}
                              disabled={Boolean(drillFeedback)}
                              onClick={() => handleSelectAudioChoice(choice)}
                            >
                              <strong className="dict-headword">{labelGlyph}</strong>
                            </button>
                          );
                        })}
                      </div>
                      {drillFeedback && (
                        <div className="row-between pt-xs">
                          <div
                            className={`text-sm font-semibold ${drillFeedback.ok ? 'text-success' : 'text-danger'}`}
                          >
                            {drillFeedback.text}
                          </div>
                          <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            onClick={advanceDrillQuestion}
                          >
                            {drillIdx + 1 < drillQueue.length ? 'Âm tiếp theo →' : 'Xem kết quả'}
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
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
                  )}
                </div>
              </>
            ) : (
              <div className="row-between">
                <div>
                  <div className="title-item">
                    Hoàn thành lượt khảo: đúng {drillScore} / {drillQueue.length} âm tiết ({Math.round((drillScore / drillQueue.length) * 100)}%).
                  </div>
                  <div className="text-muted text-sm">
                    Bạn có thể đảo đề mới để luyện tiếp hoặc đổi sang chế độ Nghe âm đoán chữ.
                  </div>
                </div>
                <div className="row-wrap">
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => startQuickDrill(drillMode, drillSize)}
                  >
                    Đảo {drillSize} chữ khác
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
          <div className="stack-xs">
            <div className="kana-scroll-hint text-muted text-xs">
              Bấm ô chữ bất kỳ để nghe phát âm · Trên điện thoại có thể vuốt ngang bảng để xem đủ các cột →
            </div>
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
                        <td key={`${row.rowLabel}-${cell.romaji}`}>
                          <button
                            type="button"
                            className={`kana-cell-btn ${isSelected ? 'active' : ''}`}
                            onClick={() => handleSelectCell(cell)}
                          >
                            <span className="kana-cell-glyphs jp-serif">
                              {tab === 'gairaigo' ? (
                                <span>{cell.kata}</span>
                              ) : (
                                <>
                                  {scriptDisplay === 'both' && (
                                    <>
                                      <span>{cell.hira}</span>
                                      <span className="kana-cell-sub">{cell.kata}</span>
                                    </>
                                  )}
                                  {scriptDisplay === 'hira' && <span>{cell.hira}</span>}
                                  {scriptDisplay === 'kata' && <span>{cell.kata}</span>}
                                </>
                              )}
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
          </div>
        ) : (
          <section className="stack-xl" aria-label="Mười hai cặp chữ Katakana và Hiragana dễ nhầm lẫn">
            <div className="stack-md">
              <h2 className="title-item">Phần A · 6 cặp chữ cứng Katakana hay nhìn nhầm nhất</h2>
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
            </div>

            <div className="stack-md">
              <h2 className="title-item">Phần B · 6 cặp chữ mềm Hiragana có nét gần giống nhau</h2>
              {data.CONFUSABLE_HIRAGANA_PAIRS.map((pair) => (
                <article key={pair.id} className="paper-sheet stack-sm">
                  <div className="row-between hairline-bottom">
                    <div className="row-wrap">
                      <button
                        type="button"
                        className="btn btn-sm"
                        onClick={() => playAudio(pair.leftKata)}
                      >
                        <strong className="jp-serif dict-headword">{pair.leftKata}</strong>
                        <span className="text-muted">({pair.leftHira} · {pair.leftRomaji})</span>
                        <IconVolume size={13} />
                      </button>
                      <span className="kicker">ĐỐI CHIẾU VỚI</span>
                      <button
                        type="button"
                        className="btn btn-sm"
                        onClick={() => playAudio(pair.rightKata)}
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
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
