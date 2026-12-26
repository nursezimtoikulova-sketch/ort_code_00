import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  History,
  ListChecks,
  PlayCircle,
  ShieldCheck,
  Trophy,
} from "lucide-react";
import { getTest, questionCount, subjectOf } from "@/content";
import { getPid } from "@/lib/profile";
import { getAttemptsForProfile } from "@/lib/queries";
import { formatDate, formatDuration } from "@/lib/format";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const t = getTest(id);
  return { title: t ? t.title : "Тест", description: t?.description };
}

export default async function TestIntroPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const test = getTest(id);
  if (!test) notFound();
  const s = subjectOf(test.subject);
  const total = questionCount(test);

  const pid = await getPid();
  const mine = (await getAttemptsForProfile(pid)).filter((a) => a.testId === test.id).slice(0, 5);
  const best = mine.reduce((m, a) => Math.max(m, a.percent), 0);

  const rules = [
    "Таймер тест башталганда иштей баштайт жана бет жаңыртылса да токтобойт.",
    "Суроолордун ортосунда эркин жүрсөң болот; кийинчерээк кайтуу үчүн суроону белгилей аласың.",
    "Туура эмес жооп үчүн штраф жок — эч бир суроону бош калтырба!",
    "Туура жооптор жана түшүндүрмөлөр тесттен кийин гана көрсөтүлөт.",
    "Убакыт бүткөндө тест автоматтык түрдө тапшырылат.",
  ];

  return (
    <>
      <section className={`relative overflow-hidden bg-gradient-to-br ${s.gradient} text-white`}>
        <div className="ornament absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
          <nav className="flex flex-wrap items-center gap-1.5 text-sm font-medium text-white/70" aria-label="Жол">
            <Link href="/tests" className="hover:text-white">Тесттер</Link> <span>/</span>
            <Link href={`/subjects/${s.slug}`} className="hover:text-white">{s.name}</Link>
          </nav>
          <h1 className="reveal mt-5 max-w-4xl font-display text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
            {test.title}
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-white/85">{test.description}</p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm font-bold">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 backdrop-blur">
              <ListChecks size={16} /> {total} суроо
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 backdrop-blur">
              <Clock size={16} /> {test.durationMin} мүнөт
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 backdrop-blur">
              <ShieldCheck size={16} /> {test.difficulty}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 backdrop-blur">
              {test.grades.join(", ")}-класс
            </span>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_380px]">
        <div className="space-y-8">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-7 card-shadow sm:p-9">
            <h2 className="flex items-center gap-3 font-display text-2xl font-semibold text-ink-900">
              <AlertCircle className={s.text} /> Тест тапшыруу эрежелери
            </h2>
            <ul className="mt-6 space-y-4">
              {rules.map((r) => (
                <li key={r} className="flex gap-3 text-[16px] leading-7 text-slate-700">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-500" size={20} />
                  {r}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white p-7 card-shadow sm:p-9">
            <h2 className="font-display text-2xl font-semibold text-ink-900">Тесттин түзүлүшү</h2>
            <div className="mt-6 divide-y divide-slate-100">
              {test.sections.map((sec, i) => (
                <div key={i} className="flex items-start justify-between gap-4 py-4">
                  <div>
                    <div className="font-semibold text-ink-900">{sec.title}</div>
                    {sec.instruction && (
                      <div className="mt-1 text-sm leading-6 text-slate-500">{sec.instruction}</div>
                    )}
                  </div>
                  <span className={`shrink-0 rounded-full ${s.soft} px-3 py-1 text-sm font-bold ${s.text}`}>
                    {sec.questions.length} суроо
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-[2rem] bg-ink-900 p-7 text-white card-shadow-lg">
            <div className="text-xs font-extrabold uppercase tracking-[0.2em] text-gold-400">Даярсыңбы?</div>
            <p className="mt-3 text-white/70">
              Тынч жерге отур, телефонуңду четке кой жана {test.durationMin} мүнөт убакыт бөл.
            </p>
            <Link
              href={`/tests/${test.id}/take`}
              className="mt-6 flex items-center justify-center gap-2 rounded-full bg-flag-500 px-6 py-4 text-base font-bold text-white shadow-xl shadow-flag-500/30 transition hover:bg-flag-600 hover:scale-[1.02]"
            >
              <PlayCircle size={22} /> Тестти баштоо
            </Link>
            {mine.length > 0 && (
              <div className="mt-5 flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-3 text-sm font-semibold">
                <Trophy size={18} className="text-gold-400" /> Мыкты жыйынтыгың: {best}%
              </div>
            )}
          </div>

          {mine.length > 0 && (
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 card-shadow">
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-ink-900">
                <History size={18} /> Мурунку аракеттер
              </h3>
              <ul className="mt-4 space-y-2">
                {mine.map((a) => (
                  <li key={a.id}>
                    <Link
                      href={`/results/${a.id}`}
                      className="flex items-center justify-between gap-3 rounded-2xl bg-slate-50 px-4 py-3 text-sm transition hover:bg-slate-100"
                    >
                      <div>
                        <div className="font-bold text-ink-900">
                          {a.correct} / {a.total} · {a.percent}%
                        </div>
                        <div className="text-xs text-slate-500">
                          {formatDate(a.createdAt)} · {formatDuration(a.durationSec)}
                        </div>
                      </div>
                      <span className={`text-xs font-bold ${s.text}`}>Көрүү →</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </>
  );
}
