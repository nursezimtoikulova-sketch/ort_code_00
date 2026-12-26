import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, GraduationCap, ListChecks, Quote, Tag } from "lucide-react";
import { getLesson, getSubject, lessonKey, lessonsOf, testsOf } from "@/content";
import { LessonBlocks, headingsOf } from "@/components/LessonBlocks";
import { LessonQuiz } from "@/components/LessonQuiz";
import { RichText } from "@/components/RichText";
import { getPid } from "@/lib/profile";
import { getCompletedLessons } from "@/lib/queries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; lesson: string }>;
}): Promise<Metadata> {
  const { slug, lesson } = await params;
  const l = getLesson(slug, lesson);
  return { title: l ? l.title : "Сабак", description: l?.subtitle };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string; lesson: string }>;
}) {
  const { slug, lesson: lessonSlug } = await params;
  const subject = getSubject(slug);
  const lesson = getLesson(slug, lessonSlug);
  if (!subject || !lesson) notFound();

  const siblings = lessonsOf(subject.slug);
  const index = siblings.findIndex((l) => l.slug === lesson.slug);
  const prev = index > 0 ? siblings[index - 1] : null;
  const next = index < siblings.length - 1 ? siblings[index + 1] : null;
  const heads = headingsOf(lesson.blocks);
  const relatedTests = testsOf(subject.slug).slice(0, 3);

  const pid = await getPid();
  const done = await getCompletedLessons(pid);
  const isDone = done.has(lessonKey(lesson));

  return (
    <>
      <section className={`relative overflow-hidden bg-gradient-to-br ${subject.gradient} text-white`}>
        <div className="ornament absolute inset-0" aria-hidden="true" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-black/10 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 sm:pt-14">
          <nav className="flex flex-wrap items-center gap-1.5 text-sm font-medium text-white/70" aria-label="Жол">
            <Link href="/" className="hover:text-white">Башкы бет</Link> <span>/</span>
            <Link href={`/subjects/${subject.slug}`} className="hover:text-white">{subject.name}</Link> <span>/</span>
            <span className="text-white">Сабак {index + 1}</span>
          </nav>
          <div className="reveal mt-6 flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="grid h-24 w-24 shrink-0 place-items-center rounded-[2rem] bg-white/15 text-5xl backdrop-blur ring-1 ring-white/25">
              {lesson.emoji}
            </div>
            <div>
              <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                {lesson.title}
              </h1>
              <p className="mt-3 max-w-3xl text-lg text-white/85">{lesson.subtitle}</p>
              <div className="mt-5 flex flex-wrap gap-2 text-sm font-semibold">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 backdrop-blur">
                  <Clock size={15} /> {lesson.minutes} мүнөт
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 backdrop-blur">
                  <GraduationCap size={15} /> {lesson.grades.join(", ")}-класс
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 backdrop-blur">
                  <Tag size={15} /> {lesson.category}
                </span>
                {isDone && (
                  <span className="rounded-full bg-emerald-400/90 px-3.5 py-1.5 text-ink-900">Бүттү ✓</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <article className="min-w-0 space-y-8">
          <div className="relative overflow-hidden rounded-[2rem] bg-ink-900 p-7 text-white sm:p-9">
            <div className="ornament absolute inset-0" aria-hidden="true" />
            <Quote className="absolute right-6 top-6 text-gold-400/30" size={72} aria-hidden="true" />
            <div className="relative">
              <div className="text-xs font-extrabold uppercase tracking-[0.2em] text-gold-400">
                Кызыктуу киришүү
              </div>
              <p className="mt-3 text-lg leading-8 text-white/90 sm:text-xl sm:leading-9">
                <RichText text={lesson.hook} />
              </p>
            </div>
          </div>

          <LessonBlocks blocks={lesson.blocks} subject={subject} />

          <LessonQuiz
            subject={subject.slug}
            slug={lesson.slug}
            quiz={lesson.quiz}
            solid={subject.solid}
            soft={subject.soft}
            text={subject.text}
            border={subject.border}
            alreadyDone={isDone}
          />

          <div className="grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2">
            {prev ? (
              <Link
                href={`/subjects/${subject.slug}/lessons/${prev.slug}`}
                className="group flex items-center gap-4 rounded-3xl border border-slate-200 bg-white p-5 transition hover:border-slate-300 hover:shadow-lg"
              >
                <ArrowLeft className="shrink-0 text-slate-400 transition group-hover:-translate-x-1" />
                <div className="min-w-0">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Мурунку сабак</div>
                  <div className="truncate font-semibold text-ink-900">{prev.title}</div>
                </div>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link
                href={`/subjects/${subject.slug}/lessons/${next.slug}`}
                className={`group flex items-center justify-between gap-4 rounded-3xl bg-gradient-to-br ${subject.gradient} p-5 text-white transition hover:shadow-xl`}
              >
                <div className="min-w-0">
                  <div className="text-xs font-bold uppercase tracking-wider text-white/70">Кийинки сабак</div>
                  <div className="truncate font-semibold">{next.title}</div>
                </div>
                <ArrowRight className="shrink-0 transition group-hover:translate-x-1" />
              </Link>
            ) : (
              <Link
                href={`/subjects/${subject.slug}#tests`}
                className={`group flex items-center justify-between gap-4 rounded-3xl bg-gradient-to-br ${subject.gradient} p-5 text-white transition hover:shadow-xl`}
              >
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-white/70">Акыркы сабак бүттү!</div>
                  <div className="font-semibold">Эми тест чечип көр</div>
                </div>
                <ArrowRight className="shrink-0 transition group-hover:translate-x-1" />
              </Link>
            )}
          </div>
        </article>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 card-shadow">
            <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-slate-400">Мазмун</div>
            <ul className="mt-4 space-y-1">
              {heads.map((h) => (
                <li key={h.id}>
                  <a
                    href={`#${h.id}`}
                    className="block rounded-xl px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-ink-900"
                  >
                    {h.text}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#quiz"
                  className={`block rounded-xl px-3 py-2 text-sm font-bold ${subject.text} ${subject.soft}`}
                >
                  ✦ Мини-тест
                </a>
              </li>
            </ul>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 card-shadow">
            <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-slate-400">
              {subject.name}: бардык сабактар
            </div>
            <ol className="mt-4 space-y-1">
              {siblings.map((l, i) => (
                <li key={l.slug}>
                  <Link
                    href={`/subjects/${subject.slug}/lessons/${l.slug}`}
                    className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold transition ${
                      l.slug === lesson.slug
                        ? `${subject.soft} ${subject.text}`
                        : "text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    <span
                      className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-bold ${
                        done.has(lessonKey(l)) ? "bg-emerald-500 text-white" : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {done.has(lessonKey(l)) ? "✓" : i + 1}
                    </span>
                    <span className="line-clamp-1">{l.title}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>

          <div className={`rounded-3xl bg-gradient-to-br ${subject.gradient} p-6 text-white`}>
            <ListChecks size={26} />
            <div className="mt-3 font-display text-lg font-semibold">Билимиңди тест менен бекит</div>
            <div className="mt-3 space-y-2">
              {relatedTests.map((t) => (
                <Link
                  key={t.id}
                  href={`/tests/${t.id}`}
                  className="block rounded-xl bg-white/15 px-3 py-2 text-sm font-semibold backdrop-blur transition hover:bg-white/25"
                >
                  {t.title}
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
