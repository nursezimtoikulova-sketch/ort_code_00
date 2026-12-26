import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BookOpen,
  CheckCircle2,
  CircleSlash,
  Clock,
  RotateCcw,
  Target,
  Timer,
  XCircle,
  ListChecks,
} from "lucide-react";
import { getTest, lessonKey, lessonsOf, subjectOf } from "@/content";
import { ReviewList, type ReviewSection } from "@/components/ReviewList";
import { getAttempt, getCompletedLessons } from "@/lib/queries";
import { getPid } from "@/lib/profile";
import { formatDate, formatDuration, levelOf } from "@/lib/format";

export const metadata: Metadata = { title: "Тесттин жыйынтыгы" };

function Ring({ percent, color }: { percent: number; color: string }) {
  const r = 70;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative h-44 w-44 shrink-0">
      <svg viewBox="0 0 180 180" className="h-full w-full -rotate-90">
        <circle cx="90" cy="90" r={r} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="14" />
        <circle
          cx="90"
          cy="90"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - percent / 100)}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <div className="font-display text-5xl font-semibold text-white">{percent}%</div>
          <div className="mt-1 text-xs font-bold uppercase tracking-widest text-white/60">туура</div>
        </div>
      </div>
    </div>
  );
}

export default async function ResultPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const attempt = await getAttempt(id);
  if (!attempt) notFound();
  const test = getTest(attempt.testId);
  if (!test) notFound();
  const s = subjectOf(test.subject);
  const level = levelOf(attempt.percent);

  const pid = await getPid();
  const done = await getCompletedLessons(pid);
  const nextLessons = lessonsOf(test.subject)
    .filter((l) => !done.has(lessonKey(l)))
    .slice(0, 3);

  let n = 0;
  const reviewSections: ReviewSection[] = test.sections.map((sec) => ({
    title: sec.title,
    passage: sec.passage ? { title: sec.passage.title, text: sec.passage.text } : undefined,
    items: sec.questions.map((qq) => ({
      n: ++n,
      text: qq.text,
      options: qq.options,
      compare: qq.compare,
      answer: qq.answer,
      explanation: qq.explanation,
      picked: attempt.answers[qq.id] ?? null,
    })),
  }));

  const perSection = test.sections.map((sec) => {
    const total = sec.questions.length;
    const ok = sec.questions.filter((qq) => attempt.answers[qq.id] === qq.answer).length;
    return { title: sec.title, total, ok, pct: Math.round((ok / total) * 100) };
  });

  return (
    <>
      <section className="relative overflow-hidden bg-ink-900 text-white">
        <div className="ornament absolute inset-0" aria-hidden="true" />
        <div
          className="absolute -left-24 -top-24 h-96 w-96 rounded-full blur-[110px]"
          style={{ background: level.ring, opacity: 0.35 }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
          <nav className="flex flex-wrap items-center gap-1.5 text-sm font-medium text-white/60" aria-label="Жол">
            <Link href="/tests" className="hover:text-white">Тесттер</Link> <span>/</span>
            <Link href={`/tests/${test.id}`} className="hover:text-white">{test.title}</Link>
          </nav>
          <div className="mt-8 flex flex-col items-center gap-10 text-center md:flex-row md:text-left">
            <Ring percent={attempt.percent} color={level.ring} />
            <div className="flex-1">
              <div className="text-5xl">{level.emoji}</div>
              <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{level.label}</h1>
              <p className="mt-3 max-w-2xl text-lg leading-8 text-white/75">{level.message}</p>
              <p className="mt-3 text-sm text-white/50">
                {test.title} · {formatDate(attempt.createdAt)}
              </p>
            </div>
            <Link
              href={attempt.examRun ? `/exam/results/${attempt.examRun}` : "/exam"}
              className="max-w-xs rounded-3xl bg-white/10 px-7 py-6 text-center ring-1 ring-white/15 backdrop-blur transition hover:bg-white/15"
            >
              <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-gold-400">Толук ЖРТ</div>
              <div className="mt-2 text-sm leading-6 text-white/75">
                {attempt.examRun
                  ? "Бул — толук ЖРТнын бир бөлүмү. Жалпы жыйынтыкты көрүү →"
                  : "245 баллдык шкаладагы болжолду билүү үчүн төрт бөлүмдү тең тапшыр →"}
              </div>
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <div className="-mt-20 grid gap-4 sm:grid-cols-4">
          {[
            { icon: CheckCircle2, label: "Туура", value: attempt.correct, cls: "text-emerald-600 bg-emerald-50" },
            { icon: XCircle, label: "Туура эмес", value: attempt.wrong, cls: "text-rose-600 bg-rose-50" },
            { icon: CircleSlash, label: "Жооп берилген жок", value: attempt.skipped, cls: "text-amber-600 bg-amber-50" },
            { icon: Timer, label: "Сарпталган убакыт", value: formatDuration(attempt.durationSec), cls: "text-indigo-600 bg-indigo-50" },
          ].map((c) => (
            <div key={c.label} className="rounded-3xl border border-slate-200 bg-white p-5 card-shadow">
              <div className={`grid h-11 w-11 place-items-center rounded-2xl ${c.cls}`}>
                <c.icon size={22} />
              </div>
              <div className="mt-4 font-display text-2xl font-semibold text-ink-900">{c.value}</div>
              <div className="text-sm font-medium text-slate-500">{c.label}</div>
            </div>
          ))}
        </div>

        {perSection.length > 1 && (
          <div className="mt-8 rounded-[2rem] border border-slate-200 bg-white p-6 card-shadow sm:p-8">
            <h2 className="flex items-center gap-3 font-display text-xl font-semibold text-ink-900">
              <Target className={s.text} /> Бөлүмдөр боюнча жыйынтык
            </h2>
            <div className="mt-6 space-y-5">
              {perSection.map((p) => (
                <div key={p.title}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                    <span className="font-semibold text-slate-700">{p.title}</span>
                    <span className="font-bold text-ink-900">
                      {p.ok} / {p.total} · {p.pct}%
                    </span>
                  </div>
                  <div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-100">
                    <div className={`h-full rounded-full ${s.solid}`} style={{ width: `${p.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <Link
            href={`/tests/${test.id}/take`}
            className="flex items-center gap-3 rounded-3xl bg-flag-500 p-5 font-bold text-white transition hover:bg-flag-600"
          >
            <RotateCcw size={22} /> Кайра тапшыруу
          </Link>
          <Link
            href="/tests"
            className="flex items-center gap-3 rounded-3xl border border-slate-200 bg-white p-5 font-bold text-ink-900 transition hover:bg-slate-50"
          >
            <ListChecks size={22} /> Башка тесттер
          </Link>
          <Link
            href="/progress"
            className="flex items-center gap-3 rounded-3xl border border-slate-200 bg-white p-5 font-bold text-ink-900 transition hover:bg-slate-50"
          >
            <Clock size={22} /> Менин жолум
          </Link>
        </div>

        {nextLessons.length > 0 && attempt.percent < 85 && (
          <div className={`mt-8 rounded-[2rem] ${s.soft} border ${s.border} p-6 sm:p-8`}>
            <h2 className={`flex items-center gap-3 font-display text-xl font-semibold ${s.text}`}>
              <BookOpen /> Бекемдөө үчүн сабактар
            </h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {nextLessons.map((l) => (
                <Link
                  key={l.slug}
                  href={`/subjects/${s.slug}/lessons/${l.slug}`}
                  className="rounded-2xl bg-white p-4 text-sm font-semibold text-ink-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <span className="text-2xl">{l.emoji}</span>
                  <div className="mt-2 leading-6">{l.title}</div>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="mt-14">
          <h2 className="font-display text-2xl font-semibold text-ink-900">Каталарды талдоо</h2>
          <p className="mt-2 text-slate-600">
            Ар бир суроонун туура жообу жана түшүндүрмөсү. Туура эмес жана жооп берилбеген суроолор автоматтык түрдө ачылган.
          </p>
          <div className="mt-8">
            <ReviewList sections={reviewSections} />
          </div>
        </div>
      </div>
    </>
  );
}
