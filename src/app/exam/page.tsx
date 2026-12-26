import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, ListChecks } from "lucide-react";
import { examTests, examTotals, exams } from "@/content/exam";
import { questionCount, subjectOf } from "@/content";

export const metadata: Metadata = {
  title: "Толук ЖРТ",
  description: "Негизги тесттин төрт бөлүмү катары менен: 150 суроо, 215 мүнөт.",
};

export default function ExamListPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink-900 text-white">
        <div className="ornament absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-5xl px-4 py-16 sm:px-6">
          <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">Толук ЖРТ</h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-white/70">
            Төрт бөлүм чыныгы тесттегидей тартипте жана убакыт менен өтөт. Бүткөн бөлүмгө кайтууга болбойт.
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-5xl gap-6 px-4 py-12 sm:px-6 md:grid-cols-2">
        {exams.map((e) => {
          const list = examTests(e);
          const total = examTotals(e);
          return (
            <Link
              key={e.id}
              href={`/exam/${e.id}`}
              className="flex flex-col rounded-[2rem] border border-slate-200 bg-white p-7 card-shadow transition hover:-translate-y-1 hover:border-slate-300"
            >
              <h2 className="font-display text-xl font-semibold text-ink-900">{e.title}</h2>
              <div className="mt-3 flex flex-wrap gap-5 text-sm font-semibold text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <ListChecks size={16} /> {total.questions} суроо
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={16} /> {total.minutes} мүнөт
                </span>
              </div>
              <ul className="mt-6 flex-1 divide-y divide-slate-100">
                {e.parts.map((p, i) => (
                  <li key={p.testId} className="flex items-center gap-3 py-3 text-[15px]">
                    <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${subjectOf(list[i].subject).dot}`} />
                    <span className="flex-1 font-medium text-ink-900">{p.name}</span>
                    <span className="shrink-0 text-slate-500">
                      {questionCount(list[i])} · {list[i].durationMin} мүн
                    </span>
                  </li>
                ))}
              </ul>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-flag-600">
                Ачуу <ArrowRight size={16} />
              </span>
            </Link>
          );
        })}
      </div>
    </>
  );
}
