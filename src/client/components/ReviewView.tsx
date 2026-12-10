import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { LESSON_OUTLINES, LEVEL_METAS, loadAllCourseCards } from '../../content/index';
import {
  buildSrsAnkiTsv,
  computeStudyAnalytics,
  type SrsExportCardRow,
} from '../../domain/analytics';
import { parseBulkCustomCards } from '../../domain/progress';
import { evaluateActiveRecallAttempt, romajiToHiragana, type RecallAttemptOutcome } from '../../domain/romaji';
import { getDueSrsCards, isSrsLeech, scheduleSrsReview } from '../../domain/srs';
import type { CustomSrsCard, StudyCard, UserProgressState } from '../../domain/types';
import { getTodayYmd, speakJapanese } from '../storage';
import { IconVolume } from './Icons';
import { PitchDiagram } from './PitchDiagram';

interface ReviewViewProps {
  progress: UserProgressState;
  onReviewCardResult: (cardId: string, remembered: boolean) => void;
  onAddCustomCards: (cards: CustomSrsCard[]) => void;
  onDeleteCard: (cardId: string) => void;
}

interface UnifiedReviewCard {
  id: string;
  headword: string;
  reading: string;
  sinoViet?: string;
  pitchAccent?: number;
  meaningVi: string;
  examplePlain: string;
  box: number;
  lapses: number;
  leech: boolean;
}

