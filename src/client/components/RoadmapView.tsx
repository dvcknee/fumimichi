import { ALL_LESSONS, CURRICULUM_BUNDLE, LEVEL_METAS } from '../../content/index';
import { isLessonUnlocked } from '../../domain/progress';
import type { Lesson, LessonKind, LevelId, PlacementTest, UserProgressState } from '../../domain/types';
import { HankoSeal, IconLock } from './Icons';

interface RoadmapViewProps {
  selectedLevel: LevelId;
  progress: UserProgressState;
  onSelectLevel: (level: LevelId) => void;
  onOpenLesson: (lesson: Lesson, initialMode: 'learn' | 'quiz', quizTier?: 1 | 2 | 3) => void;
  onStartPlacement: (test: PlacementTest) => void;
}

const VOLUME_TAB_LABELS: Record<LevelId, string> = {
  kana: '零 · Kana',
  n5: '一 · N5',
  n4: '二 · N4',
  n3: '三 · N3',
  n2: '四 · N2',
  n1: '五 · N1',
};

const SPINE_LABELS: Record<LevelId, string> = {
  kana: '第零巻・仮名入門',
  n5: '第一巻・初級基礎',
  n4: '第二巻・初級完成',
  n3: '第三巻・中級橋渡',
  n2: '第四巻・中上級実戦',
  n1: '第五巻・上級論評',
};

const RUBRIC_KANJI: Record<LessonKind, string> = {
  kana: '仮名 · KANA',
  vocab: '語彙 · TỪ VỰNG',
  kanji: '漢字 · CHỮ HÁN',
  grammar: '文法 · NGỮ PHÁP',
  reading: '読解 · ĐỌC HIỂU',
};

const CHAPTER_KANJI = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];

