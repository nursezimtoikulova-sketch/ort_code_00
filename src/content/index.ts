import type {
  Lesson,
  PublicTest,
  Question,
  RawTest,
  SubjectSlug,
  TestDef,
} from "./types";
import { mathLessons1 } from "./lessons-math-1";
import { mathLessons2 } from "./lessons-math-2";
import { readingLessons } from "./lessons-reading";
import { kyrgyzLessons1 } from "./lessons-kyrgyz-1";
import { kyrgyzLessons2 } from "./lessons-kyrgyz-2";
import { mathTest1 } from "./tests-math-1";
import { mathAlgebra, mathGeometry, mathTest2 } from "./tests-math-2";
import { readingTest1, readingTest2 } from "./tests-reading";
import { kyrgyzTest1 } from "./tests-kyrgyz-1";
import { kyrgyzAnalogy, kyrgyzSpelling } from "./tests-kyrgyz-2";
import { kyrgyzAnalogy2, kyrgyzTest2 } from "./tests-kyrgyz-3";

export type { Lesson, Question, TestDef, PublicTest, SubjectSlug } from "./types";

export type SubjectMeta = {
  slug: SubjectSlug;
  name: string;
  tagline: string;
  description: string;
  emoji: string;
  /** Tailwind класстары (толук жазылышы керек) */
  gradient: string;
  soft: string;
  text: string;
  border: string;
  solid: string;
  solidHover: string;
  dot: string;
  hex: string;
  skills: string[];
};

export const subjects: SubjectMeta[] = [
  {
    slug: "math",
    name: "Математика",
    tagline: "Сандардан геометрияга чейин",
    description:
      "60 суроо, 90 мүнөт: чоңдуктарды салыштыруу жана көп тандоолуу тапшырмалар. Арифметика, алгебра, геометрия жана тригонометрия — бардыгы жөнөкөй тилде жана мисалдар менен.",
    emoji: "∑",
    gradient: "from-indigo-600 via-blue-600 to-sky-500",
    soft: "bg-indigo-50",
    text: "text-indigo-700",
    border: "border-indigo-200",
    solid: "bg-indigo-600",
    solidHover: "hover:bg-indigo-700",
    dot: "bg-indigo-500",
    hex: "#4f46e5",
    skills: ["Арифметика", "Алгебра", "Геометрия", "Тригонометрия"],
  },
  {
    slug: "reading",
    name: "Окуп түшүнүү",
    tagline: "Текстти түшүнүү — ийгиликтин ачкычы",
    description:
      "30 суроо, 60 мүнөт: башкы ойду табуу, жыйынтык чыгаруу, автордун позициясы жана сөздүн контексттеги мааниси. Ар кандай стилдеги тексттер менен машыгуу.",
    emoji: "📖",
    gradient: "from-emerald-600 via-teal-600 to-cyan-500",
    soft: "bg-emerald-50",
    text: "text-emerald-700",
    border: "border-emerald-200",
    solid: "bg-emerald-600",
    solidHover: "hover:bg-emerald-700",
    dot: "bg-emerald-500",
    hex: "#059669",
    skills: ["Башкы ой", "Жыйынтык чыгаруу", "Контекст", "Стилдер"],
  },
  {
    slug: "kyrgyz",
    name: "Кыргыз тили",
    tagline: "Практикалык грамматика жана аналогиялар",
    description:
      "Практикалык грамматика (30 суроо, 35 мүнөт) жана аналогиялар менен сүйлөмдү толуктоо (30 суроо, 30 мүнөт): фонетика, морфология, синтаксис, орфография, пунктуация, лексика.",
    emoji: "✍️",
    gradient: "from-rose-600 via-red-600 to-orange-500",
    soft: "bg-rose-50",
    text: "text-rose-700",
    border: "border-rose-200",
    solid: "bg-rose-600",
    solidHover: "hover:bg-rose-700",
    dot: "bg-rose-500",
    hex: "#e11d48",
    skills: ["Грамматика", "Орфография", "Пунктуация", "Аналогиялар"],
  },
];

export const lessons: Lesson[] = [
  ...mathLessons1,
  ...mathLessons2,
  ...readingLessons,
  ...kyrgyzLessons1,
  ...kyrgyzLessons2,
];

