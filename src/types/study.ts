export type ChapterId = 'ch8' | 'ch9' | 'ch10' | 'ch13';

export type ViewId =
  | 'home'
  | 'reader'
  | 'qa'
  | 'visuals'
  | 'tables'
  | 'practice'
  | 'bookmarks'
  | 'settings';

export type FontSizeOption = 'sm' | 'md' | 'lg';

export interface TableBlock {
  type: 'table';
  id?: string;
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface BulletItem {
  lead?: string;
  text: string;
  subItems?: { lead?: string; text: string }[];
}

export interface ListBlock {
  type: 'list';
  ordered?: boolean;
  heading?: string;
  items: BulletItem[];
}

export interface ParagraphBlock {
  type: 'paragraph';
  lead?: string;
  text: string;
  italic?: boolean;
}

export interface NoteBlock {
  type: 'note';
  text: string;
}

export interface Matrix2x2Block {
  type: 'matrix';
  id?: string;
  caption?: string;
  cornerLabel: string;
  colHeaders: [string, string];
  rowHeaders: [string, string];
  cells: {
    title: string;
    body: string;
    examples?: string;
  }[];
}

export type ContentBlock =
  | ParagraphBlock
  | ListBlock
  | TableBlock
  | NoteBlock
  | Matrix2x2Block;

export interface ExamQuestion {
  id: string;
  chapterId: ChapterId;
  prompt: string;
  shortTag: string;
  blocks: ContentBlock[];
  summaryAnswer: string;
}

export interface FlashcardItem {
  id: string;
  chapterId: ChapterId;
  questionId?: string;
  front: string;
  back: string;
  hint?: string;
}

export interface QuizQuestion {
  id: string;
  chapterId: ChapterId;
  questionId?: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ExamTableEntry {
  id: string;
  chapterId: ChapterId;
  questionId: string;
  title: string;
  subtitle?: string;
  headers: string[];
  rows: string[][];
  footnote?: string;
}

export interface ChapterPalette {
  card: string;
  soft: string;
  dark: string;
  ink: string;
  inkDark: string;
  border: string;
  accent: string;
}

export interface QuestionIndexItem {
  id: string;
  label: string;
}

export interface ChapterSummarySection {
  title: string;
  questionsCovered: QuestionIndexItem[];
  takeaways: {
    lead?: string;
    text: string;
  }[];
}

export interface ChapterData {
  id: ChapterId;
  number: number;
  tabLabel: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  pdfPages: string;
  questionRange: string;
  expectedQuestionCount: number;
  isStub?: boolean;
  iconName: 'ship' | 'globe' | 'tag' | 'megaphone';
  palette: ChapterPalette;
  keyHighlights: string[];
  questions: ExamQuestion[];
  summarySection: ChapterSummarySection;
  tables: ExamTableEntry[];
  flashcards: FlashcardItem[];
  quiz: QuizQuestion[];
}

export interface UserSettings {
  fontSize: FontSizeOption;
  cursorEnabled: boolean;
  showQuestionIds: boolean;
  compactTables: boolean;
}
