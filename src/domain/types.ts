export type LevelId = 'kana' | 'n5' | 'n4' | 'n3' | 'n2' | 'n1';

export const LEVEL_ORDER: readonly LevelId[] = ['kana', 'n5', 'n4', 'n3', 'n2', 'n1'] as const;

export interface LevelMeta {
  id: LevelId;
  code: string;
  title: string;
  subtitle: string;
  defaultFurigana: boolean;
  unlockedByDefault: boolean;
}

export type LessonKind = 'kana' | 'vocab' | 'kanji' | 'grammar' | 'reading' | 'listening';

export interface KanjiBreakdownItem {
  kanji: string;
  sinoViet: string;
  strokes: number;
  components: string;
}

export interface StudyCard {
  id: string;
  headword: string;
  reading: string;
  romaji: string;
  meaningVi: string;
  pos: string;
  sinoViet?: string;
  pitchAccent?: number;
  kanjiBreakdown?: KanjiBreakdownItem[];
  note?: string;
  exampleRubyHtml: string;
  examplePlain: string;
  exampleVi: string;
}

export interface GrammarExample {
  rubyHtml: string;
  plainJp: string;
  vi: string;
  analysis: string;
}

export interface GrammarNuanceComparison {
  pairTitle: string;
  ruleVi: string;
  contrastJp: string;
  contrastVi: string;
}

export interface GrammarPatternEntry {
  id: string;
  patternJp: string;
  meaningVi: string;
  connection: string;
  exampleRubyHtml: string;
  examplePlain: string;
  exampleVi: string;
  nuanceNoteVi?: string;
}

export interface GrammarTheory {
  coreMeaning: string;
  structure: string[];
  examples: GrammarExample[];
  commonMistakes: string[];
  nuanceComparisons?: GrammarNuanceComparison[];
  patternCatalog?: GrammarPatternEntry[];
}

export interface ReadingPassage {
  title: string;
  contextNote: string;
  paragraphsRubyHtml: string[];
  keyTerms: Array<{
    term: string;
    reading: string;
    sinoViet?: string;
    pitchAccent?: number;
    meaningVi: string;
  }>;
}

export interface DialogueLine {
  speaker: string;
  role: 'A' | 'B';
  rubyHtml: string;
  plainJp: string;
  vi: string;
}

export interface ListeningPassage {
  title: string;
  situationVi: string;
  questionPromptVi: string;
  lines: DialogueLine[];
  keyTerms: Array<{
    term: string;
    reading: string;
    sinoViet?: string;
    pitchAccent?: number;
    meaningVi: string;
  }>;
}

export interface QuizQuestion {
  id: string;
  tier: 1 | 2 | 3;
  prompt: string;
  promptRubyHtml?: string;
  options: string[];
  correctIndex: number;
  clozeAnswer?: string;
  clozeHint?: string;
  explanation: string;
}

export interface LessonOutline {
  id: string;
  level: LevelId;
  order: number;
  unitId?: string;
  kind: LessonKind;
  title: string;
  summary: string;
  xpReward: number;
  cardCount: number;
  isUnitVocabSet?: boolean;
  unitSetOrder?: number;
}

export interface Lesson {
  id: string;
  level: LevelId;
  order: number;
  unitId?: string;
  kind: LessonKind;
  title: string;
  summary: string;
  xpReward: number;
  cards?: StudyCard[];
  grammar?: GrammarTheory;
  reading?: ReadingPassage;
  listening?: ListeningPassage;
  quiz: QuizQuestion[];
}

export interface LevelBenchmark {
  level: LevelId;
  targetKanji: string;
  targetVocab: string;
  targetGrammar: string;
  equivalentScope: string;
  rolloutNote: string;
}

export interface LevelCurriculumGuide {
  level: LevelId;
  referenceStandard: string;
  canDoOutcome: string;
  kanjiAndFuriganaPolicy: string;
  vocabTopicClusters: string[];
  grammarPillars: string[];
  topScorerStrategy: string[];
  postRoadmapPractice: string;
}

export interface SyllabusUnit {
  id: string;
  level: LevelId;
  unitNumber: number;
  title: string;
  scopeSummary: string;
  plannedTopics?: string[];
}

export interface UnitVocabSet {
  id: string;
  level: LevelId;
  unitId: string;
  setNumber: number;
  levelBadge: string;
  titleJp: string;
  titleVi: string;
  summaryVi: string;
  cards: StudyCard[];
}