export function ReviewView({
  progress,
  onReviewCardResult,
  onAddCustomCards,
  onDeleteCard,
}: ReviewViewProps) {
  const [recallInput, setRecallInput] = useState('');
  const [revealed, setRevealed] = useState(false);
  const [outcome, setOutcome] = useState<RecallAttemptOutcome | null>(null);
  const [voiceMissing, setVoiceMissing] = useState(false);

  const [headword, setHeadword] = useState('');
  const [reading, setReading] = useState('');
  const [meaning, setMeaning] = useState('');
  const [example, setExample] = useState('');

  const [bulkText, setBulkText] = useState('');
  const [formMsg, setFormMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [courseCards, setCourseCards] = useState<StudyCard[]>([]);
  const [deckBrowserOpen, setDeckBrowserOpen] = useState(false);
  const [deckSearch, setDeckSearch] = useState('');

  useEffect(() => {
    let cancelled = false;
    loadAllCourseCards().then((cards) => {
      if (!cancelled) {
        setCourseCards(cards);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const cardLookup = useMemo(() => {
    const map = new Map<
      string,
      {
        headword: string;
        reading: string;
        sinoViet?: string;
        pitchAccent?: number;
        meaningVi: string;
        examplePlain: string;
      }
    >();
    for (const c of courseCards) {
      map.set(c.id, {
        headword: c.headword,
        reading: c.reading,
        sinoViet: c.sinoViet,
        pitchAccent: c.pitchAccent,
        meaningVi: c.meaningVi,
        examplePlain: c.examplePlain,
      });
    }
    for (const c of progress.customCards) {
      map.set(c.id, {
        headword: c.headword,
        reading: c.reading,
        meaningVi: c.meaningVi,
        examplePlain: c.examplePlain,
      });
    }
    return map;
  }, [courseCards, progress.customCards]);

  const dueQueue: UnifiedReviewCard[] = useMemo(() => {
    const dueStates = getDueSrsCards(progress.srsDeck, new Date().toISOString());
    const out: UnifiedReviewCard[] = [];
    for (const st of dueStates) {
      const meta = cardLookup.get(st.cardId);
      if (meta) {
        out.push({
          id: st.cardId,
          ...meta,
          box: st.box,
          lapses: st.lapses,
          leech: isSrsLeech(st),
        });
      }
    }
    return out;
  }, [progress.srsDeck, cardLookup]);

  const activeCard = dueQueue[0];
  const activeSrsState = activeCard ? progress.srsDeck[activeCard.id] : undefined;
  const isPureKanaReading = activeCard
    ? /^[\u3040-\u309f\u30a0-\u30ffー・\s]+$/.test(activeCard.reading.trim())
    : true;
  const isLongPromptCard = activeCard
    ? activeCard.headword.length > 10 ||
      activeCard.id.startsWith('grammar-') ||
      activeCard.id.startsWith('quiz-miss-') ||
      activeCard.id.startsWith('exam-miss-')
    : false;
  const nextPassPreview = useMemo(() => {
    if (!activeSrsState) return null;
    return scheduleSrsReview(activeSrsState, true, new Date().toISOString());
  }, [activeSrsState]);

  const allSrsStates = Object.values(progress.srsDeck);
  const totalDeckCount = allSrsStates.length;
  const masteredCount = allSrsStates.filter((s) => s.box >= 3).length;
  const leechCount = allSrsStates.filter((s) => isSrsLeech(s)).length;

  const fullDeckItems = useMemo(() => {
    const nowMs = Date.now();
    const q = deckSearch.trim().toLowerCase();
    const hiraQ = q ? romajiToHiragana(q) : '';
    return Object.values(progress.srsDeck)
      .map((st) => {
        const meta = cardLookup.get(st.cardId);
        if (!meta) return null;
        const dueMs = Date.parse(st.dueAt);
        const isDueNow = Number.isNaN(dueMs) || dueMs <= nowMs;
        return {
          id: st.cardId,
          headword: meta.headword,
          reading: meta.reading,
          sinoViet: meta.sinoViet,
          meaningVi: meta.meaningVi,
          box: st.box,
          lapses: st.lapses,
          leech: isSrsLeech(st),
          dueYmd: st.dueAt.slice(0, 10),
          dueMs: Number.isNaN(dueMs) ? 0 : dueMs,
          isDueNow,
        };
      })
      .filter((row): row is NonNullable<typeof row> => {
        if (!row) return false;
        if (!q) return true;
        return (
          row.headword.toLowerCase().includes(q) ||
          row.reading.toLowerCase().includes(q) ||
          (hiraQ.length > 0 && row.reading.includes(hiraQ)) ||
          (row.sinoViet && row.sinoViet.toLowerCase().includes(q)) ||
          row.meaningVi.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => a.dueMs - b.dueMs);
  }, [progress.srsDeck, cardLookup, deckSearch]);

  const analytics = useMemo(
    () => computeStudyAnalytics(progress, LESSON_OUTLINES),
    [progress]
  );

  const exportableRows: SrsExportCardRow[] = useMemo(() => {
    const rows: SrsExportCardRow[] = [];
    for (const st of Object.values(progress.srsDeck)) {
      const meta = cardLookup.get(st.cardId);
      if (!meta) continue;
      rows.push({
        headword: meta.headword,
        reading: meta.reading,
        sinoViet: meta.sinoViet,
        meaningVi: meta.meaningVi,
        examplePlain: meta.examplePlain,
        box: st.box,
      });
    }
    return rows;
  }, [progress.srsDeck, cardLookup]);

  function handleExportTsv() {
    if (exportableRows.length === 0) return;
    const tsvContent = buildSrsAnkiTsv(exportableRows, {
      includeHeader: true,
      includeBom: true,
    });
    const blob = new Blob([tsvContent], {
      type: 'text/tab-separated-values;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `fumimichi-srs-deck-${getTodayYmd()}.tsv`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  }

  function playAudio(text: string) {
    if (speakJapanese(text) === 'missing_voice') {
      setVoiceMissing(true);
    }
  }

  function handleCheck(e: FormEvent) {
    e.preventDefault();
    if (!activeCard) return;
    const res = evaluateActiveRecallAttempt(recallInput, activeCard.reading);
    setOutcome(res);
    if (res.status !== 'nudge') {
      setRevealed(true);
    }
  }

  function handleGrade(remembered: boolean) {
    if (!activeCard) return;
    onReviewCardResult(activeCard.id, remembered);
    setRecallInput('');
    setRevealed(false);
    setOutcome(null);
  }

  function handleRemoveActiveCard() {
    if (!activeCard) return;
    onDeleteCard(activeCard.id);
    setRecallInput('');
    setRevealed(false);
    setOutcome(null);
  }

  function handleAddSingle(e: FormEvent) {
    e.preventDefault();
    setFormMsg(null);
    if (!headword.trim() || !reading.trim() || !meaning.trim()) {
      setFormMsg({ kind: 'err', text: 'Vui lòng điền đủ mặt chữ, cách đọc và nghĩa tiếng Việt.' });
      return;
    }
    const nowIso = new Date().toISOString();
    const card: CustomSrsCard = {
      id: `custom-${Date.now()}`,
      headword: headword.trim(),
      reading: romajiToHiragana(reading.trim()),
      meaningVi: meaning.trim(),
      examplePlain: example.trim(),
      createdAt: nowIso,
    };
    onAddCustomCards([card]);
    setHeadword('');
    setReading('');
    setMeaning('');
    setExample('');
    setFormMsg({ kind: 'ok', text: `Đã ghi thêm thẻ "${card.headword}" vào sổ ôn tập.` });
  }

  function handleBulkImport(e: FormEvent) {
    e.preventDefault();
    setFormMsg(null);
    try {
      const parsed = parseBulkCustomCards(bulkText, new Date().toISOString()).map((c) => ({
        ...c,
        reading: romajiToHiragana(c.reading),
      }));
      onAddCustomCards(parsed);
      setBulkText('');
      setFormMsg({ kind: 'ok', text: `Đã chép thành công ${parsed.length} thẻ mới vào sổ ôn tập.` });
    } catch (err) {
      setFormMsg({ kind: 'err', text: err instanceof Error ? err.message : 'Định dạng dòng chưa khớp.' });
    }
  }

  return (
    <div className="book-spread">
      <aside className="book-spine" aria-hidden="true">
        <span>文道・単語帳反復</span>
        <span className="book-spine-accent">記憶定着</span>
      </aside>

      <div className="stack-xl">
        <header className="row-between section-divider-bottom">
          <div>
            <span className="kicker">単語帳 · SỔ THẺ LẶP LẠI NGẮT QUÃNG (SRS)</span>
            <h1 className="title-section mt-xs">
              Ôn tập thẻ từ đến hạn
            </h1>
          </div>
          <div className="mono-folio text-muted text-xs">
            Đến hạn: <strong>{dueQueue.length}</strong> · Tổng kẹp: {totalDeckCount} · Nhớ sâu: {masteredCount} · Hay nhầm: {leechCount}
          </div>
        </header>

        {voiceMissing && (
          <div className="voice-notice">
            Hệ điều hành hiện chưa có gói giọng tiếng Nhật (ja-JP). Hãy cài thêm gói ngôn ngữ Japanese để nghe phát âm.
          </div>
        )}

        {activeCard ? (
          <section className="paper-sheet stack-lg">
            <div className="row-between">
              <div className="row-wrap">
                <span className="kicker">HỘP NHỚ BẬC {activeCard.box}</span>
                {activeCard.sinoViet && (
                  <span className="sino-tag">HÁN VIỆT: {activeCard.sinoViet}</span>
                )}
                {activeCard.leech && (
                  <span className="leech-tag">Hay nhầm · Quên {activeCard.lapses} lần</span>
                )}
              </div>
              <div className="row-wrap">
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => playAudio(activeCard.headword)}
                >
                  <IconVolume size={14} /> Phát âm
                </button>
                <button
                  type="button"
                  className="link-action danger"
                  onClick={handleRemoveActiveCard}
                >
                  Bỏ kẹp thẻ này
                </button>
              </div>
            </div>

            <div className={isLongPromptCard ? 'title-section jp-sans' : 'tango-headword'}>
              {activeCard.headword}
            </div>

            {isPureKanaReading ? (
              <form className="stack-sm" onSubmit={handleCheck}>
                <div className="field">
                  <label htmlFor="srs-recall-input">Gõ cách đọc Hiragana hoặc Romaji trên dòng kẻ</label>
                  <div className="recall-input-row">
                    <div className="flex-fill">
                      <input
                        id="srs-recall-input"
                        className="ink-input jp-sans"
                        type="text"
                        value={recallInput}
                        onChange={(e) => {
                          setRecallInput(e.target.value);
                          if (outcome?.status === 'nudge') {
                            setOutcome(null);
                          }
                        }}
                      />
                    </div>
                    <button type="submit" className="btn btn-soft">
                      Đối chiếu
                    </button>
                    {!revealed && (
                      <button
                        type="button"
                        className="btn"
                        onClick={() => setRevealed(true)}
                      >
                        Lật đáp án
                      </button>
                    )}
                  </div>
                </div>
                {recallInput.trim() && (
                  <div className="text-muted jp-sans text-xs">
                    Hiragana: <strong>{romajiToHiragana(recallInput, { finalizeTrailingN: false })}</strong>
                  </div>
                )}
              </form>
            ) : (
              !revealed && (
                <div className="row-between hairline-top">
                  <span className="text-muted text-sm">
                    Nhẩm lại cấu trúc hoặc đáp án chuẩn của mục trên trước khi mở lời giải đối chiếu.
                  </span>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setRevealed(true)}
                  >
                    Lật xem đáp án & Lời giải
                  </button>
                </div>
              )
            )}

            {outcome?.status === 'nudge' && (
              <div className="nudge-notice" role="status">{outcome.nudgeMessage}</div>
            )}

            {revealed && (
              <div className="stack-md hairline-top" aria-live="polite">
                {outcome && outcome.status !== 'nudge' && (
                  <strong className={outcome.correct ? 'text-success' : 'text-danger'}>
                    {outcome.correct ? 'Gõ chính xác' : `Âm đọc chuẩn: ${activeCard.reading}`}
                  </strong>
                )}
                {!isPureKanaReading && (
                  <div className="jp-sans font-semibold text-success">
                    Đáp án / Cấu trúc chuẩn: {activeCard.reading}
                  </div>
                )}
                <div className="row-between">
                  <div className="title-item">{activeCard.meaningVi}</div>
                  {isPureKanaReading && (
                    <PitchDiagram reading={activeCard.reading} downstep={activeCard.pitchAccent} />
                  )}
                </div>
                {activeCard.examplePlain && (
                  <div className="ruled-callout jp-serif">{activeCard.examplePlain}</div>
                )}
                <div className="row-wrap">
                  <button type="button" className="btn" onClick={() => handleGrade(false)}>
                    Chưa thuộc (Về Hộp 0 · Ôn lại sau 10 phút)
                  </button>
                  <button type="button" className="btn btn-primary" onClick={() => handleGrade(true)}>
                    Đã thuộc (Lên Hộp {nextPassPreview?.box ?? 1} · +{nextPassPreview?.intervalDays ?? 1} ngày
                    {activeCard.leech ? ' · nhịp ôn dày' : ''})
                  </button>
                </div>
              </div>
            )}
          </section>
        ) : (
          <div className="ruled-callout row-between">
            <div className="stack-sm prose-narrow">
              <div className="title-item">Sổ thẻ hôm nay đã ôn xong toàn bộ.</div>
              <div className="text-muted text-sm">
                Khi đọc bài mới trong Lộ trình hoặc tra mục từ trong Sổ tay, bạn có thể bấm "+ Kẹp Sổ ôn" để đưa từ khó vào đây, hoặc mở danh mục toàn bộ thẻ đang kẹp để rà soát lại.
              </div>
            </div>
            {totalDeckCount > 0 && (
              <button
                type="button"
                className="btn btn-soft btn-sm"
                onClick={() => setDeckBrowserOpen((v) => !v)}
              >
                {deckBrowserOpen
                  ? 'Thu gọn danh mục sổ thẻ'
                  : `Xem toàn bộ sổ thẻ (${totalDeckCount} thẻ)`}
              </button>
            )}
          </div>
        )}

        {totalDeckCount > 0 && (
          <section className="paper-sheet stack-md" aria-label="Danh mục toàn bộ thẻ đang kẹp trong Sổ ôn tập">
            <div className="row-between">
              <div>
                <span className="kicker">総カード一覧 · QUẢN LÝ TOÀN BỘ THẺ ĐANG KẸP ({totalDeckCount} THẺ)</span>
                <h2 className="title-item mt-xs">Tra cứu lịch hẹn ôn, bậc hộp nhớ và dọn thẻ đã thuộc kỹ</h2>
              </div>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => setDeckBrowserOpen((v) => !v)}
              >
                {deckBrowserOpen ? 'Thu gọn danh sách' : `Mở danh sách (${totalDeckCount} thẻ)`}
              </button>
            </div>

            {deckBrowserOpen && (
              <div className="stack-md hairline-top">
                <div className="field">
                  <label htmlFor="srs-deck-search">
                    Tìm thẻ đang kẹp trong sổ (Chữ Nhật / Hán Việt / Romaji / Nghĩa tiếng Việt)
                  </label>
                  <input
                    id="srs-deck-search"
                    className="input"
                    type="text"
                    value={deckSearch}
                    onChange={(e) => setDeckSearch(e.target.value)}
                  />
                </div>

                {fullDeckItems.length === 0 ? (
                  <p className="text-muted text-sm">Không có thẻ nào khớp từ khóa đang tìm.</p>
                ) : (
                  <div className="toc-list">
                    {fullDeckItems.slice(0, 80).map((item) => (
                      <div key={item.id} className="row-between ruled-list-row">
                        <div className="row-wrap">
                          <strong className="jp-serif dict-headword">{item.headword}</strong>
                          <span className="text-muted jp-sans">({item.reading})</span>
                          {item.sinoViet && <span className="sino-tag">[{item.sinoViet}]</span>}
                          <span>· {item.meaningVi}</span>
                        </div>
                        <div className="row-wrap">
                          <span className="rubric-tag">Hộp {item.box}</span>
                          {item.leech && <span className="leech-tag">Quên {item.lapses} lần</span>}
                          <span className={`mono-folio text-xs ${item.isDueNow ? 'text-danger font-semibold' : 'text-muted'}`}>
                            {item.isDueNow ? 'Đến hạn hôm nay' : `Hẹn ôn ${item.dueYmd}`}
                          </span>
                          <button
                            type="button"
                            className="btn btn-sm"
                            aria-label={`Nghe ${item.headword}`}
                            onClick={() => playAudio(item.headword)}
                          >
                            <IconVolume size={13} />
                          </button>
                          <button
                            type="button"
                            className="link-action danger text-xs"
                            onClick={() => onDeleteCard(item.id)}
                          >
                            Bỏ kẹp
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </section>
        )}

        <section className="okuzuke-frame stack-lg" aria-label="Thống kê năng lực toàn khóa và xuất sổ thẻ">
          <div className="row-between hairline-bottom">
            <div>
              <span className="kicker">学習統計 · HỒ SƠ NĂNG LỰC 6 QUYỂN & ĐỘ CHÍN THẺ SRS</span>
              <h2 className="title-item mt-xs">Tổng hợp ấn hoàn thành, kết quả thi thử JLPT và xuất dữ liệu</h2>
            </div>
            <button
              type="button"
              className="btn btn-soft btn-sm"
              disabled={exportableRows.length === 0}
              onClick={handleExportTsv}
            >
              Xuất Sổ thẻ .tsv (Anki / Excel · {exportableRows.length} thẻ)
            </button>
          </div>

          <div className="exam-score-grid">
            <div className="exam-score-cell">
              <span className="kicker">CHƯƠNG ĐÃ ĐÓNG DẤU</span>
              <span className="mono-folio title-item">
                {analytics.totalStampedChapters}/{analytics.totalChapters} ({analytics.overallCompletionPercent}%)
              </span>
              <span className="text-muted text-xs">
                Tinh thông ấn 極 (100%): {analytics.totalPerfectChapters} chương
              </span>
            </div>
            <div className="exam-score-cell">
              <span className="kicker">PHÂN BỔ TRÍ NHỚ SRS</span>
              <span className="mono-folio title-item">
                {analytics.srs.mature} nhớ sâu / {analytics.srs.totalCards} thẻ
              </span>
              <span className="text-muted text-xs">
                Mới kẹp: {analytics.srs.newLearning} · Đang quen: {analytics.srs.young} · Hay nhầm: {analytics.srs.leechCount}
              </span>
            </div>
            <div className="exam-score-cell">
              <span className="kicker">PHÒNG THI THỬ & CHUYÊN CẦN</span>
              <span className="mono-folio title-item">
                {analytics.mockExamsPassedCount}/5 cấp đạt 合格
              </span>
              <span className="text-muted text-xs">
                Tổng số ngày mở sách học tập: {analytics.totalStudyDays} ngày
              </span>
            </div>
          </div>

          <table className="okuzuke-table">
            <thead>
              <tr>
                <th>Quyển trình độ</th>
                <th>Tiến độ chương & Ấn 極</th>
                <th>Kỷ lục Thi thử JLPT (180đ)</th>
              </tr>
            </thead>
            <tbody>
              {analytics.volumes.map((vol) => {
                const meta = LEVEL_METAS.find((m) => m.id === vol.level);
                return (
                  <tr key={vol.level}>
                    <th>{meta ? meta.code : vol.level.toUpperCase()}</th>
                    <td className="mono-folio">
                      {vol.stampedChapters}/{vol.totalChapters} chương ({vol.completionPercent}%) · {vol.perfectChapters} ấn 極
                    </td>
                    <td className="mono-folio">
                      {vol.level === 'kana'
                        ? 'Quyển nhập môn chữ cái'
                        : vol.mockExam
                          ? `${vol.mockExam.totalScore}/180đ (${vol.mockExam.passed ? '合格 · Đạt' : '不合格 · Chưa đạt'})`
                          : 'Chưa dự thi'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>

        <div className="split-2">
          <form className="paper-sheet stack-md" onSubmit={handleAddSingle}>
            <div className="kicker">GHI THẺ LẺ</div>
            <h2 className="title-item">Viết thêm tờ thẻ mới</h2>
            <div className="field">
              <label htmlFor="custom-headword">Mặt chữ tiếng Nhật (Kanji hoặc Kana)</label>
              <input
                id="custom-headword"
                className="input jp-sans"
                type="text"
                value={headword}
                onChange={(e) => setHeadword(e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="custom-reading">Cách đọc (Hiragana hoặc Romaji)</label>
              <input
                id="custom-reading"
                className="input jp-sans"
                type="text"
                value={reading}
                onChange={(e) => setReading(e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="custom-meaning">Nghĩa tiếng Việt</label>
              <input
                id="custom-meaning"
                className="input"
                type="text"
                value={meaning}
                onChange={(e) => setMeaning(e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="custom-example">Câu văn ví dụ (tùy chọn)</label>
              <input
                id="custom-example"
                className="input jp-sans"
                type="text"
                value={example}
                onChange={(e) => setExample(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-primary">
              Kẹp vào Sổ thẻ ôn tập
            </button>
          </form>

          <form className="paper-sheet stack-md" onSubmit={handleBulkImport}>
            <div className="kicker">NHẬP HÀNG LOẠT</div>
            <h2 className="title-item">Dán danh sách từ bảng tính / tài liệu</h2>
            <p className="text-muted prose-measure text-sm">
              Mỗi dòng một mục theo thứ tự: <code>Chữ Nhật | Cách đọc | Nghĩa tiếng Việt</code>.
            </p>
            <div className="field">
              <label htmlFor="bulk-cards-textarea">Danh sách mục từ cần chép vào sổ</label>
              <textarea
                id="bulk-cards-textarea"
                className="textarea jp-sans"
                rows={6}
                value={bulkText}
                onChange={(e) => setBulkText(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-soft">
              Chép toàn bộ vào Sổ thẻ
            </button>
          </form>
        </div>

        {formMsg && (
          <div className={`font-semibold ${formMsg.kind === 'ok' ? 'text-success' : 'text-danger'}`}>
            {formMsg.text}
          </div>
        )}

        {progress.customCards.length > 0 && (
          <section className="stack-sm">
            <div className="row-between">
              <span className="kicker">DANH MỤC THẺ TỰ TẠO ({progress.customCards.length})</span>
            </div>
            <div className="toc-list">
              {progress.customCards.map((card) => (
                <div key={card.id} className="row-between ruled-list-row">
                  <div>
                    <strong className="jp-serif dict-headword">{card.headword}</strong>{' '}
                    <span className="text-muted jp-sans">({card.reading})</span> · {card.meaningVi}
                  </div>
                  <button
                    type="button"
                    className="link-action danger"
                    onClick={() => onDeleteCard(card.id)}
                  >
                    Xóa thẻ
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
