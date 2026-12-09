import { LESSON_OUTLINES, LEVEL_METAS, PLACEMENT_TESTS } from '../../content/index';
import { isLessonUnlocked } from '../../domain/progress';
import type {
  LessonKind,
  LessonOutline,
  LevelId,
  MockExamLevelId,
  PlacementTest,
  UserProgressState,
} from '../../domain/types';
import { HankoSeal, IconLock } from './Icons';

interface RoadmapViewProps {
  selectedLevel: LevelId;
  progress: UserProgressState;
  onSelectLevel: (level: LevelId) => void;
  onOpenLesson: (lesson: LessonOutline, initialMode: 'learn' | 'quiz', quizTier?: 1 | 2 | 3) => void;
  onStartPlacement: (test: PlacementTest) => void;
  onOpenKanaChart: () => void;
  onOpenConjugation: () => void;
  onOpenMockExam: (level: MockExamLevelId) => void;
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
  listening: '聴解 · NGHE HIỂU',
};

const CHAPTER_KANJI = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];

export function RoadmapView({
  selectedLevel,
  progress,
  onSelectLevel,
  onOpenLesson,
  onStartPlacement,
  onOpenKanaChart,
  onOpenConjugation,
  onOpenMockExam,
}: RoadmapViewProps) {
  const levelMeta = LEVEL_METAS.find((m) => m.id === selectedLevel) ?? LEVEL_METAS[0];
  const lessons = LESSON_OUTLINES.filter((l) => l.level === selectedLevel).sort((a, b) => a.order - b.order);
  const levelUnlocked = progress.unlockedLevels[selectedLevel];
  const placement =
    selectedLevel === 'kana'
      ? undefined
      : PLACEMENT_TESTS.find((t) => t.level === selectedLevel);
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

        <header className="stack-sm pt-xs">
          <div className="row-between">
            <span className="kicker">{levelMeta.code}</span>
            <span className="kicker">
              CHẾ ĐỘ FURIGANA MẶC ĐỊNH: {levelMeta.defaultFurigana ? 'BẬT' : 'ẨN ĐỂ LUYỆN CHỮ HÁN'}
            </span>
          </div>
          <h1 className="title-section">{levelMeta.title}</h1>
          <p className="text-muted prose-measure">
            {levelMeta.subtitle}
          </p>
        </header>

        {selectedLevel === 'kana' && (
          <div className="ruled-callout row-between">
            <div className="stack-sm prose-narrow">
              <div className="title-item">
                五十音図 · Bảng tra cứu & phát âm toàn bộ Hiragana / Katakana
              </div>
              <div className="text-muted text-sm">
                Tra cứu đủ 46 âm cơ bản, 25 âm đục / bán đục, 24 âm ghép nhỏ và 6 cặp chữ Katakana dễ nhầm lẫn kèm khung khảo nhanh phản xạ mặt chữ.
              </div>
            </div>
            <button type="button" className="btn btn-primary" onClick={onOpenKanaChart}>
              Mở Bảng 50 âm tương tác
            </button>
          </div>
        )}

        {placement && (
          <div className="ruled-callout row-between">
            <div className="stack-sm prose-narrow">
              <div className="title-item">
                {levelUnlocked
                  ? placementRecord
                    ? `Đã vượt qua kỳ khảo thí vượt cấp (${placementRecord.score}%)`
                    : 'Quyển này đã được mở khóa'
                  : 'Quyển này đang khóa · Dành cho người đã có nền tảng trình độ trước'}
              </div>
              <div className="text-muted text-sm">
                {placement.title}: Đạt từ {placement.passThresholdPercent}% để mở ngay toàn bộ bài học trong quyển và nhận +{placement.bonusXp} XP.
              </div>
            </div>
            <button
              type="button"
              className={`btn ${levelUnlocked ? '' : 'btn-primary'}`}
              onClick={() => onStartPlacement(placement)}
            >
              {placementRecord ? 'Khảo thí vượt cấp lại' : 'Làm bài thi vượt cấp'}
            </button>
          </div>
        )}

        {(selectedLevel === 'n5' || selectedLevel === 'n4') && (
          <div className="ruled-callout row-between">
            <div className="stack-sm prose-narrow">
              <div className="title-item">
                活用道場 · Võ đường luyện phản xạ chia thể Động từ & Tính từ (N5 - N4)
              </div>
              <div className="text-muted text-sm">
                Luyện gõ trực tiếp 8 thể nền tảng (ます · ない · て · た · Khả năng · Ý chí · Điều kiện ば · Bị động) cho cả 3 nhóm động từ và tính từ い / な kèm nhắc bẫy ngoại lệ.
              </div>
            </div>
            <button type="button" className="btn" onClick={onOpenConjugation}>
              Vào luyện chia thể →
            </button>
          </div>
        )}

        {selectedLevel !== 'kana' && (
          <div className="ruled-callout row-between">
            <div className="stack-sm prose-narrow">
              <div className="title-item">
                模擬試験 · Phòng thi thử tổng hợp JLPT {selectedLevel.toUpperCase()} bấm giờ (180 điểm)
              </div>
              <div className="text-muted text-sm">
                {progress.mockExams?.[selectedLevel]
                  ? `Kỷ lục hiện tại: ${progress.mockExams[selectedLevel].totalScore}/180 điểm (${progress.mockExams[selectedLevel].passed ? '合格 · Đạt chuẩn' : '不合格 · Chưa đạt'}).`
                  : 'Mô phỏng đủ 3 phần Từ vựng · Đọc ngữ pháp · Nghe hiểu có điểm liệt thành phần (19/60) và xuất Phiếu báo điểm chuẩn JEES.'}
              </div>
            </div>
            <button
              type="button"
              className="btn btn-soft"
              onClick={() => onOpenMockExam(selectedLevel)}
            >
              Vào phòng thi thử {selectedLevel.toUpperCase()} →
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
                    <span className="mono-folio text-muted text-xs">
                      +{lesson.xpReward} XP
                    </span>
                  </div>

                  <h2 className="title-item">{lesson.title}</h2>
                  <p className="text-muted prose-measure text-sm">
                    {lesson.summary}
                  </p>

                  <div className="chapter-actions">
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      disabled={!unlocked}
                      onClick={() => onOpenLesson(lesson, 'learn')}
                    >
                      {lesson.cardCount > 0
                        ? `Mở sổ thẻ (${lesson.cardCount} mục)`
                        : lesson.kind === 'listening'
                          ? 'Mở bài luyện nghe'
                          : 'Mở trang bài đọc'}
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
                    <div className="text-muted text-xs">
                      {levelUnlocked
                        ? 'Đạt tối thiểu ấn 可 (80%) ở bài đứng trước để đọc tiếp bài này.'
                        : 'Hoàn thành quyển trước hoặc làm bài thi vượt cấp ở khung phía trên.'}
                    </div>
                  )}
                </div>

                <div className="toc-actions-col">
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