export function RoadmapView({
  selectedLevel,
  progress,
  onSelectLevel,
  onOpenLesson,
  onStartPlacement,
}: RoadmapViewProps) {
  const levelMeta = LEVEL_METAS.find((m) => m.id === selectedLevel) ?? LEVEL_METAS[0];
  const lessons = ALL_LESSONS.filter((l) => l.level === selectedLevel).sort((a, b) => a.order - b.order);
  const levelUnlocked = progress.unlockedLevels[selectedLevel];
  const placement =
    selectedLevel === 'kana'
      ? undefined
      : CURRICULUM_BUNDLE.placementTests.find((t) => t.level === selectedLevel);
  const placementRecord = progress.placementPassed[selectedLevel];

  return (
    <div className="book-spread">
      <aside className="book-spine" aria-hidden="true">
        <span>文道・巻次目録</span>
        <span className="book-spine-accent">{SPINE_LABELS[selectedLevel]}</span>
      </aside>

      <div className="stack-lg">
        <div className="volume-strip" role="tablist" aria-label="Chọn quyển trình độ">
          {LEVEL_METAS.map((lvl) => {
            const isUnlocked = progress.unlockedLevels[lvl.id];
            const isActive = lvl.id === selectedLevel;
            return (
              <button
                key={lvl.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`volume-tab ${isActive ? 'active' : ''}`}
                onClick={() => onSelectLevel(lvl.id)}
              >
                {!isUnlocked && <IconLock size={12} />}
                <span>{VOLUME_TAB_LABELS[lvl.id]}</span>
              </button>
            );
          })}
        </div>

        <header className="stack-sm" style={{ paddingTop: '0.25rem' }}>
          <div className="row-between">
            <span className="kicker">{levelMeta.code}</span>
            <span className="kicker">
              CHẾ ĐỘ FURIGANA MẶC ĐỊNH: {levelMeta.defaultFurigana ? 'BẬT' : 'ẨN ĐỂ LUYỆN CHỮ HÁN'}
            </span>
          </div>
          <h1 className="title-section">{levelMeta.title}</h1>
          <p className="text-muted" style={{ margin: 0, maxWidth: '64ch' }}>
            {levelMeta.subtitle}
          </p>
        </header>

        {placement && (
          <div className="ruled-callout row-between">
            <div className="stack-sm" style={{ maxWidth: '60ch' }}>
              <div className="title-item">
                {levelUnlocked
                  ? placementRecord
                    ? `Đã vượt qua kỳ khảo thí vượt cấp (${placementRecord.score}%)`
                    : 'Quyển này đã được mở khóa'
                  : 'Quyển này đang khóa · Dành cho người đã có nền tảng trình độ trước'}
              </div>
              <div className="text-muted" style={{ fontSize: '0.84rem' }}>
                {placement.title}: Đạt từ {placement.passThresholdPercent}% để mở ngay toàn bộ bài học trong quyển và nhận +{placement.bonusXp} XP.
              </div>
            </div>
            <button
              type="button"
              className={`btn ${levelUnlocked ? '' : 'btn-primary'}`}
              onClick={() => onStartPlacement(placement)}
            >
              {placementRecord ? 'Khảo thí lại' : 'Làm bài thi vượt cấp'}
            </button>
          </div>
        )}

        <section className="toc-list" aria-label={`Danh mục bài học ${levelMeta.code}`}>
          {lessons.map((lesson, idx) => {
            const unlocked = isLessonUnlocked(lesson, lessons, progress);
            const stars = progress.lessonStars[lesson.id]?.stars ?? 0;
            const chapterChar = CHAPTER_KANJI[idx] ?? String(idx + 1);

            return (
              <article key={lesson.id} className="toc-row">
                <div className={`toc-numeral ${unlocked ? '' : 'locked'}`}>
                  {unlocked ? chapterChar : <IconLock size={15} />}
                </div>

                <div className="stack-sm">
                  <div className="row-wrap">
                    <span className="rubric-tag">{RUBRIC_KANJI[lesson.kind]}</span>
                    <span className="mono-folio text-muted" style={{ fontSize: '0.75rem' }}>
                      +{lesson.xpReward} XP
                    </span>
                  </div>

                  <h2 className="title-item">{lesson.title}</h2>
                  <p className="text-muted" style={{ margin: 0, fontSize: '0.87rem' }}>
                    {lesson.summary}
                  </p>

                  <div className="row-wrap" style={{ paddingTop: '0.35rem', gap: '1rem' }}>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      disabled={!unlocked}
                      onClick={() => onOpenLesson(lesson, 'learn')}
                    >
                      {lesson.cards ? `Mở sổ thẻ (${lesson.cards.length} mục)` : 'Mở trang bài đọc'}
                    </button>
                    <button
                      type="button"
                      className="link-action"
                      disabled={!unlocked}
                      onClick={() => onOpenLesson(lesson, 'quiz', 1)}
                    >
                      Khảo thí ấn 可 (80%)
                    </button>
                    <button
                      type="button"
                      className="link-action"
                      disabled={!unlocked}
                      onClick={() => onOpenLesson(lesson, 'quiz', 2)}
                    >
                      Ấn 良 (85%)
                    </button>
                    <button
                      type="button"
                      className="link-action"
                      disabled={!unlocked}
                      onClick={() => onOpenLesson(lesson, 'quiz', 3)}
                    >
                      Ấn 極 (100%)
                    </button>
                  </div>

                  {!unlocked && (
                    <div className="text-muted" style={{ fontSize: '0.78rem' }}>
                      {levelUnlocked
                        ? 'Đạt tối thiểu ấn 可 (80%) ở bài đứng trước để đọc tiếp bài này.'
                        : 'Hoàn thành quyển trước hoặc làm bài thi vượt cấp ở khung phía trên.'}
                    </div>
                  )}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.3rem' }}>
                  <HankoSeal stars={stars} />
                </div>
              </article>
            );
          })}
        </section>
      </div>
    </div>
  );
}
