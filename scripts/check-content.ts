/** Тесттердин жана сабактардын бүтүндүгүн текшерет: npm run check:content */
import { lessons, questionCount, tests } from "../src/content/index";
import { exams, examTests } from "../src/content/exam";

const errors: string[] = [];
const seen = new Map<string, string>();

for (const t of tests) {
  let n = 0;
  for (const s of t.sections) {
    const range = s.title.match(/\((\d+)–(\d+)\)/) ?? s.instruction?.match(/(\d+)–(\d+)-суроо/);
    const from = n + 1;
    n += s.questions.length;
    if (range && (Number(range[1]) !== from || Number(range[2]) !== n))
      errors.push(`${t.id}: «${s.title}» ${range[0]} деп жазылган, чындыгында ${from}–${n}`);
    for (const q of s.questions) {
      if (!Number.isInteger(q.answer) || !q.options[q.answer]) errors.push(`${q.id}: жооптун индекси туура эмес`);
      if (new Set(q.options).size !== q.options.length) errors.push(`${q.id}: кайталанган варианттар`);
      if (!q.explanation.trim()) errors.push(`${q.id}: түшүндүрмө жок`);
      const k = [q.text, q.compare?.a, q.compare?.b, [...q.options].sort().join("|")].join("¦");
      if (seen.has(k)) errors.push(`${q.id}: ${seen.get(k)} менен бирдей суроо`);
      seen.set(k, q.id);
    }
  }
}

for (const l of lessons) {
  l.quiz.forEach((q, i) => {
    if (!q.options[q.answer]) errors.push(`${l.slug} мини-тест ${i + 1}: жооптун индекси туура эмес`);
    if (new Set(q.options).size !== q.options.length) errors.push(`${l.slug} мини-тест ${i + 1}: кайталанган варианттар`);
  });
  // Ар бир сабактын түзүлүшү бирдей: максат → түшүндүрмө → көнүгүү → кыскасы → мини-тест
  const count = (t: string) => l.blocks.filter((b) => b.type === t).length;
  if (l.blocks[0].type !== "goals") errors.push(`${l.slug}: сабак «goals» менен башталышы керек`);
  if (l.blocks.at(-1)?.type !== "summary") errors.push(`${l.slug}: сабак «summary» менен бүтүшү керек`);
  if (count("try") < 2) errors.push(`${l.slug}: өз алдынча көнүгүү 2ден аз`);
  if (count("figure") + count("flow") + count("parts") < 1) errors.push(`${l.slug}: чийме же схема жок`);
  if (l.quiz.length < 6) errors.push(`${l.slug}: мини-тестте ${l.quiz.length} суроо, кеминде 6 керек`);
  if (new Set(l.quiz.map((q) => q.q)).size !== l.quiz.length) errors.push(`${l.slug}: мини-тестте кайталанган суроо`);
}

const OFFICIAL = [[60, 90], [30, 30], [30, 60], [30, 35]];
for (const e of exams)
  examTests(e).forEach((t, i) => {
    if (questionCount(t) !== OFFICIAL[i][0] || t.durationMin !== OFFICIAL[i][1])
      errors.push(`Вариант ${e.id}, ${t.id}: ${questionCount(t)} суроо / ${t.durationMin} мүн, керек ${OFFICIAL[i].join(" / ")}`);
  });

console.log(tests.map((t) => `${t.id}: ${questionCount(t)}`).join("\n"));
console.log(`Сабак: ${lessons.length}, тест: ${tests.length}, суроо: ${tests.reduce((n, t) => n + questionCount(t), 0)}`);
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("Баары жайында.");
