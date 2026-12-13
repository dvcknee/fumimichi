import { useState } from 'react';
import {
  getUnitsForLevel,
  LESSON_OUTLINES,
  LEVEL_BENCHMARKS,
  LEVEL_CURRICULUM_GUIDES,
  LEVEL_METAS,
  PLACEMENT_TESTS,
} from '../../content/index';
import { isLessonUnlocked, isLevelUnlockedForViewer } from '../../domain/progress';
import type {
  LessonKind,
  LessonOutline,
  LevelId,
  PlacementTest,
  UserProgressState,
} from '../../domain/types';
import { HankoSeal, IconLock } from './Icons';

interface RoadmapViewProps {
  selectedLevel: LevelId;
  progress: UserProgressState;
  isAdmin?: boolean;
  adminUnlockAll?: boolean;
  onToggleAdminPreview?: () => void;
  onSelectLevel: (level: LevelId) => void;
  onOpenLesson: (lesson: LessonOutline, initialMode: 'learn' | 'quiz', quizTier?: 1 | 2 | 3) => void;
  onStartPlacement: (test: PlacementTest) => void;
  onOpenKanaChart: () => void;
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

const KANJI_DIGITS = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九'];

function formatJapaneseNumeral(num: number): string {
  if (num <= 0 || num >= 100) return String(num);
  if (num < 10) return KANJI_DIGITS[num];
  const tens = Math.floor(num / 10);
  const ones = num % 10;
  const tensPrefix = tens === 1 ? '十' : `${KANJI_DIGITS[tens]}十`;
  return `${tensPrefix}${KANJI_DIGITS[ones]}`;
}

export function RoadmapView({
  selectedLevel,
  progress,
  isAdmin = false,
  adminUnlockAll = false,
  onToggleAdminPreview,
  onSelectLevel,
  onOpenLesson,
  onStartPlacement,
  onOpenKanaChart,
}: RoadmapViewProps) {
  const levelMeta = LEVEL_METAS.find((m) => m.id === selectedLevel) ?? LEVEL_METAS[0];
  const benchmark = LEVEL_BENCHMARKS[selectedLevel];
  const guide = LEVEL_CURRICULUM_GUIDES[selectedLevel];
  const [blueprintOpen, setBlueprintOpen] = useState<boolean>(true);
  const units = getUnitsForLevel(selectedLevel);
  const lessons = LESSON_OUTLINES.filter((l) => l.level === selectedLevel).sort(
    (a, b) => a.order - b.order
  );
  const indexById = new Map<string, number>(lessons.map((l, i) => [l.id, i]));
  const stampedInVolume = lessons.filter(
    (l) => (progress.lessonStars[l.id]?.stars ?? 0) >= 1
  ).length;
  const totalCardsInVolume = lessons.reduce((acc, l) => acc + l.cardCount, 0);

  const activeUnitGroups = units
    .map((unit) => ({
      unit,
      unitLessons: lessons.filter((l) => l.unitId === unit.id),
    }))
    .filter((g) => g.unitLessons.length > 0);

  const plannedUnits = units.filter(
    (unit) => !lessons.some((l) => l.unitId === unit.id)
  );

  const levelUnlocked = isLevelUnlockedForViewer(selectedLevel, progress, { adminUnlockAll });
  const placement =
    selectedLevel === 'kana'
      ? undefined
      : PLACEMENT_TESTS.find((t) => t.level === selectedLevel);
  const placementRecord = progress.placementPassed[selectedLevel];

  function renderLessonRow(lesson: LessonOutline) {
    const unlocked = isLessonUnlocked(lesson, lessons, progress, { adminUnlockAll });
    const stars = progress.lessonStars[lesson.id]?.stars ?? 0;
    const globalIdx = indexById.get(lesson.id) ?? lesson.order - 1;
    const chapterChar = formatJapaneseNumeral(globalIdx + 1);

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

          <h3 className="title-item">{lesson.title}</h3>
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
              Khảo thí đóng ấn (可 · 良 · 極)
            </button>
          </div>

          {!unlocked && (
            <div className="text-muted text-xs">
              {levelUnlocked
                ? 'Đạt tối thiểu ấn 可 ở bài đứng trước để đọc tiếp bài này.'
                : 'Hoàn thành quyển trước hoặc làm bài thi nhảy cóc ở khung phía trên.'}
            </div>
          )}
        </div>

        <div className="toc-actions-col">
          <HankoSeal stars={stars} />
        </div>
      </article>
    );
  }