export interface LevelActualStats {
  level: LevelId;
  kanjiCount: number;
  vocabCount: number;
  grammarPatternCount: number;
  vocabSetCount: number;
  meetsFullBenchmark: boolean;
}

export type MockExamLevelId = Exclude<LevelId, 'kana'>;

export type MockExamSectionId = 'vocab' | 'grammar_reading' | 'listening';

export type MockExamPaperSetId = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'I' | 'J';

export type MockExamFixedMode =
  | 'set_a'
  | 'set_b'
  | 'set_c'
  | 'set_d'
  | 'set_e'
  | 'set_f'
  | 'set_g'
  | 'set_h'
  | 'set_i'
  | 'set_j';

export type MockExamMode = MockExamFixedMode | 'random_18' | 'full_36';

export interface MockExamAudioTurn {
  role: 'A' | 'B';
  speaker?: string;
  text: string;
}

export interface MockExamQuestion {
  id: string;
  section: MockExamSectionId;
  paperSet?: MockExamPaperSetId;
  subType?: string;
  prompt: string;
  contextPassageJp?: string;
  audioScriptJp?: string;
  audioRole?: 'A' | 'B';
  audioTurns?: MockExamAudioTurn[];
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface MockExamPaper {
  level: MockExamLevelId;
  title: string;
  durationMinutes: number;
  passTotalScore: number;
  sectionCutoffScore: number;
  bonusXp: number;
  questions: MockExamQuestion[];
}

export type ClientMockExamQuestion = Omit<MockExamQuestion, 'correctIndex' | 'explanation'>;

export interface ClientMockExamPaper {
  level: MockExamLevelId;
  title: string;
  durationMinutes: number;
  passTotalScore: number;
  sectionCutoffScore: number;
  bonusXp: number;
  questions: ClientMockExamQuestion[];
}

export interface MockExamBankMeta {
  level: MockExamLevelId;
  title: string;
  totalQuestions: number;
  durationMinutes: number;
  passTotalScore: number;
  sectionCutoffScore: number;
  bonusXp: number;
}

export interface ExamReviewKeyEntry {
  correctIndex: number;
  explanation: string;
}

export type DojoKataTierId = '10_bouts' | '20_bouts' | '30_bouts';

export interface DojoKataRecord {
  bestCorrect: number;
  totalBouts: 10 | 20 | 30;
  bestAccuracyPercent: number;
  bestDurationSec: number;
  bestSeal: 0 | 1 | 2 | 3;
  completedAt: string;
}

export interface MockExamRecord {
  totalScore: number;
  vocabScore: number;
  grammarReadingScore: number;
  listeningScore: number;
  passed: boolean;
  completedAt: string;
}

export interface PlacementTest {
  level: Exclude<LevelId, 'kana'>;
  title: string;
  passThresholdPercent: number;
  bonusXp: number;
  questions: QuizQuestion[];
}

export interface CurriculumBundle {
  levels: LevelMeta[];
  lessons: Lesson[];
  placementTests: PlacementTest[];
}

export interface SrsCardState {
  cardId: string;
  box: number;
  intervalDays: number;
  easeFactor?: number;
  dueAt: string;
  lapses: number;
  lastReviewedAt: string;
}

export interface CustomSrsCard {
  id: string;
  headword: string;
  reading: string;
  meaningVi: string;
  examplePlain: string;
  createdAt: string;
}

export interface LessonStarRecord {
  stars: 0 | 1 | 2 | 3;
  bestScore: number;
  updatedAt: string;
}

export interface PlacementPassRecord {
  score: number;
  passedAt: string;
}

export interface NoteRecord {
  text: string;
  updatedAt: string;
}

export interface UserProgressState {
  lessonStars: Record<string, LessonStarRecord>;
  unlockedLevels: Record<LevelId, boolean>;
  unlockedUpToUnit?: Partial<Record<LevelId, number>>;
  placementPassed: Record<string, PlacementPassRecord>;
  mockExams?: Record<string, MockExamRecord>;
  mockExamPapers?: Record<string, MockExamRecord>;
  dojoKatas?: Record<string, DojoKataRecord>;
  srsDeck: Record<string, SrsCardState>;
  customCards: CustomSrsCard[];
  deletedCardIds?: Record<string, string>;
  notes: Record<string, NoteRecord>;
  studyDays: string[];
  lastLessonId: string | null;
  updatedAt: string;
}

export interface TreeStageInfo {
  stageNumber: 1 | 2 | 3 | 4 | 5 | 6;
  name: string;
  description: string;
  currentXp: number;
  stageFloorXp: number;
  nextStageXp: number | null;
  progressPercent: number;
}
