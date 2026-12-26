import Link from "next/link";
import { Clock, ListChecks, Trophy, ArrowRight, BarChart3 } from "lucide-react";
import { questionCount, subjectOf, type TestDef } from "@/content";

export function TestCard({ test, best }: { test: TestDef; best?: number }) {
  const s = subjectOf(test.subject);
  const diffColor =
    test.difficulty === "Жеңил"
      ? "bg-emerald-100 text-emerald-700"
      : test.difficulty === "Орто"
        ? "bg-amber-100 text-amber-700"
        : "bg-rose-100 text-rose-700";

  return (
    <Link
      href={`/tests/${test.id}`}
      className="group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white card-shadow transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-2xl hover:shadow-slate-900/10"
    >
      <div className={`relative bg-gradient-to-br ${s.gradient} px-6 pb-5 pt-6 text-white`}>
        <div className="ornament absolute inset-0 opacity-70" aria-hidden="true" />
        <div className="relative flex items-start justify-between gap-3">
          <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold backdrop-blur">
            {s.name}
          </span>
          <span className={`rounded-full px-3 py-1 text-xs font-bold ${diffColor}`}>{test.difficulty}</span>
        </div>
        <h3 className="relative mt-4 font-display text-lg font-semibold leading-snug">{test.title}</h3>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="flex-1 text-sm leading-6 text-slate-600">{test.description}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <ListChecks size={16} className={s.text} /> {questionCount(test)} суроо
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock size={16} className={s.text} /> {test.durationMin} мүнөт
          </span>
          <span className="inline-flex items-center gap-1.5">
            <BarChart3 size={16} className={s.text} /> {test.kind === "full" ? "Толук" : "Тематикалык"}
          </span>
        </div>
        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
          {best !== undefined ? (
            <span className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700">
              <Trophy size={16} /> Мыкты жыйынтык: {best}%
            </span>
          ) : (
            <span className="text-sm font-medium text-slate-400">Али тапшырган жоксуң</span>
          )}
          <span
            className={`inline-flex items-center gap-1 text-sm font-bold ${s.text} transition group-hover:gap-2`}
          >
            Ачуу <ArrowRight size={16} />
          </span>
        </div>
      </div>
    </Link>
  );
}
