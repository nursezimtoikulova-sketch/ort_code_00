import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, PlayCircle } from "lucide-react";
import { examTests, examTotals, getExam } from "@/content/exam";
import { questionCount, subjectOf } from "@/content";

type Params = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  return { title: getExam((await params).id)?.title ?? "Толук ЖРТ" };
}

export default async function ExamIntroPage({ params }: Params) {
  const exam = getExam((await params).id);
  if (!exam) notFound();
  const list = examTests(exam);
  const total = examTotals(exam);

  const rules = [
    "Ар бир бөлүмдүн өз таймери бар. Убакыт бүткөндө бөлүм автоматтык түрдө тапшырылат.",
    "Бөлүмдү аяктагандан кийин ага кайтууга болбойт.",
    "Бөлүмдөрдүн ортосунда таймер токтойт: эс алып, даяр болгондо улантасың.",
    "Бетти жаап койсоң, ушул эле браузерден токтогон бөлүмүңдөн улантасың. Башталган бөлүмдүн таймери токтобойт.",
    "Туура эмес жооп үчүн балл алынбайт, ошондуктан бир да суроону бош калтырба.",
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-ink-900 text-white">
        <div className="ornament absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-16">
          <Link href="/exam" className="text-sm font-medium text-white/70 hover:text-white">
            ← Толук ЖРТ
          </Link>
          <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-5xl">{exam.title}</h1>
          <p className="mt-4 text-lg text-white/75">
            {total.questions} суроо, {total.minutes} мүнөт. Болжол менен 4 саат бош убакыт керек.
          </p>
          <Link
            href={`/exam/${exam.id}/take`}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-flag-500 px-8 py-4 text-base font-bold text-white transition hover:bg-flag-600"
          >
            <PlayCircle size={22} /> Баштоо же улантуу
          </Link>
        </div>
      </section>

      <div className="mx-auto grid max-w-5xl gap-6 px-4 py-12 sm:px-6 lg:grid-cols-2">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-7 card-shadow">
          <h2 className="font-display text-xl font-semibold text-ink-900">Бөлүмдөрдүн тартиби</h2>
          <ol className="mt-5 divide-y divide-slate-100">
            {exam.parts.map((p, i) => (
              <li key={p.testId} className="flex items-center gap-4 py-4">
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl text-sm font-bold text-white ${subjectOf(list[i].subject).solid}`}
                >
                  {i + 1}
                </span>
                <span>
                  <span className="block font-semibold text-ink-900">{p.name}</span>
                  <span className="text-sm text-slate-500">
                    {questionCount(list[i])} суроо, {list[i].durationMin} мүнөт
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-[2rem] border border-slate-200 bg-white p-7 card-shadow">
          <h2 className="font-display text-xl font-semibold text-ink-900">Эрежелер</h2>
          <ul className="mt-5 space-y-4">
            {rules.map((r) => (
              <li key={r} className="flex gap-3 leading-7 text-slate-700">
                <CheckCircle2 className="mt-1 shrink-0 text-emerald-500" size={18} /> {r}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
