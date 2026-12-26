import { getTest, questionCount } from "./index";
import type { TestDef } from "./types";

/** Толук ЖРТ: төрт бөлүм расмий тартипте өтөт. */
export type ExamDef = {
  id: string;
  title: string;
  /** Тесттердин ID'лери расмий иретте */
  parts: { testId: string; name: string }[];
};

const part = (testId: string, name: string) => ({ testId, name });

export const exams: ExamDef[] = [
  {
    id: "1",
    title: "Толук ЖРТ — Вариант 1",
    parts: [
      part("math-1", "Математика"),
      part("kyrgyz-analogy", "Аналогиялар жана сүйлөмдү толуктоо"),
      part("reading-1", "Окуп түшүнүү"),
      part("kyrgyz-1", "Практикалык грамматика"),
    ],
  },
  {
    id: "2",
    title: "Толук ЖРТ — Вариант 2",
    parts: [
      part("math-2", "Математика"),
      part("kyrgyz-analogy-2", "Аналогиялар жана сүйлөмдү толуктоо"),
      part("reading-2", "Окуп түшүнүү"),
      part("kyrgyz-2", "Практикалык грамматика"),
    ],
  },
];

export function getExam(id: string): ExamDef | undefined {
  return exams.find((e) => e.id === id);
}

export function examTests(exam: ExamDef): TestDef[] {
  return exam.parts.map((p) => {
    const t = getTest(p.testId);
    if (!t) throw new Error(`Тест табылган жок: ${p.testId}`);
    return t;
  });
}

export function examTotals(exam: ExamDef): { questions: number; minutes: number } {
  const list = examTests(exam);
  return {
    questions: list.reduce((n, t) => n + questionCount(t), 0),
    minutes: list.reduce((n, t) => n + t.durationMin, 0),
  };
}

export const RUN_ID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
