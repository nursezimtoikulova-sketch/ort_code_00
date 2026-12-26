import type { Metadata } from "next";
import Link from "next/link";
import { Crown, Medal, Trophy } from "lucide-react";
import { getLeaderboard } from "@/lib/queries";
import { getPid } from "@/lib/profile";

export const metadata: Metadata = { title: "Рейтинг" };
export const dynamic = "force-dynamic";

export default async function LeaderboardPage() {
  const rows = await getLeaderboard(await getPid(), 30);

  return (
    <>
      <section className="relative overflow-hidden bg-ink-900 text-white">
        <div className="ornament absolute inset-0" aria-hidden="true" />
        <div className="absolute left-1/2 top-0 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-gold-500/25 blur-[110px]" aria-hidden="true" />
        <div className="relative mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-gold-400 text-ink-900">
            <Trophy size={32} />
          </div>
          <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight sm:text-5xl">Мыкты окуучулар</h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/70">
            Упай ар бир тесттин мыкты жыйынтыгынын (%) суммасынан түзүлөт. Көбүрөөк ар башка тест — жогору орун!
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        {rows.length === 0 ? (
          <div className="rounded-[2rem] border border-slate-200 bg-white p-12 text-center card-shadow">
            <Medal className="mx-auto text-gold-500" size={48} />
            <p className="mt-4 text-xl font-semibold text-ink-900">Рейтинг азырынча бош</p>
            <p className="mt-2 text-slate-500">Биринчи тестти тапшырып, тизмени ачкан сен бол!</p>
            <Link
              href="/tests"
              className="mt-6 inline-flex rounded-full bg-flag-500 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-flag-600"
            >
              Тест баштоо
            </Link>
          </div>
        ) : (
          <>
            <div className="grid items-end gap-4 sm:grid-cols-3">
              {[rows[1], rows[0], rows[2]].map((r, i) => {
                if (!r) return <div key={i} />;
                const place = i === 1 ? 1 : i === 0 ? 2 : 3;
                const h = place === 1 ? "sm:py-12" : place === 2 ? "sm:py-8" : "sm:py-6";
                const colors =
                  place === 1
                    ? "from-gold-400 to-amber-500 text-ink-900"
                    : place === 2
                      ? "from-slate-200 to-slate-300 text-ink-900"
                      : "from-orange-300 to-orange-400 text-ink-900";
                return (
                  <div
                    key={r.key}
                    className={`rounded-[2rem] bg-gradient-to-br ${colors} ${h} p-6 text-center shadow-xl ${
                      r.isMe ? "ring-4 ring-flag-500" : ""
                    }`}
                  >
                    {place === 1 ? <Crown className="mx-auto" size={30} /> : <Medal className="mx-auto" size={26} />}
                    <div className="mt-2 font-display text-3xl font-semibold">{place}</div>
                    <div className="mt-2 truncate font-bold">{r.name ?? `Окуучу #${r.key.slice(0, 4)}`}</div>
                    <div className="mt-1 text-sm font-semibold opacity-70">
                      {r.points} упай · {r.tests} тест
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 overflow-hidden rounded-[2rem] border border-slate-200 bg-white card-shadow">
              <div className="grid grid-cols-[3rem_1fr_5rem_5rem_5rem] gap-2 border-b border-slate-100 bg-slate-50 px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-slate-400">
                <span>#</span>
                <span>Окуучу</span>
                <span className="text-right">Тест</span>
                <span className="text-right">Орточо</span>
                <span className="text-right">Упай</span>
              </div>
              {rows.map((r, i) => (
                <div
                  key={r.key}
                  className={`grid grid-cols-[3rem_1fr_5rem_5rem_5rem] items-center gap-2 border-b border-slate-100 px-5 py-4 last:border-0 ${
                    r.isMe ? "bg-flag-500/5" : ""
                  }`}
                >
                  <span className="font-display text-lg font-semibold text-slate-400">{i + 1}</span>
                  <span className="min-w-0 truncate font-bold text-ink-900">
                    {r.name ?? `Окуучу #${r.key.slice(0, 4)}`}
                    {r.grade && <span className="ml-2 text-xs font-semibold text-slate-400">{r.grade}-класс</span>}
                    {r.isMe && (
                      <span className="ml-2 rounded-full bg-flag-500 px-2 py-0.5 text-[10px] font-bold text-white">
                        сен
                      </span>
                    )}
                  </span>
                  <span className="text-right font-semibold text-slate-600">{r.tests}</span>
                  <span className="text-right font-semibold text-slate-600">{r.avg}%</span>
                  <span className="text-right font-display font-semibold text-ink-900">{r.points}</span>
                </div>
              ))}
            </div>
            <p className="mt-5 text-center text-sm text-slate-500">
              Атыңды өзгөртүү үчүн{" "}
              <Link href="/progress" className="font-bold text-flag-600 hover:underline">
                «Менин жолум»
              </Link>{" "}
              бетине кир.
            </p>
          </>
        )}
      </div>
    </>
  );
}
