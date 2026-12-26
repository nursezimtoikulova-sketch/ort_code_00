import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getExam } from "@/content/exam";
import { subjectOf, getTest, questionCount } from "@/content";
import { estimateOrtScore, formatDate, formatDuration } from "@/lib/format";
import { getPid } from "@/lib/profile";
import { getExamRun } from "@/lib/queries";

export const metadata: Metadata = { title: "Толук ЖРТнын жыйынтыгы" };

export default async function ExamResultPage({ params }: { params: Promise<{ run: string }> }) {
  const { run } = await params;
  const rows = await getExamRun(await getPid(), run);
  const exam = rows[0]?.examId ? getExam(rows[0].examId) : undefined;
  if (!exam) notFound();

  const parts = exam.parts.map((p) => {
    const test = getTest(p.testId)!;
    return { ...p, subject: subjectOf(test.subject), total: questionCount(test), row: rows.find((r) => r.testId === p.testId) };
  });
  const complete = parts.every((p) => p.row);
  const correct = parts.reduce((n, p) => n + (p.row?.correct ?? 0), 0);
  const total = parts.reduce((n, p) => n + p.total, 0);
  const seconds = rows.reduce((n, r) => n + r.durationSec, 0);
  const done = parts.filter((p) => p.row);
  const weakest = done.length ? done.reduce((a, b) => (b.row!.percent < a.row!.percent ? b : a)) : null;

  return (
    <>
      <section className="relative overflow-hidden bg-ink-900 text-white">
        <div className="ornament absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-16">
          <p className="text-white/70">
            {exam.title}, {formatDate(rows[0].createdAt)}
          </p>
          {complete ? (
            <>
              <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-6xl">
                ≈ {estimateOrtScore((correct / total) * 100)}
                <span className="text-2xl text-white/60"> / 245 балл</span>
              </h1>
              <p className="mt-5 max-w-2xl leading-7 text-white/75">
                Бул — туура жооптордун үлүшү боюнча жөнөкөй болжол, расмий балл эмес. Чыныгы ЖРТда балл
                суроолордун татаалдыгын жана башка катышуучулардын жыйынтыгын эске алып эсептелет.
              </p>
            </>
          ) : (
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Бүткөн бөлүмдөр: {done.length} / {parts.length}
            </h1>
          )}
          <p className="mt-6 text-lg font-semibold">
            Туура жооп: {correct} / {total}. Сарпталган убакыт: {formatDuration(seconds)}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <h2 className="font-display text-2xl font-semibold text-ink-900">Бөлүмдөр</h2>
        <ul className="mt-6 space-y-4">
          {parts.map((p) => (
            <li key={p.testId} className="rounded-3xl border border-slate-200 bg-white p-6 card-shadow">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-semibold text-ink-900">{p.name}</h3>
                <span className="font-bold text-ink-900">
                  {p.row ? `${p.row.correct} / ${p.row.total} (${p.row.percent}%)` : "тапшырыла элек"}
                </span>
              </div>
              <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-100">
                <div className={`h-full rounded-full ${p.subject.solid}`} style={{ width: `${p.row?.percent ?? 0}%` }} />
              </div>
              {p.row && (
                <Link href={`/results/${p.row.id}`} className={`mt-4 inline-block text-sm font-bold ${p.subject.text} hover:underline`}>
                  Каталарды талдоо →
                </Link>
              )}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-3">
          {complete && weakest && weakest.row!.percent < 85 && (
            <Link
              href={`/subjects/${weakest.subject.slug}`}
              className="rounded-full bg-flag-500 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-flag-600"
            >
              Алсыз бөлүмдү бекемдөө: {weakest.name}
            </Link>
          )}
          <Link
            href={complete ? "/exam" : `/exam/${exam.id}/take`}
            className="rounded-full bg-white px-7 py-3.5 text-sm font-bold text-ink-900 ring-1 ring-slate-200 transition hover:bg-slate-50"
          >
            {complete ? "Башка вариант" : "Улантуу"}
          </Link>
        </div>
      </div>
    </>
  );
}
