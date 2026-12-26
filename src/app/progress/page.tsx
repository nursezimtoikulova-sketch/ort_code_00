import type { Metadata } from "next";
import Link from "next/link";
import { BookOpenCheck, Clock, ListChecks, Rocket, Target, Trophy } from "lucide-react";
import { getTest, lessons, lessonKey, lessonsOf, subjects, testsOf } from "@/content";
import { ProfileForm } from "@/components/ProfileForm";
import { getPid } from "@/lib/profile";
import { getAttemptsForProfile, getCompletedLessons, getProfile } from "@/lib/queries";
import { formatDate, formatDuration } from "@/lib/format";

export const metadata: Metadata = { title: "Менин жолум" };

export default async function ProgressPage() {
  const pid = await getPid();
  const [profile, attempts, done] = await Promise.all([
    getProfile(pid),
    getAttemptsForProfile(pid),
    getCompletedLessons(pid),
  ]);

  const avg = attempts.length ? Math.round(attempts.reduce((n, a) => n + a.percent, 0) / attempts.length) : 0;
  const best = attempts.reduce((m, a) => Math.max(m, a.percent), 0);
  const totalSec = attempts.reduce((n, a) => n + a.durationSec, 0);
  const lessonsDone = lessons.filter((l) => done.has(lessonKey(l))).length;

  const stats = [
    { icon: ListChecks, label: "Тапшырылган тест", value: attempts.length, cls: "bg-indigo-50 text-indigo-600" },
    { icon: Target, label: "Орточо жыйынтык", value: `${avg}%`, cls: "bg-sky-50 text-sky-600" },
    { icon: Trophy, label: "Мыкты жыйынтык", value: `${best}%`, cls: "bg-amber-50 text-amber-600" },
    { icon: BookOpenCheck, label: "Бүткөн сабак", value: `${lessonsDone}/${lessons.length}`, cls: "bg-emerald-50 text-emerald-600" },
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-ink-900 text-white">
        <div className="ornament absolute inset-0" aria-hidden="true" />
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-gold-500/25 blur-[100px]" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <div className="text-xs font-extrabold uppercase tracking-[0.2em] text-gold-400">Жеке кабинет</div>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            {profile?.displayName ? `Салам, ${profile.displayName}!` : "Менин жолум"}
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-white/70">
            Бул жерде тапшырган тесттериң, бүткөн сабактарың жана ар бир предмет боюнча өсүшүң сакталат.
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_360px]">
        <div className="min-w-0 space-y-8">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-3xl border border-slate-200 bg-white p-5 card-shadow">
                <div className={`grid h-11 w-11 place-items-center rounded-2xl ${s.cls}`}>
                  <s.icon size={22} />
                </div>
                <div className="mt-4 font-display text-2xl font-semibold text-ink-900">{s.value}</div>
                <div className="text-sm font-medium text-slate-500">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 card-shadow sm:p-8">
            <h2 className="font-display text-xl font-semibold text-ink-900">Предметтер боюнча прогресс</h2>
            <div className="mt-6 space-y-7">
              {subjects.map((s) => {
                const ls = lessonsOf(s.slug);
                const d = ls.filter((l) => done.has(lessonKey(l))).length;
                const ids = new Set(testsOf(s.slug).map((t) => t.id));
                const sa = attempts.filter((a) => ids.has(a.testId));
                const sAvg = sa.length ? Math.round(sa.reduce((n, a) => n + a.percent, 0) / sa.length) : 0;
                return (
                  <div key={s.slug}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Link href={`/subjects/${s.slug}`} className={`flex items-center gap-2 font-bold ${s.text} hover:underline`}>
                        <span className="text-xl">{s.emoji}</span> {s.name}
                      </Link>
                      <span className="text-sm font-semibold text-slate-500">
                        сабак: {d}/{ls.length} · тест: {sa.length} · орточо: {sAvg}%
                      </span>
                    </div>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      <div>
                        <div className="mb-1 text-xs font-bold text-slate-400">Сабактар</div>
                        <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                          <div className={`h-full rounded-full ${s.solid}`} style={{ width: `${(d / ls.length) * 100}%` }} />
                        </div>
                      </div>
                      <div>
                        <div className="mb-1 text-xs font-bold text-slate-400">Тесттердин орточо жыйынтыгы</div>
                        <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                          <div className="h-full rounded-full bg-gold-500" style={{ width: `${sAvg}%` }} />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 card-shadow sm:p-8">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold text-ink-900">Акыркы аракеттер</h2>
              {totalSec > 0 && (
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500">
                  <Clock size={15} /> Жалпы: {formatDuration(totalSec)}
                </span>
              )}
            </div>
            {attempts.length === 0 ? (
              <div className="mt-8 rounded-3xl bg-slate-50 p-10 text-center">
                <Rocket className="mx-auto text-flag-500" size={40} />
                <p className="mt-4 text-lg font-semibold text-ink-900">Азырынча тест тапшыра элексиң</p>
                <p className="mt-1 text-slate-500">Биринчи тестти баштап, прогрессиңди көрө баштагыла!</p>
                <Link
                  href="/tests"
                  className="mt-6 inline-flex rounded-full bg-flag-500 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-flag-600"
                >
                  Тест тандоо
                </Link>
              </div>
            ) : (
              <ul className="mt-6 space-y-3">
                {attempts.slice(0, 12).map((a) => {
                  const t = getTest(a.testId);
                  return (
                    <li key={a.id}>
                      <Link
                        href={`/results/${a.id}`}
                        className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 p-4 transition hover:border-slate-300 hover:bg-slate-50"
                      >
                        <div className="min-w-0">
                          <div className="truncate font-bold text-ink-900">{t?.title ?? a.testId}</div>
                          <div className="text-sm text-slate-500">
                            {formatDate(a.createdAt)} · {formatDuration(a.durationSec)}
                          </div>
                        </div>
                        <div className="shrink-0 text-right">
                          <div
                            className={`font-display text-xl font-semibold ${
                              a.percent >= 70 ? "text-emerald-600" : a.percent >= 50 ? "text-amber-600" : "text-rose-600"
                            }`}
                          >
                            {a.percent}%
                          </div>
                          <div className="text-xs font-semibold text-slate-400">
                            {a.correct}/{a.total}
                          </div>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 card-shadow sm:p-8">
            <h2 className="font-display text-xl font-semibold text-ink-900">Профиль</h2>
            <p className="mb-6 mt-2 text-sm leading-6 text-slate-500">
              Катталуунун кереги жок — прогресс ушул браузерде сакталат. Атыңды жазсаң, рейтингде көрүнөсүң.
            </p>
            <ProfileForm initialName={profile?.displayName ?? ""} initialGrade={profile?.grade ?? null} />
          </div>
        </aside>
      </div>
    </>
  );
}
