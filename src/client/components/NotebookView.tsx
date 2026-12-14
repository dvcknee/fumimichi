import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  CURRICULUM_OUTLINES,
  LEVEL_METAS,
  loadAllStudyCardsWithMeta,
  loadCourseDictionary,
  loadCourseGrammarIndex,
  loadCourseKanjiIndex,
  type DictionaryEntry,
  type GrammarIndexEntry,
  type IndexedStudyCard,
  type KanjiIndexEntry,
} from '../../content/index';
import {
  buildSrsAnkiTsv,
  computeStudyAnalytics,
  type SrsExportCardRow,
} from '../../domain/analytics';
import { isLessonUnlocked, parseBulkCustomCards } from '../../domain/progress';
import { romajiToHiragana } from '../../domain/romaji';
import { isSrsLeech } from '../../domain/srs';
import type {
  CustomSrsCard,
  KanjiBreakdownItem,
  LevelId,
  UserProgressState,
} from '../../domain/types';
import { getTodayYmd, speakJapanese } from '../storage';
import { IconVolume } from './Icons';
import { KanjiStrokeViewer } from './KanjiStrokeViewer';
import { PitchDiagram } from './PitchDiagram';

export type NotebookTab = 'vocab' | 'grammar' | 'kanji' | 'srs_deck' | 'notes';

type DeckBoxFilter = 'all' | 'leech' | 'box0' | 'young' | 'mature';

const KANJI_LEVEL_RANK: Readonly<Record<string, number>> = {
  KANA: 0,
  N5: 1,
  N4: 2,
  N3: 3,
  N2: 4,
  N1: 5,
};

interface NotebookViewProps {
  progress: UserProgressState;
  adminUnlockAll?: boolean;
  initialTab?: NotebookTab;
  onBookmarkCard: (
    cardId: string,
    customPayload?: { headword: string; reading: string; meaningVi: string; examplePlain: string }
  ) => void;
  onAddCustomCards?: (cards: CustomSrsCard[]) => void;
  onDeleteCard: (cardId: string) => void;
  onSaveNote: (noteKey: string, text: string) => void;
  onOpenLessonById?: (lessonId: string) => void;
}

const VOCAB_PAGE_SIZE = 35;
const KANJI_PAGE_SIZE = 36;

function stripViAccents(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
}