/** Туруктуу (детерминделген) аралаштыруу: суроо ID сине жараша бирдей натыйжа берет */
function seeded(id: string): () => number {
  let h = 1779033703 ^ id.length;
  for (let i = 0; i < id.length; i++) {
    h = Math.imul(h ^ id.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Туура жоопту көрсөтүлгөн орунга коёт, калган жооптордун иретин аралаштырат */
function placeCorrect(
  qq: Omit<Question, "id">,
  id: string,
  target: number,
): Omit<Question, "id"> {
  const rnd = seeded(id);
  const correct = qq.options[qq.answer];
  const others = qq.options.filter((_, i) => i !== qq.answer);
  for (let i = others.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [others[i], others[j]] = [others[j], others[i]];
  }
  const pos = target % qq.options.length;
  const options = [...others.slice(0, pos), correct, ...others.slice(pos)];
  return { ...qq, options, answer: pos };
}

function finalize(raw: RawTest): TestDef {
  let n = 0;
  // Математикада жооптордун иретин өзгөртпөйбүз (сандар иреттелген, салыштыруу варианттары туруктуу)
  const shuffle = raw.subject !== "math";
  const count = raw.sections.reduce((sum, s) => sum + s.questions.length, 0);
  const targets = Array.from({ length: count }, (_, i) => i % 4);
  const rnd = seeded(raw.id);
  for (let i = targets.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [targets[i], targets[j]] = [targets[j], targets[i]];
  }
  return {
    ...raw,
    sections: raw.sections.map((s) => ({
      ...s,
      questions: s.questions.map((qq): Question => {
        const id = `${raw.id}-q${n + 1}`;
        const base = shuffle ? placeCorrect(qq, id, targets[n]) : qq;
        n += 1;
        return { ...base, id };
      }),
    })),
  };
}

export const tests: TestDef[] = [
  mathTest1,
  mathTest2,
  mathAlgebra,
  mathGeometry,
  readingTest1,
  readingTest2,
  kyrgyzTest1,
  kyrgyzTest2,
  kyrgyzAnalogy,
  kyrgyzAnalogy2,
  kyrgyzSpelling,
].map(finalize);

export function getSubject(slug: string): SubjectMeta | undefined {
  return subjects.find((s) => s.slug === slug);
}

export function subjectOf(slug: SubjectSlug): SubjectMeta {
  return subjects.find((s) => s.slug === slug)!;
}

export function lessonsOf(subject: SubjectSlug): Lesson[] {
  return lessons.filter((l) => l.subject === subject);
}

export function getLesson(subject: string, slug: string): Lesson | undefined {
  return lessons.find((l) => l.subject === subject && l.slug === slug);
}

export function lessonKey(l: Pick<Lesson, "subject" | "slug">): string {
  return `${l.subject}/${l.slug}`;
}

export function testsOf(subject: SubjectSlug): TestDef[] {
  return tests.filter((t) => t.subject === subject);
}

export function getTest(id: string): TestDef | undefined {
  return tests.find((t) => t.id === id);
}

export function questionsOf(test: TestDef): Question[] {
  return test.sections.flatMap((s) => s.questions);
}

export function questionCount(test: TestDef): number {
  return questionsOf(test).length;
}

export function toPublicTest(test: TestDef): PublicTest {
  return {
    ...test,
    sections: test.sections.map((s) => ({
      ...s,
      questions: s.questions.map((qq) => ({
        id: qq.id,
        text: qq.text,
        options: qq.options,
        compare: qq.compare,
      })),
    })),
  };
}

export const totalQuestions = tests.reduce((sum, t) => sum + questionCount(t), 0);

export type PracticeItem = {
  question: Question;
  passage?: { title: string; text: string };
  sectionTitle: string;
  testTitle: string;
};

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Тез машыгуу: туш келди суроолор. Окуп түшүнүү үчүн — бир текст жана анын суроолору. */
export function buildPractice(subject: SubjectSlug, count = 10): PracticeItem[] {
  const subjectTests = testsOf(subject);
  if (subject === "reading") {
    const sections = subjectTests.flatMap((t) =>
      t.sections.map((s) => ({ t, s })),
    );
    const pick = sections[Math.floor(Math.random() * sections.length)];
    return pick.s.questions.map((question) => ({
      question,
      passage: pick.s.passage
        ? { title: pick.s.passage.title, text: pick.s.passage.text }
        : undefined,
      sectionTitle: pick.s.title,
      testTitle: pick.t.title,
    }));
  }
  const pool: PracticeItem[] = subjectTests.flatMap((t) =>
    t.sections.flatMap((s) =>
      s.questions.map((question) => ({
        question,
        sectionTitle: s.title,
        testTitle: t.title,
      })),
    ),
  );
  return shuffle(pool).slice(0, count);
}
