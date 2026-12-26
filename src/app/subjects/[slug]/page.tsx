import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookOpen, CheckCircle2, Clock, Dumbbell, Layers, ListChecks, ArrowRight } from "lucide-react";
import { getSubject, lessonKey, lessonsOf, questionCount, testsOf } from "@/content";
import type { Grade } from "@/content/types";
import { TestCard } from "@/components/TestCard";
import { getPid } from "@/lib/profile";
import { getBestByTest, getCompletedLessons } from "@/lib/queries";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getSubject(slug);
  return { title: s ? s.name : "Предмет" };
}

export default async function SubjectPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ grade?: string }>;
}) {
  const { slug } = await params;
  const { grade: gradeParam } = await searchParams;
  const subject = getSubject(slug);
  if (!subject) notFound();

  const gradeFilter = [9, 10, 11].includes(Number(gradeParam)) ? (Number(gradeParam) as Grade) : null;
  const allLessons = lessonsOf(subject.slug);
  const lessons = gradeFilter ? allLessons.filter((l) => l.grades.includes(gradeFilter)) : allLessons;
  const tests = testsOf(subject.slug);

  const pid = await getPid();
  const [done, best] = await Promise.all([getCompletedLessons(pid), getBestByTest(pid)]);
  const doneCount = allLessons.filter((l) => done.has(lessonKey(l))).length;
  const pct = Math.round((doneCount / allLessons.length) * 100);

  const categories = Array.from(new Set(lessons.map((l) => l.category)));
  const totalMinutes = allLessons.reduce((n, l) => n + l.minutes, 0);
  const totalQ = tests.reduce((n, t) => n + questionCount(t), 0);

  return (
    <>
      {/* Hero */}
      <section className={`relative overflow-hidden bg-gradient-to-br ${subject.gradient} text-white`}>
        <div className="ornament absolute inset-0" aria-hidden="true" />
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16">
          <nav className="text-sm font-medium text-white/70" aria-label="Жол">
            <Link href="/" className="hover:text-white">Башкы бет</Link> <span className="mx-1.5">/</span>
            <span className="text-white">{subject.name}</span>
          </nav>
          <div className="mt-6 grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div className="reveal">
              <div className="mb-5 grid h-16 w-16 place-items-center rounded-3xl bg-white/15 text-3xl backdrop-blur">
                {subject.emoji}
              </div>
              <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
                {subject.name}
              </h1>
              <p className="mt-3 text-lg font-medium text-white/85">{subject.tagline}</p>
              <p className="mt-4 max-w-2xl text-base leading-8 text-white/80">{subject.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {subject.skills.map((sk) => (
                  <span key={sk} className="rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold backdrop-blur">
                    {sk}
                  </span>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={`/practice/${subject.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-ink-900 shadow-xl transition hover:scale-[1.03]"
                >
                  <Dumbbell size={18} /> Тез машыгуу
                </Link>
                <a
                  href="#tests"
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  <ListChecks size={18} /> Тесттерге өтүү
                </a>
              </div>
            </div>

            <div className="reveal rounded-[2rem] bg-white/12 p-6 backdrop-blur-md ring-1 ring-white/25">
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="rounded-2xl bg-white/15 p-4">
                  <div className="text-3xl font-extrabold">{allLessons.length}</div>
                  <div className="mt-1 text-xs font-semibold text-white/75">сабак</div>
                </div>
                <div className="rounded-2xl bg-white/15 p-4">
                  <div className="text-3xl font-extrabold">{tests.length}</div>
                  <div className="mt-1 text-xs font-semibold text-white/75">тест</div>
                </div>
                <div className="rounded-2xl bg-white/15 p-4">
                  <div className="text-3xl font-extrabold">{totalQ}</div>
                  <div className="mt-1 text-xs font-semibold text-white/75">суроо</div>
                </div>
              </div>
              <div className="mt-5">
                <div className="flex items-center justify-between text-sm font-semibold">
                  <span>Сенин прогрессиң</span>
                  <span>
                    {doneCount} / {allLessons.length}
                  </span>
                </div>
                <div className="mt-2 h-3 overflow-hidden rounded-full bg-white/20">
                  <div
                    className="h-full rounded-full bg-gold-400 transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <p className="mt-3 flex items-center gap-2 text-xs text-white/70">
                  <Clock size={14} /> Бардык сабактар: ~{totalMinutes} мүнөт окуу
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lessons */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className={`text-xs font-extrabold uppercase tracking-[0.2em] ${subject.text}`}>Сабактар</div>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink-900">
              Адегенде теорияны түшүн
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2" aria-label="Класс боюнча чыпкалоо">
            <Link
              href={`/subjects/${subject.slug}`}
              className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                !gradeFilter ? "bg-ink-900 text-white" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
              }`}
            >
              Бардыгы
            </Link>
            {[9, 10, 11].map((g) => (
              <Link
                key={g}
                href={`/subjects/${subject.slug}?grade=${g}`}
                className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                  gradeFilter === g
                    ? "bg-ink-900 text-white"
                    : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
                }`}
              >
                {g}-класс
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-10 space-y-12">
          {categories.map((cat) => (
            <div key={cat}>
              <h3 className="mb-5 flex items-center gap-3 text-sm font-extrabold uppercase tracking-[0.18em] text-slate-500">
                <Layers size={16} /> {cat}
                <span className="h-px flex-1 bg-slate-200" />
              </h3>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {lessons
                  .filter((l) => l.category === cat)
                  .map((l) => {
                    const isDone = done.has(lessonKey(l));
                    const idx = allLessons.indexOf(l) + 1;
                    return (
                      <Link
                        key={l.slug}
                        href={`/subjects/${subject.slug}/lessons/${l.slug}`}
                        className="group relative flex flex-col rounded-[1.75rem] border border-slate-200 bg-white p-6 card-shadow transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-2xl hover:shadow-slate-900/10"
                      >
                        <div className="flex items-start justify-between">
                          <div className={`grid h-14 w-14 place-items-center rounded-2xl ${subject.soft} text-2xl`}>
                            {l.emoji}
                          </div>
                          {isDone ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
                              <CheckCircle2 size={14} /> Бүттү
                            </span>
                          ) : (
                            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-500">
                              Сабак {idx}
                            </span>
                          )}
                        </div>
                        <h4 className="mt-5 font-display text-[17px] font-semibold leading-snug text-ink-900">
                          {l.title}
                        </h4>
                        <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{l.subtitle}</p>
                        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-semibold text-slate-500">
                          <span className="inline-flex items-center gap-1.5">
                            <BookOpen size={15} /> {l.minutes} мүн · {l.grades.join(", ")}-кл
                          </span>
                          <span className={`inline-flex items-center gap-1 ${subject.text} transition group-hover:gap-2`}>
                            Окуу <ArrowRight size={15} />
                          </span>
                        </div>
                      </Link>
                    );
                  })}
              </div>
            </div>
          ))}
          {lessons.length === 0 && (
            <p className="rounded-3xl bg-white p-8 text-center text-slate-500 ring-1 ring-slate-200">
              Бул класс үчүн сабак табылган жок.
            </p>
          )}
        </div>
      </section>

      {/* Tests */}
      <section id="tests" className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-4 sm:px-6">
        <div className="rounded-[2.5rem] bg-ink-900 p-6 text-white sm:p-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-[0.2em] text-gold-400">Тесттер</div>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight">
                Билимиңди расмий форматта сына
              </h2>
              <p className="mt-2 max-w-xl text-white/65">
                Убакыт чектелген, жооптор акыркы жыйынтыкта гана көрүнөт — чыныгы ЖРТдагыдай.
              </p>
            </div>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {tests.map((t) => (
              <TestCard key={t.id} test={t} best={best.get(t.id)} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
