export type SubjectSlug = "math" | "reading" | "kyrgyz";

export type Grade = 9 | 10 | 11;

/** Чиймелер: src/components/LessonFigure.tsx */
export type FigureName =
  | "x-x2"
  | "gauss"
  | "bus"
  | "percent-grid"
  | "percent-chain"
  | "square-sum"
  | "disc"
  | "intervals"
  | "modulus"
  | "ap-gp"
  | "meeting"
  | "mixture"
  | "pythagoras"
  | "triangle-height"
  | "similar"
  | "quads"
  | "circle-angles"
  | "line"
  | "parabola"
  | "sohcah"
  | "unit-circle";

export type Block =
  /** Сабактын башы: эмнени үйрөнөсүң + жаңы сөздөрдүн жөнөкөй түшүндүрмөсү */
  | { type: "goals"; items: string[]; words: [string, string][] }
  | { type: "figure"; name: FigureName; caption: string }
  /** Кадамдар же чынжыр: ар бир кутуча — [аталышы, түшүндүрмөсү] */
  | { type: "flow"; title: string; steps: [string, string][] }
  /** Сөздү же сүйлөмдү бөлүктөргө ажыратуу: [бөлүк, анын аты] */
  | { type: "parts"; whole: string; parts: [string, string][] }
  /** Өз алдынча көнүгүү: чыгарылышы жашырылган */
  | { type: "try"; problem: string; hint: string; steps: string[]; answer: string }
  | { type: "summary"; items: string[] }
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "formula"; title?: string; lines: string[] }
  | { type: "example"; problem: string; steps: string[]; answer: string }
  | { type: "tip"; text: string; title?: string }
  | { type: "fact"; text: string }
  | { type: "warn"; text: string }
  | { type: "table"; head: string[]; rows: string[][] };

export type MiniQuiz = {
  q: string;
  options: string[];
  answer: number;
  why: string;
};

export type Lesson = {
  slug: string;
  subject: SubjectSlug;
  category: string;
  title: string;
  subtitle: string;
  emoji: string;
  minutes: number;
  grades: Grade[];
  hook: string;
  blocks: Block[];
  quiz: MiniQuiz[];
};

export type Question = {
  id: string;
  text: string;
  options: string[];
  answer: number;
  explanation: string;
  /** ЖРТдагы I бөлүм: А жана Б чоңдуктарын салыштыруу */
  compare?: { a: string; b: string };
};

export type RawQuestion = Omit<Question, "id">;

export type Passage = {
  title: string;
  text: string;
  author?: string;
};

export type Section = {
  title: string;
  instruction?: string;
  passage?: Passage;
  questions: Question[];
};

export type RawSection = Omit<Section, "questions"> & { questions: RawQuestion[] };

export type TestKind = "full" | "topic";

export type Difficulty = "Жеңил" | "Орто" | "Татаал";

export type TestMeta = {
  id: string;
  subject: SubjectSlug;
  title: string;
  description: string;
  kind: TestKind;
  difficulty: Difficulty;
  durationMin: number;
  grades: Grade[];
};

export type RawTest = TestMeta & { sections: RawSection[] };

export type TestDef = TestMeta & { sections: Section[] };

/** Клиентке жөнөтүлүүчү коопсуз форма (туура жооптор жок) */
export type PublicQuestion = Omit<Question, "answer" | "explanation">;
export type PublicSection = Omit<Section, "questions"> & { questions: PublicQuestion[] };
export type PublicTest = TestMeta & { sections: PublicSection[] };