export function NotebookView({
  progress,
  adminUnlockAll = false,
  initialTab = 'vocab',
  onBookmarkCard,
  onAddCustomCards,
  onDeleteCard,
  onSaveNote,
  onOpenLessonById,
}: NotebookViewProps) {
  const [tab, setTab] = useState<NotebookTab>(initialTab);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);
  const [query, setQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState('ALL');
  const [page, setPage] = useState(1);
  const [voiceMissing, setVoiceMissing] = useState(false);
  const [generalNote, setGeneralNote] = useState(progress.notes['general']?.text ?? '');

  const [allVocab, setAllVocab] = useState<DictionaryEntry[]>([]);
  const [allGrammar, setAllGrammar] = useState<GrammarIndexEntry[]>([]);
  const [allKanji, setAllKanji] = useState<KanjiIndexEntry[]>([]);
  const [indexedCards, setIndexedCards] = useState<IndexedStudyCard[]>([]);
  const [expandedGrammarId, setExpandedGrammarId] = useState<string | null>(null);
  const [activeStrokeItem, setActiveStrokeItem] = useState<KanjiBreakdownItem | null>(null);

  const [deckSearch, setDeckSearch] = useState('');
  const [deckBoxFilter, setDeckBoxFilter] = useState<DeckBoxFilter>('all');
  const [headword, setHeadword] = useState('');
  const [reading, setReading] = useState('');
  const [meaning, setMeaning] = useState('');
  const [example, setExample] = useState('');
  const [bulkText, setBulkText] = useState('');
  const [formMsg, setFormMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    setPage(1);
    setActiveStrokeItem(null);
  }, [tab, query, levelFilter]);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      loadCourseDictionary(),
      loadCourseGrammarIndex(),
      loadCourseKanjiIndex(),
      loadAllStudyCardsWithMeta(),
    ]).then(([vocabList, grammarList, kanjiList, studyCards]) => {
      if (!cancelled) {
        setAllVocab(vocabList);
        setAllGrammar(grammarList);
        setAllKanji(kanjiList);
        setIndexedCards(studyCards);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const lessonsByLevel = useMemo(() => {
    const map = new Map<LevelId, typeof CURRICULUM_OUTLINES>();
    for (const outline of CURRICULUM_OUTLINES) {
      const prev = map.get(outline.level) ?? [];
      map.set(outline.level, [...prev, outline]);
    }
    return map;
  }, []);

  function checkChapterUnlocked(lessonId: string): boolean {
    if (lessonId.startsWith('topic:')) return true;
    const normalizedId = lessonId.startsWith('set:') ? lessonId.slice('set:'.length) : lessonId;
    const outline = CURRICULUM_OUTLINES.find((l) => l.id === normalizedId);
    if (!outline) return false;
    const list = lessonsByLevel.get(outline.level) ?? [];
    return isLessonUnlocked(outline, list, progress, { adminUnlockAll });
  }

  const filteredVocab = useMemo(() => {
    const q = query.trim().toLowerCase();
    const qPlain = stripViAccents(q);
    const hiraQ = q ? romajiToHiragana(q) : '';
    return allVocab.filter((entry) => {
      if (levelFilter !== 'ALL' && entry.level !== levelFilter) {
        return false;
      }
      if (!q) return true;
      const sinoMatch = entry.sinoViet
        ? entry.sinoViet.toLowerCase().includes(q) || stripViAccents(entry.sinoViet).includes(qPlain)
        : false;
      return (
        entry.headword.toLowerCase().includes(q) ||
        entry.reading.toLowerCase().includes(q) ||
        sinoMatch ||
        (hiraQ.length > 0 && entry.reading.includes(hiraQ)) ||
        entry.meaningVi.toLowerCase().includes(q) ||
        stripViAccents(entry.meaningVi).includes(qPlain)
      );
    });
  }, [allVocab, query, levelFilter]);

  const filteredGrammar = useMemo(() => {
    const q = query.trim().toLowerCase();
    const qPlain = stripViAccents(q);
    const hiraQ = q ? romajiToHiragana(q) : '';
    return allGrammar.filter((entry) => {
      if (levelFilter !== 'ALL' && entry.level !== levelFilter) {
        return false;
      }
      if (!q) return true;
      const joinedStructures = entry.grammar.structure.join(' ').toLowerCase();
      const joinedCatalog = (entry.grammar.patternCatalog ?? [])
        .map((p) => `${p.patternJp} ${p.meaningVi} ${p.examplePlain} ${p.exampleVi}`)
        .join(' ')
        .toLowerCase();
      const joinedExamples = entry.grammar.examples
        .map((ex) => `${ex.plainJp} ${ex.vi}`)
        .join(' ')
        .toLowerCase();
      return (
        entry.title.toLowerCase().includes(q) ||
        stripViAccents(entry.title).includes(qPlain) ||
        entry.grammar.coreMeaning.toLowerCase().includes(q) ||
        stripViAccents(entry.grammar.coreMeaning).includes(qPlain) ||
        joinedStructures.includes(q) ||
        joinedCatalog.includes(q) ||
        stripViAccents(joinedCatalog).includes(qPlain) ||
        (hiraQ.length > 0 &&
          (entry.title.includes(hiraQ) ||
            joinedStructures.includes(hiraQ) ||
            joinedCatalog.includes(hiraQ))) ||
        joinedExamples.includes(q) ||
        stripViAccents(joinedExamples).includes(qPlain)
      );
    });
  }, [allGrammar, query, levelFilter]);

  const filteredKanji = useMemo(() => {
    const q = query.trim().toLowerCase();
    const qPlain = stripViAccents(q);
    const hiraQ = q ? romajiToHiragana(q) : '';
    const numericStroke = /^\d+$/.test(q) ? Number(q) : null;

    return allKanji.filter((entry) => {
      if (levelFilter !== 'ALL' && entry.firstLevel !== levelFilter) {
        return false;
      }
      if (!q) return true;
      if (numericStroke !== null && entry.strokes === numericStroke) {
        return true;
      }
      const compoundMatch = entry.compounds.some(
        (c) =>
          c.headword.toLowerCase().includes(q) ||
          c.reading.includes(q) ||
          (hiraQ.length > 0 && c.reading.includes(hiraQ)) ||
          c.meaningVi.toLowerCase().includes(q) ||
          stripViAccents(c.meaningVi).includes(qPlain)
      );
      return (
        entry.kanji.includes(q) ||
        entry.sinoViet.toLowerCase().includes(q) ||
        stripViAccents(entry.sinoViet).includes(qPlain) ||
        entry.components.toLowerCase().includes(q) ||
        stripViAccents(entry.components).includes(qPlain) ||
        compoundMatch
      );
    });
  }, [allKanji, query, levelFilter]);

  const vocabTotalPages = Math.max(1, Math.ceil(filteredVocab.length / VOCAB_PAGE_SIZE));
  const safeVocabPage = Math.min(page, vocabTotalPages);
  const visibleVocab = filteredVocab.slice(
    (safeVocabPage - 1) * VOCAB_PAGE_SIZE,
    safeVocabPage * VOCAB_PAGE_SIZE
  );

  const kanjiTotalPages = Math.max(1, Math.ceil(filteredKanji.length / KANJI_PAGE_SIZE));
  const safeKanjiPage = Math.min(page, kanjiTotalPages);
  const visibleKanji = filteredKanji.slice(
    (safeKanjiPage - 1) * KANJI_PAGE_SIZE,
    safeKanjiPage * KANJI_PAGE_SIZE
  );

  const lessonNotesList = Object.entries(progress.notes)
    .filter(([key, val]) => key !== 'general' && val.text.trim().length > 0)
    .map(([key, val]) => {
      const lesson = CURRICULUM_OUTLINES.find((l) => l.id === key);
      return {
        key,
        lessonId: lesson?.id ?? null,
        title: lesson ? `${lesson.level.toUpperCase()} · ${lesson.title}` : key,
        text: val.text,
      };
    });

  function playAudio(text: string) {
    if (speakJapanese(text) === 'missing_voice') {
      setVoiceMissing(true);
    }
  }

  const cardLookup = useMemo(() => {
    const map = new Map<
      string,
      {
        headword: string;
        reading: string;
        sinoViet?: string;
        meaningVi: string;
        examplePlain: string;
        levelLabel: string;
      }
    >();
    for (const item of indexedCards) {
      map.set(item.card.id, {
        headword: item.card.headword,
        reading: item.card.reading,
        sinoViet: item.card.sinoViet,
        meaningVi: item.card.meaningVi,
        examplePlain: item.card.examplePlain,
        levelLabel: item.level.toUpperCase(),
      });
    }
    for (const d of allVocab) {
      if (map.has(d.id)) continue;
      map.set(d.id, {
        headword: d.headword,
        reading: d.reading,
        sinoViet: d.sinoViet,
        meaningVi: d.meaningVi,
        examplePlain: d.examplePlain,
        levelLabel: d.level,
      });
    }
    for (const c of progress.customCards) {
      if (map.has(c.id)) continue;
      map.set(c.id, {
        headword: c.headword,
        reading: c.reading,
        meaningVi: c.meaningVi,
        examplePlain: c.examplePlain,
        levelLabel: 'CÁ NHÂN',
      });
    }
    return map;
  }, [indexedCards, allVocab, progress.customCards]);

  const totalSrsCount = Object.keys(progress.srsDeck).length;

  const filteredDeckItems = useMemo(() => {
    const nowMs = Date.now();
    const q = deckSearch.trim().toLowerCase();
    const qPlain = stripViAccents(q);
    const hiraQ = q ? romajiToHiragana(q) : '';

    return Object.values(progress.srsDeck)
      .map((st) => {
        const meta = cardLookup.get(st.cardId);
        if (!meta) return null;
        const leech = isSrsLeech(st);
        if (deckBoxFilter === 'leech' && !leech) return null;
        if (deckBoxFilter === 'box0' && st.box !== 0) return null;
        if (deckBoxFilter === 'young' && (st.box < 1 || st.box > 2)) return null;
        if (deckBoxFilter === 'mature' && st.box < 3) return null;

        const dueMs = Date.parse(st.dueAt);
        const isDueNow = Number.isNaN(dueMs) || dueMs <= nowMs;
        return {
          id: st.cardId,
          ...meta,
          box: st.box,
          lapses: st.lapses,
          leech,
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
          Boolean(
            row.sinoViet &&
              (row.sinoViet.toLowerCase().includes(q) ||
                stripViAccents(row.sinoViet).includes(qPlain))
          ) ||
          row.meaningVi.toLowerCase().includes(q) ||
          stripViAccents(row.meaningVi).includes(qPlain)
        );
      })
      .sort((a, b) => a.dueMs - b.dueMs);
  }, [progress.srsDeck, cardLookup, deckSearch, deckBoxFilter]);

  const analytics = useMemo(
    () => computeStudyAnalytics(progress, CURRICULUM_OUTLINES),
    [progress]
  );

  const dojoSealsEarned = useMemo(() => {
    const tiers = ['10_bouts', '20_bouts', '30_bouts'] as const;
    return tiers.filter((t) => (progress.dojoKatas?.[t]?.bestSeal ?? 0) >= 1).length;
  }, [progress.dojoKatas]);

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
    if (onAddCustomCards) {
      onAddCustomCards([card]);
    } else {
      onBookmarkCard(card.id, {
        headword: card.headword,
        reading: card.reading,
        meaningVi: card.meaningVi,
        examplePlain: card.examplePlain,
      });
    }
    setHeadword('');
    setReading('');
    setMeaning('');
    setExample('');
    setFormMsg({ kind: 'ok', text: `Đã lưu thẻ "${card.headword}" vào kho thẻ SRS.` });
  }

  function handleBulkImport(e: FormEvent) {
    e.preventDefault();
    setFormMsg(null);
    if (!onAddCustomCards) return;
    try {
      const parsed = parseBulkCustomCards(bulkText, new Date().toISOString()).map((c) => ({
        ...c,
        reading: romajiToHiragana(c.reading),
      }));
      onAddCustomCards(parsed);
      setBulkText('');
      setFormMsg({ kind: 'ok', text: `Đã nhập thành công ${parsed.length} thẻ mới vào kho SRS.` });
    } catch (err) {
      setFormMsg({
        kind: 'err',
        text: err instanceof Error ? err.message : 'Định dạng dòng chưa khớp.',
      });
    }
  }

  return (
    <div className="book-spread">
      <aside className="book-spine" aria-hidden="true">
        <span>文道・総合索引</span>
        <span className="book-spine-accent">語彙・文法・漢字</span>
      </aside>

      <div className="stack-xl">
        <header className="notebook-hub-header">
          <h1 className="title-section">Sổ tay toàn khóa</h1>
          <p className="text-sm text-muted">
            Từ điển Kana đến JLPT N1 và kho thẻ ghi nhớ cá nhân của bạn.
          </p>
        </header>

        <div className="notebook-workspace-grid">
          <nav
            className="notebook-rail-card"
            role="tablist"
            aria-label="Chọn ngăn tra cứu trong Sổ tay"
          >
            <span className="notebook-rail-group">Tra cứu toàn khóa</span>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'vocab'}
              className={`notebook-rail-btn ${tab === 'vocab' ? 'active' : ''}`}
              onClick={() => setTab('vocab')}
            >
              Từ vựng
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'grammar'}
              className={`notebook-rail-btn ${tab === 'grammar' ? 'active' : ''}`}
              onClick={() => {
                if (levelFilter === 'KANA') setLevelFilter('ALL');
                setTab('grammar');
              }}
            >
              Ngữ pháp N5-N1
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'kanji'}
              className={`notebook-rail-btn ${tab === 'kanji' ? 'active' : ''}`}
              onClick={() => {
                if (levelFilter === 'KANA') setLevelFilter('ALL');
                setTab('kanji');
              }}
            >
              Chữ Hán nét bút
            </button>

            <hr className="notebook-rail-divider" />

            <span className="notebook-rail-group">Kho cá nhân</span>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'srs_deck'}
              className={`notebook-rail-btn ${tab === 'srs_deck' ? 'active' : ''}`}
              onClick={() => setTab('srs_deck')}
            >
              Kho thẻ SRS &amp; Anki
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'notes'}
              className={`notebook-rail-btn ${tab === 'notes' ? 'active' : ''}`}
              onClick={() => setTab('notes')}
            >
              Ghi chú bài học
            </button>
          </nav>

          <div className="notebook-workspace-main">

        {voiceMissing && (
          <div className="voice-notice">
            Hệ điều hành hiện chưa cài gói giọng tiếng Nhật (ja-JP). Hãy cài gói ngôn ngữ Japanese để nghe phát âm.
          </div>
        )}

        {tab !== 'notes' && tab !== 'srs_deck' && (
          <div className="paper-sheet notebook-search-card">
            <div className="field">
              <label htmlFor="notebook-search-input">
                {tab === 'vocab'
                  ? 'Tìm từ vựng theo chữ Hán, Âm Hán Việt, Hiragana, Romaji hoặc nghĩa Việt'
                  : tab === 'grammar'
                    ? 'Tìm cấu trúc ngữ pháp (ví dụ: ざるを得ない, に際して, ように, bị động, kính ngữ...)'
                    : 'Tìm chữ Hán theo mặt chữ, Âm Hán Việt, bộ thủ chiết tự hoặc số nét (ví dụ: 18)'}
              </label>
              <input
                id="notebook-search-input"
                className="input"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <div
              className="notebook-level-chips"
              role="group"
              aria-label="Lọc nhanh theo quyển trình độ"
            >
              {[
                { id: 'ALL', label: 'Tất cả' },
                ...(tab === 'vocab' ? [{ id: 'KANA', label: 'Kana' }] : []),
                { id: 'N5', label: 'N5' },
                { id: 'N4', label: 'N4' },
                { id: 'N3', label: 'N3' },
                { id: 'N2', label: 'N2' },
                { id: 'N1', label: 'N1' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`notebook-lvl-chip ${levelFilter === item.id ? 'active' : ''}`}
                  onClick={() => setLevelFilter(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 1: VOCABULARY INDEX ================= */}
        {tab === 'vocab' && (
          <section className="stack-md" aria-label="Bảng chỉ mục từ vựng">
            {visibleVocab.length === 0 ? (
              <div className="paper-sheet stack-sm">
                <div className="title-item">Không tìm thấy mục từ nào khớp với "{query}"</div>
                <p className="text-muted text-sm">
                  Thử tìm theo chữ Hán (ví dụ: 準備), âm Romaji (junbi), âm Hán Việt (CHUẨN BỊ) hoặc chọn lại bộ lọc "Tất cả".
                </p>
                {(query || levelFilter !== 'ALL') && (
                  <div>
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => {
                        setQuery('');
                        setLevelFilter('ALL');
                      }}
                    >
                      Xóa từ khóa &amp; xem toàn bộ mục từ
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="paper-sheet notebook-results-sheet">
                <div className="notebook-results-head">
                  <span className="kicker">KẾT QUẢ KHỚP: {filteredVocab.length} MỤC TỪ</span>
                  {vocabTotalPages > 1 && (
                    <span className="mono-folio kicker">
                      TRANG {safeVocabPage} / {vocabTotalPages}
                    </span>
                  )}
                </div>

                {visibleVocab.map((item) => {
                  const saved = Boolean(progress.srsDeck[item.id]);
                  const unlocked = checkChapterUnlocked(item.lessonId);
                  return (
                    <div key={item.id} className="notebook-dict-row">
                      <div className="notebook-dict-main">
                        <div className="row-wrap">
                          <span className="notebook-lvl-tag">{item.level}</span>
                          <strong className="jp-serif dict-headword">{item.headword}</strong>
                          <PitchDiagram reading={item.reading} downstep={item.pitchAccent} />
                          {item.sinoViet && <span className="sino-tag">[{item.sinoViet}]</span>}
                          <strong>· {item.meaningVi}</strong>
                        </div>
                        <div className="text-muted jp-serif text-sm">
                          {item.examplePlain}{' '}
                          {onOpenLessonById ? (
                            <button
                              type="button"
                              className="link-action"
                              onClick={() => onOpenLessonById(item.lessonId)}
                            >
                              {item.lessonId.startsWith('topic:')
                                ? `Mở ${item.lessonTitle}`
                                : unlocked
                                  ? `Mở chương: ${item.lessonTitle}`
                                  : `Xem mục lục ${item.level}`}
                            </button>
                          ) : (
                            <span className="kicker">({item.lessonTitle})</span>
                          )}
                        </div>
                      </div>
                      <div className="notebook-dict-actions">
                        <button
                          type="button"
                          className="btn btn-sm"
                          aria-label={`Nghe ${item.headword}`}
                          onClick={() => playAudio(item.headword)}
                        >
                          <IconVolume size={13} />
                        </button>
                        {saved ? (
                          <button
                            type="button"
                            className="notebook-save-pill is-saved"
                            onClick={() => onDeleteCard(item.id)}
                          >
                            Đã kẹp (Bỏ)
                          </button>
                        ) : (
                          <button
                            type="button"
                            className="notebook-save-pill"
                            onClick={() => onBookmarkCard(item.id)}
                          >
                            + Kẹp Sổ ôn
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {vocabTotalPages > 1 && (
              <div className="row-between">
                <button
                  type="button"
                  className="btn btn-sm"
                  disabled={safeVocabPage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  ← Trang trước
                </button>
                <span className="mono-folio text-xs text-muted">
                  Trang {safeVocabPage} / {vocabTotalPages}
                </span>
                <button
                  type="button"
                  className="btn btn-sm"
                  disabled={safeVocabPage >= vocabTotalPages}
                  onClick={() => setPage((p) => Math.min(vocabTotalPages, p + 1))}
                >
                  Trang sau →
                </button>
              </div>
            )}
          </section>
        )}

        {/* ================= TAB 2: GRAMMAR COMPENDIUM (N5 - N1) ================= */}
        {tab === 'grammar' && (
          <section className="stack-md" aria-label="Tổng mục ngữ pháp từ N5 đến N1">
            <span className="kicker">
              KẾT QUẢ KHỚP:{' '}
              {filteredGrammar.reduce((sum, g) => sum + (g.grammar.patternCatalog?.length ?? 0), 0)}{' '}
              MẪU NGỮ PHÁP ({filteredGrammar.length} CHUYÊN ĐỀ)
            </span>

            {filteredGrammar.length === 0 ? (
              <div className="paper-sheet stack-sm">
                <div className="title-item">Không có chuyên đề ngữ pháp nào khớp với "{query}"</div>
                <p className="text-muted text-sm">
                  Thử gõ mẫu tiếng Nhật (ví dụ: ている, ように, ざるを得ない) hoặc từ khóa tiếng Việt không dấu (bi dong, kinh ngu, gia dinh).
                </p>
                {(query || levelFilter !== 'ALL') && (
                  <div>
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => {
                        setQuery('');
                        setLevelFilter('ALL');
                      }}
                    >
                      Đặt lại bộ lọc ngữ pháp
                    </button>
                  </div>
                )}
              </div>
            ) : (
            <div className="stack-md">
              {filteredGrammar.map((entry) => {
                const isOpen = expandedGrammarId === entry.lessonId || filteredGrammar.length <= 5;
                const unlocked = checkChapterUnlocked(entry.lessonId);
                const grammarCardId = `grammar-${entry.lessonId}`;
                const grammarSaved = Boolean(progress.srsDeck[grammarCardId]);
                return (
                  <article key={entry.lessonId} className="okuzuke-frame stack-md">
                    <div className="row-between hairline-bottom">
                      <div className="row-wrap">
                        <span className="rubric-tag">JLPT {entry.level}</span>
                        <h2 className="title-item">{entry.title}</h2>
                      </div>
                      <div className="row-wrap">
                        {grammarSaved ? (
                          <button
                            type="button"
                            className="btn btn-soft btn-sm"
                            onClick={() => onDeleteCard(grammarCardId)}
                          >
                            Đã kẹp Sổ ôn (Bỏ kẹp)
                          </button>
                        ) : (
                          <button
                            type="button"
                            className="btn btn-sm"
                            onClick={() =>
                              onBookmarkCard(grammarCardId, {
                                headword: entry.title.slice(0, 115),
                                reading: (entry.grammar.structure[0] ?? entry.title).slice(0, 150),
                                meaningVi: entry.grammar.coreMeaning.slice(0, 290),
                                examplePlain: (entry.grammar.examples[0]
                                  ? `${entry.grammar.examples[0].plainJp} (${entry.grammar.examples[0].vi})`
                                  : ''
                                ).slice(0, 390),
                              })
                            }
                          >
                            + Kẹp Sổ ôn
                          </button>
                        )}
                        <button
                          type="button"
                          className="btn btn-sm"
                          onClick={() =>
                            setExpandedGrammarId((prev) =>
                              prev === entry.lessonId ? null : entry.lessonId
                            )
                          }
                        >
                          {isOpen ? 'Thu gọn ví dụ' : 'Mở công thức & ví dụ'}
                        </button>
                        {onOpenLessonById && (
                          <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            onClick={() => onOpenLessonById(entry.lessonId)}
                          >
                            {unlocked ? 'Học bài này →' : `Mục lục ${entry.level} →`}
                          </button>
                        )}
                      </div>
                    </div>

                    <p className="text-sm">{entry.grammar.coreMeaning}</p>

                    <div className="ruled-callout stack-xs">
                      <span className="kicker">接続・構文 · CÔNG THỨC KẾT HỢP</span>
                      {entry.grammar.structure.map((st) => (
                        <div key={st} className="jp-sans font-semibold text-sm">
                          · {st}
                        </div>
                      ))}
                    </div>

                    {isOpen && (
                      <div className="stack-md">
                        <div className="stack-sm">
                          <span className="kicker">例文 · CÂU VÍ DỤ PHÂN TÍCH</span>
                          {entry.grammar.examples.map((ex) => (
                            <div key={ex.plainJp} className="paper-sheet stack-xs">
                              <div className="row-between">
                                <strong className="jp-serif">{ex.plainJp}</strong>
                                <button
                                  type="button"
                                  className="btn btn-sm"
                                  aria-label={`Nghe ví dụ ${ex.plainJp}`}
                                  onClick={() => playAudio(ex.plainJp)}
                                >
                                  <IconVolume size={13} />
                                </button>
                              </div>
                              <div className="text-sm">{ex.vi}</div>
                              <div className="text-muted text-xs">Phân tích: {ex.analysis}</div>
                            </div>
                          ))}
                        </div>

                        {entry.grammar.patternCatalog && entry.grammar.patternCatalog.length > 0 && (
                          <div className="ruled-callout stack-xs">
                            <span className="kicker">
                              文法項目一覧 · DANH MỤC ĐẦY ĐỦ {entry.grammar.patternCatalog.length} MẪU CÂU CHUẨN JLPT
                            </span>
                            {entry.grammar.patternCatalog.map((pat, pIdx) => (
                              <div key={pat.id} className="stack-xs pt-xs">
                                <div className="row-between">
                                  <strong className="text-xs jp-sans">
                                    {String(pIdx + 1).padStart(2, '0')}. {pat.patternJp} ({pat.meaningVi})
                                  </strong>
                                  <button
                                    type="button"
                                    className="link-action text-xs"
                                    onClick={() => playAudio(pat.examplePlain)}
                                  >
                                    Nghe ví dụ
                                  </button>
                                </div>
                                <div className="text-xs jp-serif">
                                  {pat.examplePlain} ({pat.exampleVi})
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {entry.grammar.nuanceComparisons && entry.grammar.nuanceComparisons.length > 0 && (
                          <div className="ruled-callout stack-xs">
                            <span className="kicker">使い分け · PHÂN BIỆT MẪU ĐỒNG NGHĨA DỄ NHẦM</span>
                            {entry.grammar.nuanceComparisons.map((nc) => (
                              <div key={nc.pairTitle} className="stack-xs pt-xs">
                                <strong className="text-xs jp-sans">{nc.pairTitle}</strong>
                                <div className="text-xs text-muted">{nc.ruleVi}</div>
                                <div className="text-xs jp-serif">{nc.contrastJp} ({nc.contrastVi})</div>
                              </div>
                            ))}
                          </div>
                        )}

                        {entry.grammar.commonMistakes.length > 0 && (
                          <div className="ruled-callout stack-xs">
                            <span className="kicker">注意点 · BẪY DỄ NHẦM TRONG PHÒNG THI</span>
                            {entry.grammar.commonMistakes.map((cm) => (
                              <div key={cm} className="text-xs text-muted">
                                · {cm}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
            )}
          </section>
        )}

        {/* ================= TAB 3: 269-KANJI & STROKE ORDER COMPENDIUM ================= */}
        {tab === 'kanji' && (
          <section className="stack-lg" aria-label="Bảng tra cứu 269 chữ Hán và thứ tự nét viết">
            <div className="row-between">
              <span className="kicker">
                KẾT QUẢ KHỚP: {filteredKanji.length} CHỮ HÁN (BẤM "NÉT VIẾT" ĐỂ XEM ĐỒ HỌA KANJIVG)
              </span>
              {kanjiTotalPages > 1 && (
                <span className="mono-folio kicker">
                  TRANG {safeKanjiPage} / {kanjiTotalPages}
                </span>
              )}
            </div>

            {activeStrokeItem && (
              <KanjiStrokeViewer
                item={activeStrokeItem}
                onClose={() => setActiveStrokeItem(null)}
              />
            )}

            {visibleKanji.length === 0 ? (
              <div className="paper-sheet stack-sm">
                <div className="title-item">Không tìm thấy chữ Hán nào khớp với "{query}"</div>
                <p className="text-muted text-sm">
                  Thử tìm theo chữ Hán (ví dụ: 議), Âm Hán Việt (NGHỊ), bộ thủ chiết tự hoặc gõ số nét chữ (ví dụ: 18).
                </p>
                {(query || levelFilter !== 'ALL') && (
                  <div>
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => {
                        setQuery('');
                        setLevelFilter('ALL');
                      }}
                    >
                      Xóa từ khóa & xem toàn bộ {allKanji.length} chữ Hán
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="toc-list">
              {visibleKanji.map((item) => {
                const isSelectedStroke = activeStrokeItem?.kanji === item.kanji;
                const maxAllowedRank =
                  levelFilter !== 'ALL'
                    ? KANJI_LEVEL_RANK[levelFilter] ?? 5
                    : 5;
                const alignedCompounds = item.compounds.filter(
                  (c) => (KANJI_LEVEL_RANK[c.level] ?? 5) <= maxAllowedRank
                );
                const displayedCompounds =
                  alignedCompounds.length > 0 ? alignedCompounds : item.compounds.slice(0, 1);
                const hiddenHigherCount = Math.max(
                  0,
                  item.compounds.length - displayedCompounds.length
                );

                return (
                  <div key={item.kanji} className="toc-row">
                    <div className="genko-box">
                      <span className="kanji-glyph">{item.kanji}</span>
                    </div>
                    <div className="stack-xs">
                      <div className="row-wrap">
                        <span className="sino-tag">[{item.sinoViet}]</span>
                        <span className="rubric-tag">{item.firstLevel}</span>
                        <span className="mono-folio text-xs text-muted">{item.strokes} nét</span>
                        <span className="text-sm text-muted">· Chiết tự: {item.components}</span>
                      </div>
                      <div className="row-wrap text-sm">
                        <span className="kicker">TỪ GHÉP ĐÚNG BẬC:</span>
                        {displayedCompounds.map((c) => (
                          <button
                            key={`${item.kanji}-${c.headword}`}
                            type="button"
                            className="link-action jp-sans"
                            onClick={() =>
                              onOpenLessonById ? onOpenLessonById(c.lessonId) : playAudio(c.headword)
                            }
                          >
                            {c.headword} ({c.reading} · {c.meaningVi}
                            {c.level !== item.firstLevel ? ` · ${c.level}` : ''})
                          </button>
                        ))}
                        {hiddenHigherCount > 0 && (
                          <span className="text-xs text-muted">
                            (+{hiddenHigherCount} từ ghép cấp cao hơn được ẩn để giữ đúng bậc {levelFilter})
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="row-wrap">
                      <button
                        type="button"
                        className="btn btn-sm"
                        aria-label={`Nghe chữ ${item.kanji}`}
                        onClick={() => playAudio(item.kanji)}
                      >
                        <IconVolume size={13} />
                      </button>
                      <button
                        type="button"
                        className={`btn btn-sm ${isSelectedStroke ? 'btn-primary' : ''}`}
                        onClick={() =>
                          setActiveStrokeItem(
                            isSelectedStroke
                              ? null
                              : {
                                  kanji: item.kanji,
                                  sinoViet: item.sinoViet,
                                  strokes: item.strokes,
                                  components: item.components,
                                }
                          )
                        }
                      >
                        {isSelectedStroke ? 'Đang mở nét viết' : '筆順 · Nét viết'}
                      </button>
                    </div>
                  </div>
                );
              })}
              </div>
            )}

            {kanjiTotalPages > 1 && (
              <div className="row-between">
                <button
                  type="button"
                  className="btn btn-sm"
                  disabled={safeKanjiPage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  ← Trang trước
                </button>
                <span className="mono-folio text-xs text-muted">
                  Trang {safeKanjiPage} / {kanjiTotalPages}
                </span>
                <button
                  type="button"
                  className="btn btn-sm"
                  disabled={safeKanjiPage >= kanjiTotalPages}
                  onClick={() => setPage((p) => Math.min(kanjiTotalPages, p + 1))}
                >
                  Trang sau →
                </button>
              </div>
            )}
          </section>
        )}

        {/* ================= TAB 4: SRS CARD REPOSITORY & CUSTOM AUTHORING ================= */}
        {tab === 'srs_deck' && (
          <div className="stack-xl">
            <section className="okuzuke-frame stack-lg" aria-label="Hồ sơ độ chín thẻ SRS và xuất dữ liệu">
              <div className="row-between hairline-bottom">
                <div>
                  <span className="kicker">学習統計・カード保管庫 · HỒ SƠ KHO THẺ SRS & TIẾN ĐỘ 6 QUYỂN</span>
                  <h2 className="title-item mt-xs">
                    Tổng hợp độ chín trí nhớ, tiến độ đóng ấn 6 quyển và xuất dữ liệu Anki / Excel
                  </h2>
                </div>
                <button
                  type="button"
                  className="btn btn-soft btn-sm"
                  disabled={exportableRows.length === 0}
                  onClick={handleExportTsv}
                >
                  Xuất Sổ thẻ .tsv ({exportableRows.length} thẻ)
                </button>
              </div>

              <div className="exam-score-grid">
                <div className="exam-score-cell">
                  <span className="kicker">PHÂN BỔ TRÍ NHỚ SRS</span>
                  <span className="mono-folio title-item">
                    {analytics.srs.mature} nhớ sâu / {analytics.srs.totalCards} thẻ
                  </span>
                  <span className="text-muted text-xs">
                    Mới kẹp (Hộp 0): {analytics.srs.newLearning} · Đang quen (Hộp 1-2): {analytics.srs.young} · Hay nhầm: {analytics.srs.leechCount}
                  </span>
                </div>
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
                  <span className="kicker">VÕ ĐƯỜNG & CHUYÊN CẦN</span>
                  <span className="mono-folio title-item">
                    {dojoSealsEarned}/3 đẳng Võ đường đạt ấn
                  </span>
                  <span className="text-muted text-xs">
                    Tổng số ngày mở sách: {analytics.totalStudyDays} ngày
                  </span>
                </div>
              </div>

              <table className="okuzuke-table">
                <thead>
                  <tr>
                    <th>Quyển trình độ</th>
                    <th>Chương hoàn thành trong Lộ trình</th>
                    <th>Số ấn Tinh thông 極 (100%)</th>
                  </tr>
                </thead>
                <tbody>
                  {analytics.volumes.map((vol) => {
                    const meta = LEVEL_METAS.find((m) => m.id === vol.level);
                    return (
                      <tr key={vol.level}>
                        <th>{meta ? meta.code : vol.level.toUpperCase()}</th>
                        <td className="mono-folio">
                          {vol.stampedChapters}/{vol.totalChapters} chương ({vol.completionPercent}%)
                        </td>
                        <td className="mono-folio">
                          {vol.perfectChapters} chương đạt ấn 極
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </section>

            <section className="paper-sheet stack-md" aria-label="Danh sách toàn bộ thẻ đang lưu trong kho SRS">
              <div className="row-between hairline-bottom">
                <div>
                  <span className="kicker">
                    総カード一覧 · TRA CỨU & DỌN KHO THẺ ĐANG KẸP ({filteredDeckItems.length}/{totalSrsCount} THẺ)
                  </span>
                  <h2 className="title-item mt-xs">
                    Kiểm tra lịch hẹn ôn, lọc theo bậc hộp nhớ Leitner và xóa thẻ không còn cần
                  </h2>
                </div>
              </div>

              <div className="split-2">
                <div className="field">
                  <label htmlFor="notebook-srs-search">
                    Tìm trong kho thẻ (Chữ Nhật / Hán Việt / Romaji / Nghĩa tiếng Việt)
                  </label>
                  <input
                    id="notebook-srs-search"
                    className="input"
                    type="text"
                    value={deckSearch}
                    onChange={(e) => setDeckSearch(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="notebook-srs-box-filter">Lọc theo bậc hộp nhớ</label>
                  <select
                    id="notebook-srs-box-filter"
                    className="select"
                    value={deckBoxFilter}
                    onChange={(e) => setDeckBoxFilter(e.target.value as DeckBoxFilter)}
                  >
                    <option value="all">Tất cả thẻ đang kẹp ({totalSrsCount})</option>
                    <option value="leech">Riêng thẻ Hay nhầm · Quên &gt;= 3 lần ({analytics.srs.leechCount})</option>
                    <option value="box0">Hộp 0 · Mới kẹp / Chờ học ({analytics.srs.newLearning})</option>
                    <option value="young">Hộp 1 - 2 · Đang làm quen ({analytics.srs.young})</option>
                    <option value="mature">Hộp 3 - 5 · Đã nhớ sâu ({analytics.srs.mature})</option>
                  </select>
                </div>
              </div>

              {filteredDeckItems.length === 0 ? (
                <p className="text-muted text-sm">
                  {totalSrsCount === 0
                    ? 'Kho thẻ SRS hiện chưa có thẻ nào. Bạn có thể bấm "+ Kẹp Sổ ôn" ở bất kỳ bài học / từ điển nào hoặc tự viết thẻ mới ở biểu mẫu phía dưới.'
                    : 'Không có thẻ nào khớp từ khóa hoặc bộ lọc hộp nhớ đang chọn.'}
                </p>
              ) : (
                <div className="toc-list">
                  {filteredDeckItems.slice(0, 100).map((item) => (
                    <div key={item.id} className="row-between ruled-list-row">
                      <div className="row-wrap">
                        <span className="rubric-tag">{item.levelLabel}</span>
                        <strong className="jp-serif dict-headword">{item.headword}</strong>
                        <span className="text-muted jp-sans">({item.reading})</span>
                        {item.sinoViet && <span className="sino-tag">[{item.sinoViet}]</span>}
                        <span>· {item.meaningVi}</span>
                      </div>
                      <div className="row-wrap">
                        <span className="rubric-tag">Hộp {item.box}</span>
                        {item.leech && <span className="leech-tag">Quên {item.lapses} lần</span>}
                        <span
                          className={`mono-folio text-xs ${item.isDueNow ? 'text-danger font-semibold' : 'text-muted'}`}
                        >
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
            </section>

            <div className="split-2">
              <form className="paper-sheet stack-md" onSubmit={handleAddSingle}>
                <div className="kicker">GHI THẺ CÁ NHÂN</div>
                <h2 className="title-item">Viết thêm tờ thẻ mới vào kho SRS</h2>
                <div className="field">
                  <label htmlFor="notebook-custom-headword">
                    Mặt chữ tiếng Nhật (Kanji hoặc Kana)
                  </label>
                  <input
                    id="notebook-custom-headword"
                    className="input jp-sans"
                    type="text"
                    value={headword}
                    onChange={(e) => setHeadword(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="notebook-custom-reading">
                    Cách đọc (Hiragana hoặc Romaji)
                  </label>
                  <input
                    id="notebook-custom-reading"
                    className="input jp-sans"
                    type="text"
                    value={reading}
                    onChange={(e) => setReading(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="notebook-custom-meaning">Nghĩa tiếng Việt</label>
                  <input
                    id="notebook-custom-meaning"
                    className="input"
                    type="text"
                    value={meaning}
                    onChange={(e) => setMeaning(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="notebook-custom-example">Câu văn ví dụ (tùy chọn)</label>
                  <input
                    id="notebook-custom-example"
                    className="input jp-sans"
                    type="text"
                    value={example}
                    onChange={(e) => setExample(e.target.value)}
                  />
                </div>
                <button type="submit" className="btn btn-primary">
                  Lưu thẻ vào kho SRS
                </button>
              </form>

              <form className="paper-sheet stack-md" onSubmit={handleBulkImport}>
                <div className="kicker">NHẬP HÀNG LOẠT TỪ BẢNG TÍNH</div>
                <h2 className="title-item">Dán danh sách mục từ riêng của bạn</h2>
                <p className="text-muted prose-measure text-sm">
                  Mỗi dòng một mục theo định dạng: <code>Chữ Nhật | Cách đọc | Nghĩa tiếng Việt</code>.
                </p>
                <div className="field">
                  <label htmlFor="notebook-bulk-textarea">
                    Danh sách mục từ cần chép vào kho thẻ
                  </label>
                  <textarea
                    id="notebook-bulk-textarea"
                    className="textarea jp-sans"
                    rows={6}
                    value={bulkText}
                    onChange={(e) => setBulkText(e.target.value)}
                  />
                </div>
                <button type="submit" className="btn btn-soft" disabled={!onAddCustomCards}>
                  Chép toàn bộ vào kho SRS
                </button>
              </form>
            </div>

            {formMsg && (
              <div
                role="status"
                className={`font-semibold ${formMsg.kind === 'ok' ? 'text-success' : 'text-danger'}`}
              >
                {formMsg.text}
              </div>
            )}
          </div>
        )}

        {/* ================= TAB 5: PERSONAL MARGIN NOTES ================= */}
        {tab === 'notes' && (
          <section className="paper-sheet stack-md" aria-label="Bản thảo ghi chú cá nhân">
            <div className="kicker">個人手記 · BẢN THẢO GHI CHÚ CÁ NHÂN</div>
            <h2 className="title-item">Sổ ghi chép ngữ pháp & mẹo nhớ chữ Hán</h2>
            <div className="field">
              <label htmlFor="general-scratchpad">
                Nội dung ghi chú chung (tự lưu trên máy và đồng bộ theo tài khoản)
              </label>
              <textarea
                id="general-scratchpad"
                className="textarea"
                rows={5}
                value={generalNote}
                onChange={(e) => {
                  setGeneralNote(e.target.value);
                  onSaveNote('general', e.target.value);
                }}
              />
            </div>

            {lessonNotesList.length > 0 ? (
              <div className="toc-list">
                {lessonNotesList.map((n) => (
                  <div key={n.key} className="stack-sm ruled-list-row">
                    <div className="row-between">
                      <div className="row-wrap">
                        <div className="title-item">{n.title}</div>
                        {n.lessonId && onOpenLessonById && (
                          <button
                            type="button"
                            className="link-action"
                            onClick={() => onOpenLessonById(n.lessonId!)}
                          >
                            Mở lại chương này →
                          </button>
                        )}
                      </div>
                      <button
                        type="button"
                        className="link-action danger"
                        onClick={() => onSaveNote(n.key, '')}
                      >
                        Xóa ghi chú
                      </button>
                    </div>
                    <div className="pre-wrap text-sm">{n.text}</div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted text-xs">
                Khi đang đọc bất kỳ chương nào trong 6 quyển, bạn có thể bấm nút "Ghi chú lề" ở góc trang sách để lưu lại lưu ý riêng cho chương đó tại đây.
              </p>
            )}
          </section>
        )}
          </div>
        </div>
      </div>
    </div>
  );
}
