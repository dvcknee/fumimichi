import { useMemo, useState } from 'react';
import { ALL_LESSONS, getCourseDictionary } from '../../content/index';
import { romajiToHiragana } from '../../domain/romaji';
import type { UserProgressState } from '../../domain/types';
import { speakJapanese } from '../storage';
import { IconVolume } from './Icons';

interface NotebookViewProps {
  progress: UserProgressState;
  onBookmarkCard: (
    cardId: string,
    customPayload?: { headword: string; reading: string; meaningVi: string; examplePlain: string }
  ) => void;
  onSaveNote: (noteKey: string, text: string) => void;
}

export function NotebookView({ progress, onBookmarkCard, onSaveNote }: NotebookViewProps) {
  const [query, setQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState('ALL');
  const [generalNote, setGeneralNote] = useState(progress.notes['general']?.text ?? '');

  const allEntries = useMemo(() => getCourseDictionary(), []);

  const filteredEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    const hiraQ = q ? romajiToHiragana(q) : '';
    return allEntries.filter((entry) => {
      if (levelFilter !== 'ALL' && entry.level !== levelFilter) {
        return false;
      }
      if (!q) return true;
      return (
        entry.headword.toLowerCase().includes(q) ||
        entry.reading.toLowerCase().includes(q) ||
        (hiraQ.length > 0 && entry.reading.includes(hiraQ)) ||
        entry.meaningVi.toLowerCase().includes(q)
      );
    });
  }, [allEntries, query, levelFilter]);

  const lessonNotesList = Object.entries(progress.notes)
    .filter(([key, val]) => key !== 'general' && val.text.trim().length > 0)
    .map(([key, val]) => {
      const lesson = ALL_LESSONS.find((l) => l.id === key);
      return {
        key,
        title: lesson ? `${lesson.level.toUpperCase()} · ${lesson.title}` : key,
        text: val.text,
      };
    });

  return (
    <div className="book-spread">
      <aside className="book-spine" aria-hidden="true">
        <span>文道・語彙索引</span>
        <span className="book-spine-accent">個人手記</span>
      </aside>

      <div className="stack-xl">
        <section className="stack-lg">
          <header
            className="row-between"
            style={{ borderBottom: '1.5px solid var(--ink-rule)', paddingBottom: '0.9rem' }}
          >
            <div>
              <span className="kicker">索引 · BẢNG CHỈ MỤC TỪ VỰNG TOÀN KHÓA</span>
              <h1 className="title-section" style={{ marginTop: '0.2rem' }}>
                Tra cứu chữ Hán & thuật ngữ ({filteredEntries.length} mục)
              </h1>
            </div>
          </header>

          <div className="split-2">
            <div className="field">
              <label htmlFor="notebook-search-input">Tìm theo chữ Hán, Hiragana, Romaji hoặc nghĩa tiếng Việt</label>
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
            {filteredEntries.map((item) => {
              const saved = Boolean(progress.srsDeck[item.id]);
              return (
                <div key={item.id} className="toc-row">
                  <div className="mono-folio kicker" style={{ paddingTop: '0.2rem' }}>
                    {item.level}
                  </div>
                  <div className="stack-sm">
                    <div>
                      <strong className="jp-serif" style={{ fontSize: '1.15rem' }}>{item.headword}</strong>{' '}
                      <span className="text-muted jp-sans">({item.reading})</span> ·{' '}
                      <strong>{item.meaningVi}</strong>
                    </div>
                    <div className="text-muted jp-serif" style={{ fontSize: '0.88rem' }}>
                      {item.examplePlain} <span className="kicker">({item.lessonTitle})</span>
                    </div>
                  </div>
                  <div className="row-wrap">
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => speakJapanese(item.headword)}
                    >
                      <IconVolume size={13} />
                    </button>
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
                      {saved ? 'Đã kẹp' : '+ Kẹp Sổ ôn'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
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
            <div className="toc-list" style={{ marginTop: '0.5rem' }}>
              {lessonNotesList.map((n) => (
                <div
                  key={n.key}
                  className="stack-sm"
                  style={{ padding: '0.75rem 0', borderBottom: '1px solid var(--border)' }}
                >
                  <div className="title-item">{n.title}</div>
                  <div style={{ whiteSpace: 'pre-wrap', fontSize: '0.88rem' }}>{n.text}</div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
