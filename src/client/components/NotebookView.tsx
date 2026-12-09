import { useEffect, useMemo, useState } from 'react';
import {
  LESSON_OUTLINES,
  loadCourseDictionary,
  type DictionaryEntry,
} from '../../content/index';
import { romajiToHiragana } from '../../domain/romaji';
import type { UserProgressState } from '../../domain/types';
import { speakJapanese } from '../storage';
import { IconVolume } from './Icons';
import { PitchDiagram } from './PitchDiagram';

interface NotebookViewProps {
  progress: UserProgressState;
  onBookmarkCard: (
    cardId: string,
    customPayload?: { headword: string; reading: string; meaningVi: string; examplePlain: string }
  ) => void;
  onDeleteCard: (cardId: string) => void;
  onSaveNote: (noteKey: string, text: string) => void;
}

const PAGE_SIZE = 40;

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
  onBookmarkCard,
  onDeleteCard,
  onSaveNote,
}: NotebookViewProps) {
  const [query, setQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState('ALL');
  const [page, setPage] = useState(1);
  const [voiceMissing, setVoiceMissing] = useState(false);
  const [generalNote, setGeneralNote] = useState(progress.notes['general']?.text ?? '');
  const [allEntries, setAllEntries] = useState<DictionaryEntry[]>([]);

  useEffect(() => {
    setPage(1);
  }, [query, levelFilter]);

  useEffect(() => {
    let cancelled = false;
    loadCourseDictionary().then((entries) => {
      if (!cancelled) {
        setAllEntries(entries);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    const qPlain = stripViAccents(q);
    const hiraQ = q ? romajiToHiragana(q) : '';
    return allEntries.filter((entry) => {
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
  }, [allEntries, query, levelFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredEntries.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visibleEntries = filteredEntries.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const lessonNotesList = Object.entries(progress.notes)
    .filter(([key, val]) => key !== 'general' && val.text.trim().length > 0)
    .map(([key, val]) => {
      const lesson = LESSON_OUTLINES.find((l) => l.id === key);
      return {
        key,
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
        <span>文道・語彙索引</span>
        <span className="book-spine-accent">個人手記</span>
      </aside>

      <div className="stack-xl">
        <section className="stack-lg">
          <header className="row-between section-divider-bottom">
            <div>
              <span className="kicker">索引 · BẢNG CHỈ MỤC TỪ VỰNG TOÀN KHÓA</span>
              <h1 className="title-section mt-xs">
                Tra cứu chữ Hán, Âm Hán Việt & Trọng âm ({filteredEntries.length} mục)
              </h1>
            </div>
            {totalPages > 1 && (
              <span className="mono-folio kicker">
                TRANG {safePage} / {totalPages}
              </span>
            )}
          </header>

          {voiceMissing && (
            <div className="voice-notice">
              Hệ điều hành hiện chưa cài gói giọng tiếng Nhật (ja-JP). Hãy cài gói ngôn ngữ Japanese để nghe phát âm.
            </div>
          )}

          <div className="split-2">
            <div className="field">
              <label htmlFor="notebook-search-input">Tìm theo chữ Hán, Âm Hán Việt, Hiragana, Romaji hoặc nghĩa Việt</label>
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
                <option value="ALL">Toàn bộ sáu quyển (Kana đến N1)</option>
                <option value="KANA">Quyển 零 · Kana</option>
                <option value="N5">Quyển 一 · JLPT N5</option>
                <option value="N4">Quyển 二 · JLPT N4</option>
                <option value="N3">Quyển 三 · JLPT N3</option>
                <option value="N2">Quyển 四 · JLPT N2</option>
                <option value="N1">Quyển 五 · JLPT N1</option>
              </select>
            </div>
          </div>

          <div className="toc-list">
            {visibleEntries.map((item) => {
              const saved = Boolean(progress.srsDeck[item.id]);
              return (
                <div key={item.id} className="toc-row">
                  <div className="mono-folio kicker pt-xs">
                    {item.level}
                  </div>
                  <div className="stack-sm">
                    <div className="row-wrap">
                      <strong className="jp-serif dict-headword">{item.headword}</strong>
                      <PitchDiagram reading={item.reading} downstep={item.pitchAccent} />
                      {item.sinoViet && <span className="sino-tag">[{item.sinoViet}]</span>}
                      <strong>· {item.meaningVi}</strong>
                    </div>
                    <div className="text-muted jp-serif text-sm">
                      {item.examplePlain} <span className="kicker">({item.lessonTitle})</span>
                    </div>
                  </div>
                  <div className="row-wrap">
                    <button
                      type="button"
                      className="btn btn-sm"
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
                        onClick={() =>
                          onBookmarkCard(item.id, {
                            headword: item.headword,
                            reading: item.reading,
                            meaningVi: item.meaningVi,
                            examplePlain: item.examplePlain,
                          })
                        }
                      >
                        + Kẹp Sổ ôn
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {totalPages > 1 && (
            <div className="row-between">
              <button
                type="button"
                className="btn btn-sm"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                ← Trang trước
              </button>
              <span className="mono-folio text-xs text-muted">
                Trang {safePage} / {totalPages}
              </span>
              <button
                type="button"
                className="btn btn-sm"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                Trang sau →
              </button>
            </div>
          )}
        </section>

        <section className="paper-sheet stack-md">
          <div className="kicker">個人手記 · BẢN THẢO GHI CHÚ CÁ NHÂN</div>
          <h2 className="title-item">Sổ ghi chép ngữ pháp & mẹo nhớ chữ Hán</h2>
          <div className="field">
            <label htmlFor="general-scratchpad">Nội dung ghi chú chung (tự lưu trên máy và đồng bộ theo tài khoản)</label>
            <textarea
              id="general-scratchpad"
              className="textarea"
              rows={4}
              value={generalNote}
              onChange={(e) => {
                setGeneralNote(e.target.value);
                onSaveNote('general', e.target.value);
              }}
            />
          </div>

          {lessonNotesList.length > 0 && (
            <div className="toc-list">
              {lessonNotesList.map((n) => (
                <div key={n.key} className="stack-sm ruled-list-row">
                  <div className="row-between">
                    <div className="title-item">{n.title}</div>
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
          )}
        </section>
      </div>
    </div>
  );
}
