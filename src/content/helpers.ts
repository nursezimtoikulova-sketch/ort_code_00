import type { Block, FigureName, MiniQuiz, RawQuestion } from "./types";

/* ---------- Сабак блоктору үчүн кыска жардамчылар ---------- */
export const p = (text: string): Block => ({ type: "p", text });
export const h = (text: string): Block => ({ type: "h", text });
export const ul = (...items: string[]): Block => ({ type: "list", items });
export const ol = (...items: string[]): Block => ({ type: "list", items, ordered: true });
export const formula = (title: string, ...lines: string[]): Block => ({
  type: "formula",
  title,
  lines,
});
export const ex = (problem: string, steps: string[], answer: string): Block => ({
  type: "example",
  problem,
  steps,
  answer,
});
export const tip = (text: string, title?: string): Block => ({ type: "tip", text, title });
export const fact = (text: string): Block => ({ type: "fact", text });
export const warn = (text: string): Block => ({ type: "warn", text });
export const table = (head: string[], ...rows: string[][]): Block => ({
  type: "table",
  head,
  rows,
});

export const goals = (items: string[], ...words: [string, string][]): Block => ({ type: "goals", items, words });
export const fig = (name: FigureName, caption: string): Block => ({ type: "figure", name, caption });
export const flow = (title: string, ...steps: [string, string][]): Block => ({ type: "flow", title, steps });
export const parts = (whole: string, ...list: [string, string][]): Block => ({ type: "parts", whole, parts: list });
export const tr = (problem: string, hint: string, steps: string[], answer: string): Block => ({
  type: "try",
  problem,
  hint,
  steps,
  answer,
});
export const summary = (...items: string[]): Block => ({ type: "summary", items });

export const mq = (q: string, options: string[], answer: number, why: string): MiniQuiz => ({
  q,
  options,
  answer,
  why,
});

/* ---------- Тест суроолору үчүн жардамчылар ---------- */
export const q = (
  text: string,
  options: string[],
  answer: number,
  explanation: string,
): RawQuestion => ({ text, options, answer, explanation });

/** ЖРТ математика, I бөлүм: А жана Б чоңдуктарын салыштыруу (4 жооп) */
export const CMP_OPTIONS = [
  "А чоңдугу Б чоңдугунан чоң",
  "Б чоңдугу А чоңдугунан чоң",
  "А жана Б чоңдуктары барабар",
  "Берилгендер боюнча салыштырууга мүмкүн эмес",
];

/** ans: 0 — А чоң, 1 — Б чоң, 2 — барабар, 3 — аныктоого мүмкүн эмес */
export const cmp = (
  a: string,
  b: string,
  ans: 0 | 1 | 2 | 3,
  explanation: string,
  cond?: string,
): RawQuestion => ({
  text: cond ?? "Төмөнкү А жана Б чоңдуктарын салыштыргыла.",
  options: CMP_OPTIONS,
  answer: ans,
  explanation,
  compare: { a, b },
});

export const LETTERS = ["А", "Б", "В", "Г", "Д"];
