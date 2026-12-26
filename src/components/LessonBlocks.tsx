import type { Block } from "@/content/types";
import type { SubjectMeta } from "@/content";
import { LessonFigure } from "./LessonFigure";
import { RichText } from "./RichText";
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Lightbulb,
  PenLine,
  Sparkles,
  Target,
  TriangleAlert,
} from "lucide-react";

export function headingsOf(blocks: Block[]): { id: string; text: string }[] {
  return blocks
    .map((b, i) => (b.type === "h" ? { id: `sec-${i}`, text: b.text } : null))
    .filter((x): x is { id: string; text: string } => x !== null);
}

export function LessonBlocks({ blocks, subject }: { blocks: Block[]; subject: SubjectMeta }) {
  return (
    <div className="space-y-6">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "goals":
            return (
              <div key={i} className={`rounded-3xl border ${subject.border} bg-white p-6 card-shadow sm:p-7`}>
                <div className={`flex items-center gap-2 font-display text-lg font-semibold ${subject.text}`}>
                  <Target size={20} /> Бул сабакта эмнени үйрөнөсүң
                </div>
                <ul className="mt-3 space-y-2">
                  {b.items.map((it, j) => (
                    <li key={j} className="flex gap-3 text-[16px] leading-7 text-slate-700">
                      <CheckCircle2 size={18} className={`mt-1.5 shrink-0 ${subject.text}`} />
                      <span>
                        <RichText text={it} />
                      </span>
                    </li>
                  ))}
                </ul>
                {b.words.length > 0 && (
                  <>
                    <div className="mt-6 flex items-center gap-2 font-semibold text-ink-900">
                      <BookOpen size={18} /> Алгач ушул сөздөрдү түшүнүп ал
                    </div>
                    <dl className="mt-3 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                      {b.words.map(([w, m]) => (
                        <div key={w} className="border-l-2 border-slate-200 pl-3 text-[15px] leading-6">
                          <dt className="font-bold text-ink-900">
                            <RichText text={w} />
                          </dt>
                          <dd className="text-slate-600">
                            <RichText text={m} />
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </>
                )}
              </div>
            );
          case "figure":
            return (
              <figure key={i} className="rounded-3xl border border-slate-200 bg-white p-4 card-shadow sm:p-6">
                <div className={subject.text}>
                  <LessonFigure name={b.name} caption={b.caption} />
                </div>
                <figcaption className="mx-auto mt-3 max-w-prose text-center text-[15px] leading-6 text-slate-600">
                  <RichText text={b.caption} />
                </figcaption>
              </figure>
            );
          case "flow":
            return (
              <div key={i} className="rounded-3xl border border-slate-200 bg-white p-5 card-shadow sm:p-6">
                <div className="font-semibold text-ink-900">{b.title}</div>
                <ol className="mt-4">
                  {b.steps.map(([t, d], j) => (
                    <li key={j} className="relative flex gap-4 pb-5 last:pb-0">
                      {j < b.steps.length - 1 && (
                        <span className={`absolute bottom-0 left-[15px] top-8 w-0.5 ${subject.dot} opacity-30`} aria-hidden="true" />
                      )}
                      <span
                        className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-extrabold text-white ${subject.solid}`}
                      >
                        {j + 1}
                      </span>
                      <div className="min-w-0 pt-0.5 text-[16px] leading-7">
                        <div className="font-bold text-ink-900">
                          <RichText text={t} />
                        </div>
                        <div className="text-slate-600">
                          <RichText text={d} />
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            );
          case "parts":
            return (
              <div key={i} className={`rounded-3xl border ${subject.border} ${subject.soft} p-5 sm:p-6`}>
                <div className="text-center font-display text-lg font-semibold text-ink-900">
                  <RichText text={b.whole} />
                </div>
                <div className="mt-4 flex flex-wrap items-stretch justify-center gap-2">
                  {b.parts.map(([piece, label], j) => (
                    <div key={j} className="min-w-[84px] max-w-[180px] rounded-2xl bg-white px-3 py-2.5 text-center shadow-sm">
                      <div className={`text-lg font-bold ${subject.text}`}>
                        <RichText text={piece} />
                      </div>
                      <div className="mt-0.5 text-[13px] leading-5 text-slate-600">
                        <RichText text={label} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          case "try":
            return (
              <div key={i} className={`rounded-3xl border-2 border-dashed ${subject.border} bg-white p-5 sm:p-6`}>
                <div className={`font-display font-semibold ${subject.text}`}>Эми өзүң чечип көр</div>
                <p className="mt-2 text-[17px] font-semibold leading-8 text-ink-900">
                  <RichText text={b.problem} />
                </p>
                <p className="mt-2 text-[15px] leading-7 text-slate-600">
                  <b>Жардам:</b> <RichText text={b.hint} />
                </p>
                <details className="group mt-4">
                  <summary
                    className={`inline-flex cursor-pointer list-none items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold ${subject.soft} ${subject.text} [&::-webkit-details-marker]:hidden`}
                  >
                    Чыгарылышын көрүү
                    <ChevronDown size={16} className="transition group-open:rotate-180" />
                  </summary>
                  <ol className="mt-4 list-decimal space-y-2 pl-5 text-[16px] leading-7 text-slate-700">
                    {b.steps.map((s, j) => (
                      <li key={j}>
                        <RichText text={s} />
                      </li>
                    ))}
                  </ol>
                  <p className="mt-3 text-[16px] font-bold text-emerald-800">
                    Жообу: <RichText text={b.answer} />
                  </p>
                </details>
              </div>
            );
          case "summary":
            return (
              <div key={i} className="rounded-3xl bg-ink-900 p-6 text-white sm:p-7">
                <div className="flex items-center gap-2 font-display text-lg font-semibold text-gold-400">
                  <ClipboardCheck size={20} /> Кыскасы: ушуну эстеп кал
                </div>
                <ul className="mt-3 space-y-2">
                  {b.items.map((it, j) => (
                    <li
                      key={j}
                      className="flex gap-3 text-[16px] leading-7 text-white/90 [&_strong]:text-white"
                    >
                      <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-gold-400" />
                      <span>
                        <RichText text={it} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          case "h":
            return (
              <h2
                key={i}
                id={`sec-${i}`}
                className="flex scroll-mt-28 items-center gap-3 pt-4 font-display text-xl font-semibold tracking-tight text-ink-900 sm:text-2xl"
              >
                <span className={`h-7 w-1.5 shrink-0 rounded-full ${subject.solid}`} />
                {b.text}
              </h2>
            );
          case "p":
            return (
              <p key={i} className="text-[17px] leading-8 text-slate-700">
                <RichText text={b.text} />
              </p>
            );
          case "list": {
            const Tag = b.ordered ? "ol" : "ul";
            return (
              <Tag key={i} className="space-y-3">
                {b.items.map((it, j) => (
                  <li key={j} className="flex gap-3 text-[17px] leading-8 text-slate-700">
                    {b.ordered ? (
                      <span
                        className={`mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full text-sm font-extrabold text-white ${subject.solid}`}
                      >
                        {j + 1}
                      </span>
                    ) : (
                      <span className={`mt-3 h-2 w-2 shrink-0 rounded-full ${subject.dot}`} />
                    )}
                    <span>
                      <RichText text={it} />
                    </span>
                  </li>
                ))}
              </Tag>
            );
          }
          case "formula":
            return (
              <div
                key={i}
                className={`relative overflow-hidden rounded-3xl border ${subject.border} ${subject.soft} p-6 sm:p-7`}
              >
                <div className={`mb-3 text-xs font-extrabold uppercase tracking-[0.18em] ${subject.text}`}>
                  {b.title ?? "Эреже"}
                </div>
                <div className="space-y-3">
                  {b.lines.map((l, j) => (
                    <div
                      key={j}
                      className="overflow-x-auto rounded-2xl bg-white/80 px-4 py-3 text-center text-lg font-semibold text-ink-900 shadow-sm sm:text-xl"
                    >
                      <RichText text={l} />
                    </div>
                  ))}
                </div>
              </div>
            );
          case "example":
            return (
              <div key={i} className="overflow-hidden rounded-3xl border border-slate-200 bg-white card-shadow">
                <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-5 py-3 text-xs font-extrabold uppercase tracking-[0.18em] text-slate-500">
                  <PenLine size={15} /> Мисал
                </div>
                <div className="p-5 sm:p-6">
                  <p className="text-[17px] font-semibold leading-8 text-ink-900">
                    <RichText text={b.problem} />
                  </p>
                  <ol className="mt-4 space-y-2.5">
                    {b.steps.map((s, j) => (
                      <li key={j} className="flex gap-3 text-[16px] leading-7 text-slate-700">
                        <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-slate-100 text-xs font-bold text-slate-500">
                          {j + 1}
                        </span>
                        <span>
                          <RichText text={s} />
                        </span>
                      </li>
                    ))}
                  </ol>
                  <div className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-emerald-50 px-4 py-2.5 text-[16px] font-bold text-emerald-800">
                    <CheckCircle2 size={18} /> Жообу: <RichText text={b.answer} />
                  </div>
                </div>
              </div>
            );
          case "tip":
            return (
              <div key={i} className="flex gap-4 rounded-3xl border border-amber-200 bg-amber-50 p-5 sm:p-6">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-amber-400 text-white">
                  <Lightbulb size={22} />
                </div>
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-amber-700">
                    {b.title ?? "Кеңеш"}
                  </div>
                  <p className="mt-1 text-[16px] leading-7 text-amber-950">
                    <RichText text={b.text} />
                  </p>
                </div>
              </div>
            );
          case "fact":
            return (
              <div key={i} className="flex gap-4 rounded-3xl border border-sky-200 bg-sky-50 p-5 sm:p-6">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-sky-500 text-white">
                  <Sparkles size={22} />
                </div>
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-sky-700">
                    Кызыктуу факт
                  </div>
                  <p className="mt-1 text-[16px] leading-7 text-sky-950">
                    <RichText text={b.text} />
                  </p>
                </div>
              </div>
            );
          case "warn":
            return (
              <div key={i} className="flex gap-4 rounded-3xl border border-rose-200 bg-rose-50 p-5 sm:p-6">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-rose-500 text-white">
                  <TriangleAlert size={22} />
                </div>
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-rose-700">
                    Көңүл бур!
                  </div>
                  <p className="mt-1 text-[16px] leading-7 text-rose-950">
                    <RichText text={b.text} />
                  </p>
                </div>
              </div>
            );
          case "table":
            return (
              <div key={i} className="overflow-x-auto rounded-3xl border border-slate-200 bg-white card-shadow">
                <table className="w-full min-w-[480px] border-collapse text-left text-[15px]">
                  <thead>
                    <tr className={`${subject.soft}`}>
                      {b.head.map((h, j) => (
                        <th
                          key={j}
                          className={`border-b ${subject.border} px-4 py-3 text-xs font-extrabold uppercase tracking-wider ${subject.text}`}
                        >
                          <RichText text={h} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r, j) => (
                      <tr key={j} className="border-b border-slate-100 last:border-0 odd:bg-white even:bg-slate-50/50">
                        {r.map((c, k) => (
                          <td key={k} className="px-4 py-3 align-middle leading-7 text-slate-700">
                            <RichText text={c} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
        }
      })}
    </div>
  );
}
