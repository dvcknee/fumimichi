import { useEffect, useMemo, useState } from 'react';
import {
  LESSON_OUTLINES,
  loadCourseDictionary,
  loadCourseGrammarIndex,
  loadCourseKanjiIndex,
  type DictionaryEntry,
  type GrammarIndexEntry,
  type KanjiIndexEntry,
} from '../../content/index';
import { isLessonUnlocked } from '../../domain/progress';
import { romajiToHiragana } from '../../domain/romaji';
import type { KanjiBreakdownItem, LevelId, UserProgressState } from '../../domain/types';
import { speakJapanese } from '../storage';
import { IconVolume } from './Icons';
import { KanjiStrokeViewer } from './KanjiStrokeViewer';
import { PitchDiagram } from './PitchDiagram';

export type NotebookTab = 'vocab' | 'grammar' | 'kanji' | 'notes';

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
  const [expandedGrammarId, setExpandedGrammarId] = useState<string | null>(null);
  const [activeStrokeItem, setActiveStrokeItem] = useState<KanjiBreakdownItem | null>(null);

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
    ]).then(([vocabList, grammarList, kanjiList]) => {
      if (!cancelled) {
        setAllVocab(vocabList);
        setAllGrammar(grammarList);
        setAllKanji(kanjiList);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const lessonsByLevel = useMemo(() => {
    const map = new Map<LevelId, typeof LESSON_OUTLINES>();
    for (const outline of LESSON_OUTLINES) {
      const prev = map.get(outline.level) ?? [];
      map.set(outline.level, [...prev, outline]);
    }
    return map;
  }, []);

  function checkChapterUnlocked(lessonId: string): boolean {
    if (lessonId.startsWith('topic:') || lessonId.startsWith('set:')) return true;
    const outline = LESSON_OUTLINES.find((l) => l.id === lessonId);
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
      const lesson = LESSON_OUTLINES.find((l) => l.id === key);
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

  return (
    <div className="book-spread">
      <aside className="book-spine" aria-hidden="true">
        <span>文道・総合索引</span>
        <span className="book-spine-accent">語彙・文法・漢字</span>
      </aside>

      <div className="stack-xl">
        <header className="stack-sm section-divider-bottom">
          <span className="kicker">総合索引 · CẨM NANG TRA CỨU TOÀN KHÓA (KANA → JLPT N1)</span>
          <h1 className="title-section">
            Sổ tay Từ vựng, Hệ thống Ngữ pháp, 269 Chữ Hán & Bản thảo cá nhân
          </h1>
          <p className="text-muted prose-measure text-sm">
            Tra cứu tức thời toàn bộ từ vựng kèm trọng âm, các chuyên đề ngữ pháp từ N5 đến N1, bảng chiết tự {allKanji.length || 319} chữ Hán tích hợp đồ họa nét viết KanjiVG và sổ ghi chép riêng của bạn.
          </p>

          <div className="volume-strip" role="tablist" aria-label="Chọn ngăn tra cứu trong Sổ tay">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'vocab'}
              className={`volume-tab ${tab === 'vocab' ? 'active' : ''}`}
              onClick={() => setTab('vocab')}
            >
              <span>語彙索引 · Từ vựng ({allVocab.length})</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'grammar'}
              className={`volume-tab ${tab === 'grammar' ? 'active' : ''}`}
              onClick={() => setTab('grammar')}
            >
              <span>文法総覧 · Ngữ pháp N5-N1 ({allGrammar.length})</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'kanji'}
              className={`volume-tab ${tab === 'kanji' ? 'active' : ''}`}
              onClick={() => setTab('kanji')}
            >
              <span>漢字総覧 · Chữ Hán & Nét viết ({allKanji.length})</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'notes'}
              className={`volume-tab ${tab === 'notes' ? 'active' : ''}`}
              onClick={() => setTab('notes')}
            >
              <span>個人手記 · Bản thảo ghi chú ({lessonNotesList.length + (generalNote.trim() ? 1 : 0)})</span>
            </button>
          </div>
        </header>

        {voiceMissing && (
          <div className="voice-notice">
            Hệ điều hành hiện chưa cài gói giọng tiếng Nhật (ja-JP). Hãy cài gói ngôn ngữ Japanese để nghe phát âm.
          </div>
        )}

        {tab !== 'notes' && (
          <div className="paper-sheet split-2">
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

            <div className="field">
              <label htmlFor="notebook-level-filter">Lọc theo quyển trình độ</label>
              <select
                id="notebook-level-filter"
                className="select"
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value)}
              >
                <option value="ALL">Toàn bộ các quyển ({tab === 'vocab' ? 'Kana → N1' : 'N5 → N1'})</option>
                {tab === 'vocab' && <option value="KANA">Quyển 零 · Kana</option>}
                <option value="N5">Quyển 一 · JLPT N5</option>
                <option value="N4">Quyển 二 · JLPT N4</option>
                <option value="N3">Quyển 三 · JLPT N3</option>
                <option value="N2">Quyển 四 · JLPT N2</option>
                <option value="N1">Quyển 五 · JLPT N1</option>
              </select>
            </div>
          </div>
        )}

        {/* ================= TAB 1: VOCABULARY INDEX ================= */}
        {tab === 'vocab' && (
          <section className="stack-md" aria-label="Bảng chỉ mục từ vựng">
            <div className="row-between">
              <span className="kicker">KẾT QUẢ KHỚP: {filteredVocab.length} MỤC TỪ</span>
              {vocabTotalPages > 1 && (
                <span className="mono-folio kicker">
                  TRANG {safeVocabPage} / {vocabTotalPages}
                </span>
              )}
            </div>

            {visibleVocab.length === 0 ? (
              <div className="paper-sheet stack-sm">
                <div className="title-item">Không tìm thấy mục từ nào khớp với "{query}"</div>
                <p className="text-muted text-sm">
                  Thử tìm theo chữ Hán (ví dụ: 準備), âm Romaji (junbi), âm Hán Việt (CHUẨN BỊ) hoặc đặt lại bộ lọc quyển về "Toàn bộ các quyển".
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
                      Xóa từ khóa & xem toàn bộ mục từ
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="toc-list">
              {visibleVocab.map((item) => {
                const saved = Boolean(progress.srsDeck[item.id]);
                const unlocked = checkChapterUnlocked(item.lessonId);
                return (
                  <div key={item.id} className="toc-row">
                    <div className="mono-folio kicker pt-xs">{item.level}</div>
                    <div className="stack-sm">
                      <div className="row-wrap">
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
                            ({item.lessonId.startsWith('topic:')
                              ? `Mở ${item.lessonTitle}`
                              : unlocked
                                ? `Mở chương: ${item.lessonTitle}`
                                : `Xem mục lục ${item.level}`})
                          </button>
                        ) : (
                          <span className="kicker">({item.lessonTitle})</span>
                        )}
                      </div>
                    </div>
                    <div className="row-wrap">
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
                          className="link-action danger"
                          onClick={() => onDeleteCard(item.id)}
                        >
                          Bỏ kẹp
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="link-action"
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
            <span className="kicker">KẾT QUẢ KHỚP: {filteredGrammar.length} CHUYÊN ĐỀ NGỮ PHÁP</span>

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

        {/* ================= TAB 4: PERSONAL MARGIN NOTES ================= */}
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
  );
}
