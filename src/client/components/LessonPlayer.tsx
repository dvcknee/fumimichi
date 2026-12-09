import { useEffect, useState, type FormEvent } from 'react';
import { getCourseDictionary, LEVEL_METAS } from '../../content/index';
import { evaluateQuizStars } from '../../domain/progress';
import { checkActiveRecallAnswer, romajiToHiragana } from '../../domain/romaji';
import type { Lesson, PlacementTest, StudyCard, UserProgressState } from '../../domain/types';
import { speakJapanese } from '../storage';
import { HankoSeal, IconBook, IconVolume } from './Icons';
import { RubyText } from './RubyText';

interface LessonPlayerProps {
  lesson: Lesson | null;
  placementTest: PlacementTest | null;
  initialMode: 'learn' | 'quiz';
  initialTier: 1 | 2 | 3;
  zenMode: boolean;
  progress: UserProgressState;
  onToggleZen: () => void;
  onExit: () => void;
  onBookmarkCard: (
    cardId: string,
    customPayload?: { headword: string; reading: string; meaningVi: string; examplePlain: string }
  ) => void;
  onReviewCardResult: (cardId: string, remembered: boolean) => void;
  onSaveNote: (noteKey: string, text: string) => void;
  onCompleteLessonQuiz: (lesson: Lesson, earnedStars: 0 | 1 | 2 | 3, scorePercent: number) => void;
  onCompletePlacement: (test: PlacementTest, passed: boolean, scorePercent: number) => void;
}

const TIER_SEAL_NAME: Record<1 | 2 | 3, string> = {
  1: '可 (80%)',
  2: '良 (85%)',
  3: '極 (100%)',
};

