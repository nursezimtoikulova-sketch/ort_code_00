import type { Metadata } from "next";
import Link from "next/link";
import { subjects, tests, questionCount } from "@/content";
import { TestCard } from "@/components/TestCard";
import { getPid } from "@/lib/profile";
import { getBestByTest } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Тесттер",
  description: "ЖРТ форматындагы толук жана тематикалык тесттер: математика, окуп түшүнүү, кыргыз тили.",
};

export default async function TestsPage({
  searchParams,
}: {
  searchParams: Promise<{ subject?: string; kind?: string }>;
}) {
  const sp = await searchParams;
  const subject = subjects.find((s) => s.slug === sp.subject)?.slug;
  const kind = sp.kind === "full" || sp.kind === "topic" ? sp.kind : undefined;

  const list = tests.filter((t) => (!subject || t.subject === subject) && (!kind || t.kind === kind));
  const pid = await getPid();
  const best = await getBestByTest(pid);

  const chip = (active: boolean) =>
    `rounded-full px-4 py-2 text-sm font-bold transition ${
      active ? "bg-ink-900 text-white" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
    }`;

  const href = (s?: string, k?: string) => {
    const p = new URLSearchParams();
    if (s) p.set("subject", s);
    if (k) p.set("kind", k);
    const qs = p.toString();
    return qs ? `/tests?${qs}` : "/tests";
  };

  return (
    <>
      <section className="relative overflow-hidden bg-ink-900 text-white">
        <div className="ornament absolute inset-0" aria-hidden="true" />
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-flag-500/30 blur-[100px]" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <div className="text-xs font-extrabold uppercase tracking-[0.2em] text-gold-400">Тесттер</div>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            Расмий форматтагы тесттер
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-white/70">
            Толук варианттар чыныгы ЖРТдагыдай түзүлгөн. Тематикалык тесттер алсыз темаларды бекемдөөгө
            жардам берет. Бардыгы: {tests.length} тест, {tests.reduce((n, t) => n + questionCount(t), 0)} суроо.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <Link href={href(undefined, kind)} className={chip(!subject)}>
              Бардык предмет
            </Link>
            {subjects.map((s) => (
              <Link key={s.slug} href={href(s.slug, kind)} className={chip(subject === s.slug)}>
                {s.name}
              </Link>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link href={href(subject, undefined)} className={chip(!kind)}>
              Бардыгы
            </Link>
            <Link href={href(subject, "full")} className={chip(kind === "full")}>
              Толук вариант
            </Link>
            <Link href={href(subject, "topic")} className={chip(kind === "topic")}>
              Тематикалык
            </Link>
          </div>
        </div>

        <Link
          href="/exam"
          className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-[1.75rem] bg-ink-900 p-6 text-white transition hover:bg-ink-700 sm:px-8"
        >
          <span>
            <span className="block font-display text-lg font-semibold">Толук ЖРТ: төрт бөлүм катары менен</span>
            <span className="mt-1 block text-sm text-white/70">150 суроо, 215 мүнөт — чыныгы тесттегидей.</span>
          </span>
          <span className="rounded-full bg-flag-500 px-6 py-3 text-sm font-bold">Ачуу →</span>
        </Link>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((t) => (
            <TestCard key={t.id} test={t} best={best.get(t.id)} />
          ))}
        </div>
        {list.length === 0 && (
          <p className="mt-10 rounded-3xl bg-white p-10 text-center text-slate-500 ring-1 ring-slate-200">
            Бул чыпкага ылайык тест табылган жок.
          </p>
        )}
      </section>
    </>
  );
}
