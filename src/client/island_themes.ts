import type { LevelId, UserProgressState } from '../domain/types';

export interface IslandThemeMeta {
  level: LevelId;
  islandNumber: number;
  islandBadge: string;
  islandTitle: string;
  tagline: string;
  statSummary: string;
  bannerSrc: string;
  toneClass: 'tone-indigo' | 'tone-coral' | 'tone-emerald' | 'tone-amber';
}

export const ISLAND_THEMES: Readonly<Record<LevelId, IslandThemeMeta>> = {
  kana: {
    level: 'kana',
    islandNumber: 0,
    islandBadge: 'ĐẢO 0 · NHẬP MÔN',
    islandTitle: 'Làng Suối Hoa Kana',
    tagline: 'Làm chủ 92 âm Hiragana, Katakana, biến âm và nhịp phách giao tiếp đầu tiên.',
    statSummary: '92 âm · 8 chương · Bảng 50 âm',
    bannerSrc: '/images/island_kana.webp',
    toneClass: 'tone-indigo',
  },
  n5: {
    level: 'n5',
    islandNumber: 1,
    islandBadge: 'ĐẢO 1 · JLPT N5',
    islandTitle: 'Phố Ga Hoa Anh Đào',
    tagline: 'Đọc biển hiệu nhà ga, ghép câu đời sống và nắm trọn 130 chữ Hán nền tảng.',
    statSummary: '896 từ · 130 Hán · 84 ngữ pháp',
    bannerSrc: '/images/island_n5.webp',
    toneClass: 'tone-coral',
  },
  n4: {
    level: 'n4',
    islandNumber: 2,
    islandBadge: 'ĐẢO 2 · JLPT N4',
    islandTitle: 'Quảng Trường Hoàng Hôn',
    tagline: 'Bước vào giao tiếp công sở, tự động từ / tha động từ và hệ thống Kính ngữ.',
    statSummary: '1.602 từ · 350 Hán · 219 ngữ pháp',
    bannerSrc: '/images/island_n4.webp',
    toneClass: 'tone-emerald',
  },
  n3: {
    level: 'n3',
    islandNumber: 3,
    islandBadge: 'ĐẢO 3 · JLPT N3',
    islandTitle: 'Cầu Lá Đỏ Cố Đô',
    tagline: 'Vượt cầu nối trung cấp với từ ghép Hán tự hai chữ, đọc thông báo và tản văn.',
    statSummary: '3.936 từ · 728 Hán · 401 ngữ pháp',
    bannerSrc: '/images/island_n3.webp',
    toneClass: 'tone-amber',
  },
  n2: {
    level: 'n2',
    islandNumber: 4,
    islandBadge: 'ĐẢO 4 · JLPT N2',
    islandTitle: 'Thư Viện Đêm Thu',
    tagline: 'Phân tích xã luận báo chí, thư thương mại B2B và đọc đối chiếu văn bản kép.',
    statSummary: '6.189 từ · 1.143 Hán · 599 ngữ pháp',
    bannerSrc: '/images/island_n2.webp',
    toneClass: 'tone-indigo',
  },
  n1: {
    level: 'n1',
    islandNumber: 5,
    islandBadge: 'ĐẢO 5 · JLPT N1',
    islandTitle: 'Đỉnh Mây Văn Chương',
    tagline: 'Chinh phục trọn bộ 2.137 Joyo Kanji, cổ văn hiện đại và bình luận triết học.',
    statSummary: '10.009 từ · 2.137 Hán · 827 ngữ pháp',
    bannerSrc: '/images/island_n1.webp',
    toneClass: 'tone-coral',
  },
};

export interface DailyQuestItem {
  id: 'checkin' | 'srs_or_lesson' | 'dojo_or_exam';
  title: string;
  subtitle: string;
  xpBonusLabel: string;
  completed: boolean;
  actionLabel: string;
}

export function computeDailyQuests(
  progress: UserProgressState,
  todayYmd: string,
  dueCardsCount: number
): DailyQuestItem[] {
  const studiedToday = progress.studyDays.includes(todayYmd);

  const reviewedSrsToday = Object.values(progress.srsDeck).some(
    (card) => Boolean(card.lastReviewedAt && card.lastReviewedAt.startsWith(todayYmd))
  );
  const stampedLessonToday = Object.values(progress.lessonStars).some(
    (rec) => Boolean(rec && rec.stars >= 1 && rec.updatedAt.startsWith(todayYmd))
  );
  const deckSize = Object.keys(progress.srsDeck).length;
  const quest2Done =
    reviewedSrsToday || stampedLessonToday || (deckSize > 0 && dueCardsCount === 0 && studiedToday);

  const practicedDojoToday = Object.values(progress.dojoKatas ?? {}).some(
    (rec) => Boolean(rec && rec.completedAt && rec.completedAt.startsWith(todayYmd))
  );
  const tookExamToday = Object.values(progress.mockExams ?? {}).some(
    (rec) => Boolean(rec && rec.completedAt && rec.completedAt.startsWith(todayYmd))
  );
  const quest3Done = practicedDojoToday || tookExamToday;

  return [
    {
      id: 'checkin',
      title: 'Điểm danh & mở vùng đảo đang học',
      subtitle: studiedToday
        ? 'Đạo sĩ Michi đã ghi nhận buổi học hôm nay của bạn.'
        : 'Chạm vào nhánh mai hoặc mở 1 bài học để giữ lửa chuỗi ngày.',
      xpBonusLabel: '+15 XP',
      completed: studiedToday,
      actionLabel: 'Điểm danh',
    },
    {
      id: 'srs_or_lesson',
      title: 'Ôn 1 hiệp thẻ SRS hoặc đóng ấn bài mới',
      subtitle: quest2Done
        ? 'Đã hoàn thành rèn trí nhớ trong ngày.'
        : dueCardsCount > 0
          ? `Bạn có ${dueCardsCount} thẻ đang chờ ôn phản xạ (~3 phút).`
          : 'Mở bài tiếp theo trên đảo hoặc rèn chuyên biệt theo Chặng.',
      xpBonusLabel: '+25 XP',
      completed: quest2Done,
      actionLabel: dueCardsCount > 0 ? 'Vào ôn' : 'Học bài',
    },
    {
      id: 'dojo_or_exam',
      title: 'Thử sức Võ đường chia thể hoặc Đề JLPT',
      subtitle: quest3Done
        ? 'Đã rèn phản xạ thực chiến hôm nay.'
        : 'Đấu 1 hiệp chia 17 thể động từ hoặc giải đề chuẩn JEES.',
      xpBonusLabel: '+30 XP',
      completed: quest3Done,
      actionLabel: 'Rèn ngay',
    },
  ];
}

export function getTimeGreetingVi(): string {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return 'Chào buổi sáng';
  if (hour >= 12 && hour < 18) return 'Chào buổi chiều';
  return 'Chào buổi tối';
}