export function LessonPlayer({
  lesson,
  placementTest,
  initialMode,
  initialTier,
  zenMode,
  progress,
  onToggleZen,
  onExit,
  onBookmarkCard,
  onReviewCardResult,
  onSaveNote,
  onCompleteLessonQuiz,
  onCompletePlacement,
}: LessonPlayerProps) {
  const activeLevelId = lesson ? lesson.level : placementTest ? placementTest.level : 'n5';
  const levelMeta = LEVEL_METAS.find((m) => m.id === activeLevelId) ?? LEVEL_METAS[0];

  const [mode, setMode] = useState<'learn' | 'quiz'>(placementTest ? 'quiz' : initialMode);
  const [furiganaOn, setFuriganaOn] = useState<boolean>(levelMeta.defaultFurigana);
  const [notebookOpen, setNotebookOpen] = useState<boolean>(false);
  const [dictQuery, setDictQuery] = useState<string>('');

  const [cardIndex, setCardIndex] = useState<number>(0);
  const [flipped, setFlipped] = useState<boolean>(false);
  const [recallInput, setRecallInput] = useState<string>('');
  const [recallChecked, setRecallChecked] = useState<{ correct: boolean; expected: string } | null>(null);

  const [quizTier, setQuizTier] = useState<1 | 2 | 3>(initialTier);
  const [qIndex, setQIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);

  const noteKey = lesson ? lesson.id : placementTest ? `placement-${placementTest.level}` : 'general';
  const [noteDraft, setNoteDraft] = useState<string>(progress.notes[noteKey]?.text ?? '');

  useEffect(() => {
    setFuriganaOn(levelMeta.defaultFurigana);
    setMode(placementTest ? 'quiz' : initialMode);
    setQuizTier(initialTier);
    setCardIndex(0);
    setFlipped(false);
    setRecallInput('');
    setRecallChecked(null);
    setQIndex(0);
    setSelectedOption(null);
    setCorrectCount(0);
    setQuizFinished(false);
    setNoteDraft(progress.notes[noteKey]?.text ?? '');
  }, [lesson?.id, placementTest?.level, initialMode, initialTier]);

  const cards: StudyCard[] = lesson?.cards ?? [];
  const currentCard: StudyCard | undefined = cards[cardIndex];

  useEffect(() => {
    if (mode !== 'learn' || !currentCard) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        speakJapanese(currentCard.headword);
      } else if (e.key === ' ') {
        e.preventDefault();
        setFlipped(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode, currentCard]);

  const questions = placementTest ? placementTest.questions : lesson?.quiz ?? [];
  const currentQuestion = questions[qIndex];

  function startQuizDirectly(tier: 1 | 2 | 3) {
    setQuizTier(tier);
    setMode('quiz');
    setQIndex(0);
    setSelectedOption(null);
    setCorrectCount(0);
    setQuizFinished(false);
  }

  function handleCheckRecall(e: FormEvent) {
    e.preventDefault();
    if (!currentCard) return;
    const res = checkActiveRecallAnswer(recallInput, currentCard.reading, currentCard.romaji);
    setRecallChecked({ correct: res.correct, expected: currentCard.reading });
  }

  function advanceCard(remembered: boolean) {
    if (currentCard) {
      if (!remembered || progress.srsDeck[currentCard.id]) {
        onReviewCardResult(currentCard.id, remembered);
      }
    }
    setFlipped(false);
    setRecallInput('');
    setRecallChecked(null);
    if (cardIndex + 1 < cards.length) {
      setCardIndex(cardIndex + 1);
    } else {
      startQuizDirectly(1);
    }
  }

  function handleSelectQuizOption(optIdx: number) {
    if (selectedOption !== null || !currentQuestion) return;
    setSelectedOption(optIdx);
    const isRight = optIdx === currentQuestion.correctIndex;
    const nextCorrect = isRight ? correctCount + 1 : correctCount;
    setCorrectCount(nextCorrect);
  }

  function handleNextQuestion() {
    if (qIndex + 1 < questions.length) {
      setQIndex(qIndex + 1);
      setSelectedOption(null);
      return;
    }
    setQuizFinished(true);
    if (placementTest) {
      const scorePercent = Math.round((correctCount / questions.length) * 100);
      const passed = scorePercent >= placementTest.passThresholdPercent;
      onCompletePlacement(placementTest, passed, scorePercent);
    } else if (lesson) {
      const evalRes = evaluateQuizStars(correctCount, questions.length, quizTier);
      onCompleteLessonQuiz(lesson, evalRes.earnedStars, evalRes.scorePercent);
    }
  }

  const dictionaryMatches = dictQuery.trim()
    ? getCourseDictionary()
        .filter((item) => {
          const q = dictQuery.trim().toLowerCase();
          return (
            item.headword.toLowerCase().includes(q) ||
            item.reading.toLowerCase().includes(q) ||
            (romajiToHiragana(q).length > 0 && item.reading.includes(romajiToHiragana(q))) ||
            item.meaningVi.toLowerCase().includes(q)
          );
        })
        .slice(0, 6)
    : [];

  const liveHiraganaPreview = recallInput.trim()
    ? romajiToHiragana(recallInput, { finalizeTrailingN: false })
    : '';

  return (
    <div className="book-spread" data-furigana={furiganaOn ? 'on' : 'off'}>
      <aside className="book-spine" aria-hidden="true">
        <span>文道・精読学習頁</span>
        <span className="book-spine-accent">{placementTest ? '昇級試験' : levelMeta.code}</span>
      </aside>

      <div className="stack-lg">
        <header className="lesson-toolbar" aria-label="Thanh điều khiển trang sách">
          <div className="row-wrap" style={{ gap: '0.9rem' }}>
            <button type="button" className="link-action" onClick={onExit}>
              ← Mục lục quyển
            </button>
            {lesson && (
              <div className="row-wrap">
                <button
                  type="button"
                  className={`btn btn-sm ${mode === 'learn' ? 'btn-soft' : ''}`}
                  onClick={() => setMode('learn')}
                >
                  Trang học
                </button>
                <button
                  type="button"
                  className={`btn btn-sm ${mode === 'quiz' ? 'btn-soft' : ''}`}
                  onClick={() => startQuizDirectly(quizTier)}
                >
                  Khảo thí ấn {TIER_SEAL_NAME[quizTier]}
                </button>
              </div>
            )}
          </div>

          <div className="row-wrap">
            <button
              type="button"
              className={`btn btn-sm ${furiganaOn ? 'btn-soft' : ''}`}
              onClick={() => setFuriganaOn((v) => !v)}
            >
              Furigana: {furiganaOn ? 'Bật' : 'Ẩn'}
            </button>
            <button
              type="button"
              className={`btn btn-sm ${zenMode ? 'btn-soft' : ''}`}
              onClick={onToggleZen}
            >
              Zen: {zenMode ? 'Đang bật' : 'Tắt'}
            </button>
            <button
              type="button"
              className={`btn btn-sm ${notebookOpen ? 'btn-primary' : ''}`}
              onClick={() => setNotebookOpen((v) => !v)}
            >
              <IconBook size={13} /> Sổ tay
            </button>
          </div>
        </header>

        {notebookOpen && (
          <aside className="paper-sheet stack-md" aria-label="Sổ tay tra nhanh và ghi chú lề sách">
            <div className="split-2">
              <div className="stack-sm">
                <div className="field">
                  <label htmlFor="inline-dict-search">Tra nhanh mục từ trong sách (Nhật / Romaji / Việt)</label>
                  <input
                    id="inline-dict-search"
                    className="input"
                    type="text"
                    value={dictQuery}
                    onChange={(e) => setDictQuery(e.target.value)}
                  />
                </div>
                {dictionaryMatches.length > 0 && (
                  <div className="toc-list">
                    {dictionaryMatches.map((entry) => (
                      <div
                        key={entry.id}
                        className="row-between"
                        style={{ padding: '0.45rem 0', borderBottom: '1px solid var(--border)', fontSize: '0.86rem' }}
                      >
                        <div>
                          <strong className="jp-serif">{entry.headword}</strong>{' '}
                          <span className="text-muted">({entry.reading})</span> · {entry.meaningVi}
                        </div>
                        <span className="kicker">{entry.level}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="stack-sm">
                <div className="field">
                  <label htmlFor="inline-lesson-note">Ghi chú bên lề trang học này (tự lưu & đồng bộ)</label>
                  <textarea
                    id="inline-lesson-note"
                    className="textarea"
                    rows={3}
                    value={noteDraft}
                    onChange={(e) => {
                      setNoteDraft(e.target.value);
                      onSaveNote(noteKey, e.target.value);
                    }}
                  />
                </div>
              </div>
            </div>
          </aside>
        )}

        {mode === 'learn' && lesson && currentCard && (
          <section className="paper-sheet stack-lg">
            <div className="row-between" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.65rem' }}>
              <div className="row-wrap">
                <span className="rubric-tag">{currentCard.pos}</span>
                <span className="text-muted" style={{ fontSize: '0.84rem' }}>{lesson.title}</span>
              </div>
              <span className="mono-folio kicker">
                THẺ {String(cardIndex + 1).padStart(2, '0')} / {String(cards.length).padStart(2, '0')}
              </span>
            </div>

            <div className="row-between" style={{ padding: '0.75rem 0' }}>
              <div className="tango-headword">{currentCard.headword}</div>
              <div className="row-wrap">
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => speakJapanese(currentCard.headword)}
                >
                  <IconVolume size={14} /> Phát âm <kbd>A</kbd>
                </button>
                <button
                  type="button"
                  className={`btn btn-sm ${progress.srsDeck[currentCard.id] ? 'btn-soft' : ''}`}
                  onClick={() => onBookmarkCard(currentCard.id)}
                >
                  {progress.srsDeck[currentCard.id] ? 'Đã kẹp vào Sổ ôn' : '+ Kẹp vào Sổ ôn'}
                </button>
              </div>
            </div>

            {!flipped ? (
              <div
                className="row-between"
                style={{ borderTop: '1px solid var(--border)', paddingTop: '1.1rem' }}
              >
                <span className="text-muted" style={{ fontSize: '0.9rem' }}>
                  Nhẩm lại âm đọc và nghĩa tiếng Việt trong đầu trước khi mở mặt sau thẻ từ.
                </span>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setFlipped(true)}
                >
                  Mở mặt sau & Gõ nhớ <kbd>Space</kbd>
                </button>
              </div>
            ) : (
              <div className="stack-lg" style={{ borderTop: '1px solid var(--border)', paddingTop: '1.1rem' }}>
                <div className="stack-sm">
                  <div className="title-section">{currentCard.meaningVi}</div>
                  {currentCard.note && (
                    <div className="text-muted" style={{ fontSize: '0.88rem' }}>
                      {currentCard.note}
                    </div>
                  )}
                </div>

                <form className="stack-sm" onSubmit={handleCheckRecall}>
                  <div className="field">
                    <label htmlFor="lesson-recall-input">
                      Gõ lại cách đọc bằng Hiragana hoặc Romaji trên dòng kẻ mực
                    </label>
                    <div className="row-wrap" style={{ alignItems: 'flex-end', gap: '1rem' }}>
                      <div style={{ flex: 1, minWidth: '200px' }}>
                        <input
                          id="lesson-recall-input"
                          className="ink-input jp-sans"
                          type="text"
                          autoFocus
                          value={recallInput}
                          onChange={(e) => {
                            setRecallInput(e.target.value);
                            setRecallChecked(null);
                          }}
                        />
                      </div>
                      <button type="submit" className="btn btn-soft">
                        Đối chiếu
                      </button>
                    </div>
                  </div>
                  {liveHiraganaPreview && (
                    <div className="text-muted jp-sans" style={{ fontSize: '0.82rem' }}>
                      Hiragana nhận diện: <strong>{liveHiraganaPreview}</strong>
                    </div>
                  )}
                </form>

                {recallChecked && (
                  <div
                    className={recallChecked.correct ? 'text-success' : 'text-danger'}
                    style={{ fontSize: '0.92rem', fontWeight: 600 }}
                  >
                    {recallChecked.correct
                      ? `Chính xác: ${currentCard.reading} (${currentCard.romaji})`
                      : `Âm đọc chuẩn: ${recallChecked.expected} (${currentCard.romaji})`}
                  </div>
                )}

                <div className="ruled-callout stack-sm">
                  <div className="row-between">
                    <div className="jp-serif jp-ruby" style={{ fontSize: '1.1rem' }}>
                      <RubyText markup={currentCard.exampleRubyHtml} />
                    </div>
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => speakJapanese(currentCard.examplePlain)}
                    >
                      <IconVolume size={13} /> Câu mẫu
                    </button>
                  </div>
                  <div className="text-muted" style={{ fontSize: '0.88rem' }}>
                    {currentCard.exampleVi}
                  </div>
                </div>

                <div className="row-between" style={{ paddingTop: '0.25rem' }}>
                  <div>
                    {cardIndex > 0 && (
                      <button
                        type="button"
                        className="link-action"
                        onClick={() => {
                          setCardIndex(cardIndex - 1);
                          setFlipped(false);
                          setRecallInput('');
                          setRecallChecked(null);
                        }}
                      >
                        ← Tờ thẻ trước
                      </button>
                    )}
                  </div>
                  <div className="row-wrap">
                    <button type="button" className="btn" onClick={() => advanceCard(false)}>
                      Cần ôn lại
                    </button>
                    <button type="button" className="btn btn-primary" onClick={() => advanceCard(true)}>
                      {cardIndex + 1 < cards.length ? 'Đã thuộc · Tờ tiếp theo' : 'Hoàn tất sổ thẻ · Vào khảo thí'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </section>
        )}

        {mode === 'learn' && lesson && lesson.grammar && (
          <article className="paper-sheet stack-xl">
            <header className="stack-sm" style={{ borderBottom: '1.5px solid var(--ink-rule)', paddingBottom: '1rem' }}>
              <span className="kicker">文法解説 · CHUYÊN ĐỀ NGỮ PHÁP</span>
              <h1 className="title-display" style={{ fontSize: '1.75rem' }}>{lesson.title}</h1>
              <p className="text-muted" style={{ margin: 0, maxWidth: '66ch' }}>
                {lesson.grammar.coreMeaning}
              </p>
            </header>

            <section className="stack-md">
              <h2 className="title-item">一、 Quy tắc kết hợp</h2>
              <div className="toc-list">
                {lesson.grammar.structure.map((rule) => (
                  <div
                    key={rule}
                    className="jp-sans"
                    style={{ padding: '0.7rem 0.25rem', borderBottom: '1px solid var(--border)', fontWeight: 600 }}
                  >
                    {rule}
                  </div>
                ))}
              </div>
            </section>

            <section className="stack-md">
              <h2 className="title-item">二、 Phân tích câu văn mẫu</h2>
              <div className="stack-lg">
                {lesson.grammar.examples.map((ex) => (
                  <div key={ex.plainJp} className="ruled-callout stack-sm">
                    <div className="row-between">
                      <div className="jp-serif jp-ruby" style={{ fontSize: '1.15rem' }}>
                        <RubyText markup={ex.rubyHtml} />
                      </div>
                      <button
                        type="button"
                        className="btn btn-sm"
                        onClick={() => speakJapanese(ex.plainJp)}
                      >
                        <IconVolume size={13} /> Nghe
                      </button>
                    </div>
                    <div style={{ fontWeight: 600 }}>{ex.vi}</div>
                    <div className="text-muted" style={{ fontSize: '0.86rem' }}>
                      Chú giải: {ex.analysis}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="stack-sm">
              <h2 className="title-item">三、 Lỗi sai thường gặp</h2>
              <ul style={{ margin: 0, paddingLeft: '1.25rem', maxWidth: '66ch' }} className="stack-sm">
                {lesson.grammar.commonMistakes.map((m) => (
                  <li key={m} style={{ fontSize: '0.92rem' }}>{m}</li>
                ))}
              </ul>
            </section>

            <footer
              className="row-between"
              style={{ borderTop: '1px solid var(--ink-rule)', paddingTop: '1.15rem' }}
            >
              <div>
                <div className="title-item">Chuyển sang phần khảo thí</div>
                <div className="text-muted" style={{ fontSize: '0.84rem' }}>
                  Vào thẳng Câu hỏi 01 để đóng dấu hoàn thành bài học này.
                </div>
              </div>
              <div className="row-wrap">
                <button type="button" className="btn" onClick={() => startQuizDirectly(1)}>
                  Khảo thí ấn 可 (80%)
                </button>
                <button type="button" className="btn btn-primary" onClick={() => startQuizDirectly(3)}>
                  Khảo thí ấn 極 (100%)
                </button>
              </div>
            </footer>
          </article>
        )}

        {mode === 'learn' && lesson && lesson.reading && (
          <article className="paper-sheet stack-xl">
            <header className="stack-sm" style={{ borderBottom: '1.5px solid var(--ink-rule)', paddingBottom: '1rem' }}>
              <span className="kicker">読解本文 · TRANG ĐỌC HIỂU NGUYÊN BẢN</span>
              <h1 className="title-display" style={{ fontSize: '1.75rem' }}>{lesson.reading.title}</h1>
              <p className="text-muted" style={{ margin: 0, fontSize: '0.88rem', maxWidth: '66ch' }}>
                {lesson.reading.contextNote}
              </p>
            </header>

            <div className="stack-lg" style={{ maxWidth: '66ch', padding: '0.35rem 0' }}>
              {lesson.reading.paragraphsRubyHtml.map((para, idx) => (
                <p
                  key={idx}
                  className="jp-serif jp-ruby"
                  style={{ margin: 0, fontSize: '1.18rem', textIndent: '1em' }}
                >
                  <RubyText markup={para} />
                </p>
              ))}
            </div>

            <section className="stack-sm">
              <h2 className="title-item">Chú giải từ vựng trọng tâm trong bài</h2>
              <div className="toc-list">
                {lesson.reading.keyTerms.map((kt) => {
                  const customId = `${lesson.id}-${kt.term}`;
                  const saved = Boolean(progress.srsDeck[customId]);
                  return (
                    <div
                      key={kt.term}
                      className="row-between"
                      style={{ padding: '0.7rem 0.25rem', borderBottom: '1px solid var(--border)' }}
                    >
                      <div>
                        <strong className="jp-serif" style={{ fontSize: '1.08rem' }}>{kt.term}</strong>{' '}
                        <span className="text-muted jp-sans">({kt.reading})</span> · {kt.meaningVi}
                      </div>
                      <div className="row-wrap">
                        <button
                          type="button"
                          className="btn btn-sm"
                          onClick={() => speakJapanese(kt.term)}
                        >
                          <IconVolume size={13} />
                        </button>
                        <button
                          type="button"
                          className="link-action"
                          onClick={() =>
                            onBookmarkCard(customId, {
                              headword: kt.term,
                              reading: kt.reading,
                              meaningVi: kt.meaningVi,
                              examplePlain: lesson.reading?.title ?? '',
                            })
                          }
                        >
                          {saved ? 'Đã kẹp Sổ ôn' : '+ Kẹp Sổ ôn'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <footer
              className="row-between"
              style={{ borderTop: '1px solid var(--ink-rule)', paddingTop: '1.15rem' }}
            >
              <div>
                <div className="title-item">Khảo thí đọc hiểu văn bản</div>
                <div className="text-muted" style={{ fontSize: '0.84rem' }}>
                  Đối chiếu luận điểm và chi tiết thông tin vừa đọc.
                </div>
              </div>
              <button type="button" className="btn btn-primary" onClick={() => startQuizDirectly(1)}>
                Mở Câu hỏi 01 →
              </button>
            </footer>
          </article>
        )}

        {mode === 'quiz' && !quizFinished && currentQuestion && (
          <section className="paper-sheet stack-lg">
            <div className="row-between" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.65rem' }}>
              <div className="row-wrap">
                <span className="rubric-tag">
                  {placementTest
                    ? `KHẢO THÍ VƯỢT CẤP ${placementTest.level.toUpperCase()}`
                    : `KHẢO THÍ ẤN ${TIER_SEAL_NAME[quizTier]}`}
                </span>
              </div>
              <span className="mono-folio kicker">
                CÂU {String(qIndex + 1).padStart(2, '0')} / {String(questions.length).padStart(2, '0')}
              </span>
            </div>

            <h2 className="title-section jp-sans">{currentQuestion.prompt}</h2>

            <div className="stack-sm">
              {currentQuestion.options.map((opt, idx) => {
                let cls = 'quiz-option jp-sans';
                if (selectedOption !== null) {
                  if (idx === currentQuestion.correctIndex) cls += ' correct';
                  else if (idx === selectedOption) cls += ' wrong';
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    className={cls}
                    disabled={selectedOption !== null}
                    onClick={() => handleSelectQuizOption(idx)}
                  >
                    <strong className="mono-folio" style={{ marginRight: '0.5rem' }}>
                      {String.fromCharCode(65 + idx)}.
                    </strong>
                    {opt}
                  </button>
                );
              })}
            </div>

            {selectedOption !== null && (
              <div className="ruled-callout stack-sm">
                <strong className={selectedOption === currentQuestion.correctIndex ? 'text-success' : 'text-danger'}>
                  {selectedOption === currentQuestion.correctIndex ? 'Chính xác' : 'Chưa chính xác'}
                </strong>
                <p style={{ margin: 0, fontSize: '0.9rem' }}>{currentQuestion.explanation}</p>
                <div className="row-between" style={{ paddingTop: '0.3rem' }}>
                  <span />
                  <button type="button" className="btn btn-primary" onClick={handleNextQuestion}>
                    {qIndex + 1 < questions.length ? 'Câu tiếp theo →' : 'Tổng kết kết quả'}
                  </button>
                </div>
              </div>
            )}
          </section>
        )}

        {mode === 'quiz' && quizFinished && (
          <section className="paper-sheet stack-lg">
            {(() => {
              const scorePercent = Math.round((correctCount / Math.max(1, questions.length)) * 100);
              if (placementTest) {
                const passed = scorePercent >= placementTest.passThresholdPercent;
                return (
                  <div className="row-between">
                    <div className="stack-sm">
                      <span className="kicker">PHIẾU KẾT QUẢ VƯỢT CẤP</span>
                      <h2 className="title-section">
                        Đúng {correctCount} / {questions.length} câu ({scorePercent}%)
                      </h2>
                      <p className="text-muted" style={{ margin: 0, maxWidth: '58ch' }}>
                        {passed
                          ? `Đã mở khóa toàn bộ quyển ${placementTest.level.toUpperCase()} và ghi nhận điểm thưởng vào Nhành mực tích lũy.`
                          : `Cần đạt từ ${placementTest.passThresholdPercent}% để mở khóa vượt cấp. Bạn có thể đọc lại lời giải và thử sức lại.`}
                      </p>
                    </div>
                    <HankoSeal stars={passed ? 3 : 0} />
                  </div>
                );
              }
              const evalRes = evaluateQuizStars(correctCount, Math.max(1, questions.length), quizTier);
              return (
                <div className="row-between">
                  <div className="stack-sm">
                    <span className="kicker">PHIẾU ĐÓNG ẤN HOÀN THÀNH</span>
                    <h2 className="title-section">
                      Đúng {correctCount} / {questions.length} câu ({evalRes.scorePercent}%)
                    </h2>
                    <p className="text-muted" style={{ margin: 0, maxWidth: '58ch' }}>
                      {evalRes.passed
                        ? 'Bài học đã được đóng ấn đỏ vào mục lục quyển và điểm danh ngày học hôm nay.'
                        : 'Chưa đủ tỷ lệ yêu cầu của bậc ấn này. Hãy ôn lại trang bài học hoặc khảo thí lại.'}
                    </p>
                  </div>
                  <HankoSeal stars={evalRes.earnedStars} />
                </div>
              );
            })()}

            <div className="row-wrap" style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
              <button type="button" className="btn btn-primary" onClick={onExit}>
                Về mục lục quyển
              </button>
              <button type="button" className="btn" onClick={() => startQuizDirectly(quizTier)}>
                Khảo thí lại bậc này
              </button>
              {lesson && quizTier < 3 && (
                <button
                  type="button"
                  className="btn btn-soft"
                  onClick={() => startQuizDirectly((quizTier + 1) as 2 | 3)}
                >
                  Thử sức ấn {TIER_SEAL_NAME[(quizTier + 1) as 2 | 3]}
                </button>
              )}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