  return (
    <div className="book-spread">
      <aside className="book-spine" aria-hidden="true">
        <span>文道・巻次目録</span>
        <span className="book-spine-accent">{SPINE_LABELS[selectedLevel]}</span>
      </aside>

      <div className="stack-lg">
        <div className="volume-strip" role="tablist" aria-label="Chọn quyển trình độ">
          {LEVEL_METAS.map((lvl) => {
            const isUnlocked = isLevelUnlockedForViewer(lvl.id, progress, { adminUnlockAll });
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

        {isAdmin && onToggleAdminPreview && (
          <div className="ruled-callout row-between">
            <div className="stack-xs">
              <span className="kicker">管理印 · CHẾ ĐỘ KIỂM DUYỆT NỘI DUNG DÀNH RIÊNG CHO ADMIN</span>
              <span className="text-sm">
                {adminUnlockAll
                  ? 'Đang mở sẵn toàn bộ 6 quyển và 100 chương để bạn kiểm tra tự do (giữ nguyên điểm XP thật).'
                  : 'Đang đóng vai học viên thường: hiển thị đúng các ổ khóa tuần tự như người học nhìn thấy.'}
              </span>
            </div>
            <button
              type="button"
              className={`btn btn-sm ${adminUnlockAll ? 'btn-soft' : 'btn-primary'}`}
              onClick={onToggleAdminPreview}
            >
              {adminUnlockAll ? 'Xem khóa bài như học viên' : 'Mở lại toàn bộ 100 chương'}
            </button>
          </div>
        )}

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

        <section className="paper-sheet stack-md" aria-label="Chuẩn tham chiếu kỳ thi JLPT và dung lượng ấn bản">
          <div className="row-between hairline-bottom">
            <div>
              <span className="kicker">基準目標 · CHUẨN THAM CHIẾU KỲ THI JLPT QUỐC TẾ & TUYỂN TẬP HIỆN CÓ</span>
              <div className="text-sm font-semibold mt-xs">{benchmark.equivalentScope}</div>
            </div>
            <span className="mono-folio text-xs text-muted">
              Trong quyển này: {lessons.length} chương · {totalCardsInVolume} mục thẻ cốt lõi (Đã đóng ấn: {stampedInVolume}/{lessons.length})
            </span>
          </div>

          <div className="exam-score-grid">
            <div className="exam-score-cell">
              <span className="kicker">MỐC THAM CHIẾU CHỮ HÁN JLPT</span>
              <span className="mono-folio font-semibold">{benchmark.targetKanji}</span>
            </div>
            <div className="exam-score-cell">
              <span className="kicker">MỐC THAM CHIẾU TỪ VỰNG JLPT</span>
              <span className="mono-folio font-semibold">{benchmark.targetVocab}</span>
            </div>
            <div className="exam-score-cell">
              <span className="kicker">MỐC THAM CHIẾU NGỮ PHÁP JLPT</span>
              <span className="mono-folio font-semibold">{benchmark.targetGrammar}</span>
            </div>
          </div>

          <div className="text-muted text-xs">{benchmark.rolloutNote}</div>
        </section>

        <section className="paper-sheet stack-md" aria-label="Bản đồ phân bổ kiến thức và chiến lược học thuật của cấp độ">
          <div className="row-between hairline-bottom">
            <div className="stack-xs">
              <span className="kicker">学習設計図 · BẢN ĐỒ PHÂN BỔ CHỦ ĐỀ, NGỮ PHÁP & CHIẾN LƯỢC HỌC THUẬT</span>
              <div className="text-sm font-semibold">{guide.referenceStandard}</div>
            </div>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => setBlueprintOpen((v) => !v)}
            >
              {blueprintOpen ? 'Thu gọn bản đồ' : 'Xem chi tiết phân bổ kiến thức'}
            </button>
          </div>

          <div className="stack-xs">
            <span className="kicker">CHUẨN ĐẦU RA NĂNG LỰC (CAN-DO)</span>
            <p className="text-sm prose-wide">{guide.canDoOutcome}</p>
          </div>

          {blueprintOpen && (
            <div className="stack-lg hairline-top">
              <div className="ruled-callout stack-xs">
                <span className="kicker">漢字・振り仮名方針 · QUY TẮC PHÂN TẦNG CHỮ HÁN & FURIGANA (CHỐNG LỆCH CẤP)</span>
                <p className="text-sm prose-wide">{guide.kanjiAndFuriganaPolicy}</p>
              </div>

              <div className="split-2">
                <div className="stack-sm">
                  <span className="kicker">
                    語彙分野 · CÁC NHÓM CHỦ ĐỀ TỪ VỰNG PHÂN BỔ TRONG QUYỂN ({guide.vocabTopicClusters.length} NHÓM)
                  </span>
                  <ul className="bullet-list stack-sm text-sm">
                    {guide.vocabTopicClusters.map((topic) => (
                      <li key={topic}>{topic}</li>
                    ))}
                  </ul>
                </div>

                <div className="stack-sm">
                  <span className="kicker">
                    文法体系 · CÁC TRỤC NGỮ PHÁP CỐT LÕI CỦA QUYỂN ({guide.grammarPillars.length} TRỤC)
                  </span>
                  <ul className="bullet-list stack-sm text-sm">
                    {guide.grammarPillars.map((pillar) => (
                      <li key={pillar}>{pillar}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="stack-sm hairline-top">
                <span className="kicker">熟達者の学習法 · PHƯƠNG PHÁP HỌC TUẦN TỰ CỦA HỌC VIÊN ĐẠT ĐIỂM CAO</span>
                <ul className="bullet-list stack-sm text-sm">
                  {guide.topScorerStrategy.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </div>

              <div className="ruled-callout stack-xs">
                <span className="kicker">稽古への接続 · BƯỚC LUYỆN TẬP TIẾP THEO SAU KHI NẮM VỮNG LỘ TRÌNH</span>
                <p className="text-sm prose-wide">{guide.postRoadmapPractice}</p>
              </div>
            </div>
          )}
        </section>

        {selectedLevel === 'kana' && (
          <div className="ruled-callout row-between">
            <div className="stack-sm prose-narrow">
              <div className="title-item">
                五十音図 · Bảng tra cứu & phát âm toàn bộ Hiragana / Katakana
              </div>
              <div className="text-muted text-sm">
                Tra cứu đủ 46 âm cơ bản, 25 âm đục / bán đục, 24 âm ghép nhỏ, 19 âm Katakana ngoại lai và 12 cặp chữ Hiragana / Katakana dễ nhầm lẫn kèm khảo bài nghe đoán chữ.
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
                    ? `Đã vượt qua kỳ khảo thí nhảy cóc (${placementRecord.score}%)`
                    : selectedLevel === 'n5'
                      ? 'Quyển 一 mở sẵn chương đầu để học tuần tự · Hoặc thi nhảy cóc mở trọn 20 chương'
                      : 'Quyển này đã được mở khóa'
                  : 'Quyển này đang khóa · Dành cho người đã có nền tảng trình độ trước'}
              </div>
              <div className="text-muted text-sm">
                {selectedLevel === 'n5'
                  ? `${placement.title}: Nếu đã có nền sơ cấp N5, đạt từ ${placement.passThresholdPercent}% sẽ mở khóa ngay toàn bộ 20 chương của quyển này (kèm mở chương đầu Quyển 二 · N4) và nhận +${placement.bonusXp} XP.`
                  : `${placement.title}: Đạt từ ${placement.passThresholdPercent}% để mở ngay toàn bộ bài học trong quyển và nhận +${placement.bonusXp} XP.`}
              </div>
            </div>
            <button
              type="button"
              className={`btn ${levelUnlocked ? '' : 'btn-primary'}`}
              onClick={() => onStartPlacement(placement)}
            >
              {placementRecord ? 'Khảo thí nhảy cóc lại' : 'Làm bài thi nhảy cóc'}
            </button>
          </div>
        )}

        <div className="stack-xl" aria-label={`Danh mục chặng học ${levelMeta.code}`}>
          {activeUnitGroups.map(({ unit, unitLessons }) => {
            const unitStamped = unitLessons.filter(
              (l) => (progress.lessonStars[l.id]?.stars ?? 0) >= 1
            ).length;

            return (
              <section key={unit.id} className="unit-block stack-sm">
                <div className="unit-header">
                  <div className="row-between">
                    <span className="sino-tag">
                      CHẶNG {unit.unitNumber} · 第{formatJapaneseNumeral(unit.unitNumber)}章
                    </span>
                    <span className="mono-folio text-muted text-xs">
                      {unitStamped} / {unitLessons.length} chương hoàn thành
                    </span>
                  </div>
                  <h2 className="title-item">{unit.title}</h2>
                  <p className="text-muted prose-wide text-sm">{unit.scopeSummary}</p>
                </div>

                <div className="toc-list">
                  {unitLessons.map((lesson) => renderLessonRow(lesson))}
                </div>
              </section>
            );
          })}
        </div>

        {plannedUnits.length > 0 && (
          <section className="paper-sheet stack-md" aria-label="Đề cương các chặng cuốn chiếu tiếp theo">
            <div className="stack-sm hairline-bottom">
              <span className="kicker">次期編纂目録 · ĐỀ CƯƠNG CÁC CHẶNG TIẾP THEO (BIÊN SOẠN CUỐN CHIẾU)</span>
              <h2 className="title-item">
                Các chặng mở rộng thuộc lộ trình hoàn chỉnh {levelMeta.code}
              </h2>
              <p className="text-muted prose-wide text-xs">
                Sau khi hoàn chỉnh trọn bộ Quyển 零 (Kana) và Quyển 一 (JLPT N5), các chặng dưới đây sẽ lần lượt được biên soạn chi tiết theo đúng thứ tự cuốn chiếu.
              </p>
            </div>

            <div className="stack-md">
              {plannedUnits.map((unit) => (
                <div key={unit.id} className="ruled-callout stack-sm">
                  <div className="row-between">
                    <span className="kicker">
                      CHẶNG {unit.unitNumber} (DỰ KIẾN) · 第{formatJapaneseNumeral(unit.unitNumber)}章
                    </span>
                    <span className="rubric-tag">Đang biên soạn cuốn chiếu</span>
                  </div>
                  <div className="title-item">{unit.title}</div>
                  <p className="text-muted prose-wide text-sm">{unit.scopeSummary}</p>
                  {unit.plannedTopics && unit.plannedTopics.length > 0 && (
                    <ul className="bullet-list text-muted text-xs">
                      {unit.plannedTopics.map((topic) => (
                        <li key={topic}>{topic}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
