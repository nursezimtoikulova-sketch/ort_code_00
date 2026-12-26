"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { CheckCircle2, XCircle, PartyPopper, Loader2 } from "lucide-react";
import type { MiniQuiz } from "@/content/types";
import { RichText } from "./RichText";
import { LETTERS } from "@/content/helpers";

type Props = {
  subject: string;
  slug: string;
  quiz: MiniQuiz[];
  solid: string;
  soft: string;
  text: string;
  border: string;
  alreadyDone: boolean;
};

export function LessonQuiz({ subject, slug, quiz, solid, soft, text, border, alreadyDone }: Props) {
  const router = useRouter();
  const [picked, setPicked] = useState<Record<number, number>>({});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(alreadyDone);
  const [error, setError] = useState<string | null>(null);

  const answered = Object.keys(picked).length;
  const correct = quiz.reduce((n, q, i) => (picked[i] === q.answer ? n + 1 : n), 0);
  const score = Math.round((correct / quiz.length) * 100);
  const allDone = answered === quiz.length;

  async function complete(nextScore: number) {
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/lessons/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject, slug, quizScore: nextScore }),
      });
      if (!res.ok) throw new Error();
      setSaved(true);
      router.refresh();
    } catch {
      setError("Прогрессти сактоо мүмкүн болгон жок. Кайра аракет кыл.");
    } finally {
      setSaving(false);
    }
  }

  function choose(qi: number, oi: number) {
    if (picked[qi] !== undefined) return;
    const next = { ...picked, [qi]: oi };
    setPicked(next);
    if (Object.keys(next).length === quiz.length) {
      const c = quiz.reduce((n, q, i) => (next[i] === q.answer ? n + 1 : n), 0);
      void complete(Math.round((c / quiz.length) * 100));
    }
  }

  return (
    <section id="quiz" className="scroll-mt-28 rounded-[2rem] border border-slate-200 bg-white p-5 card-shadow-lg sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className={`text-xs font-extrabold uppercase tracking-[0.18em] ${text}`}>Өзүңдү сына</div>
          <h2 className="mt-1 font-display text-2xl font-semibold text-ink-900">Мини-тест</h2>
        </div>
        <div className={`rounded-full ${soft} px-4 py-2 text-sm font-bold ${text}`}>
          {answered} / {quiz.length}
        </div>
      </div>

      <div className="mt-6 space-y-6">
        {quiz.map((q, qi) => {
          const sel = picked[qi];
          const done = sel !== undefined;
          return (
            <div key={qi} className={`rounded-3xl border ${border} bg-white p-5 sm:p-6`}>
              <p className="text-[17px] font-semibold leading-8 text-ink-900">
                <span className={`mr-2 ${text}`}>{qi + 1}.</span>
                <RichText text={q.q} />
              </p>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {q.options.map((o, oi) => {
                  const isRight = oi === q.answer;
                  const isSel = sel === oi;
                  let cls = "border-slate-200 bg-white hover:border-slate-400 hover:bg-slate-50";
                  if (done && isRight) cls = "border-emerald-400 bg-emerald-50 text-emerald-900";
                  else if (done && isSel) cls = "border-rose-400 bg-rose-50 text-rose-900";
                  else if (done) cls = "border-slate-200 bg-white opacity-60";
                  return (
                    <button
                      key={oi}
                      type="button"
                      disabled={done}
                      onClick={() => choose(qi, oi)}
                      className={`flex items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left text-[16px] font-medium transition ${cls}`}
                    >
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-slate-100 text-sm font-extrabold text-slate-600">
                        {LETTERS[oi]}
                      </span>
                      <span className="flex-1">
                        <RichText text={o} />
                      </span>
                      {done && isRight && <CheckCircle2 className="shrink-0 text-emerald-600" size={20} />}
                      {done && isSel && !isRight && <XCircle className="shrink-0 text-rose-600" size={20} />}
                    </button>
                  );
                })}
              </div>
              {done && (
                <div
                  className={`mt-4 rounded-2xl px-4 py-3 text-[15px] leading-7 ${
                    sel === q.answer ? "bg-emerald-50 text-emerald-900" : "bg-rose-50 text-rose-900"
                  }`}
                >
                  <b>{sel === q.answer ? "Туура! " : "Туура эмес. "}</b>
                  <RichText text={q.why} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-ink-900 p-5 text-white sm:p-6">
        <div className="flex items-center gap-4">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gold-400 text-ink-900">
            <PartyPopper size={24} />
          </div>
          <div>
            <div className="text-lg font-bold">
              {allDone ? `Жыйынтык: ${correct} / ${quiz.length} (${score}%)` : "Бардык суроолорго жооп бер"}
            </div>
            <div className="text-sm text-white/60">
              {saved ? "Сабак бүткөн деп белгиленди ✓" : "Мини-тестти бүтүргөндө сабак автоматтык түрдө бүтөт"}
            </div>
          </div>
        </div>
        <button
          type="button"
          disabled={saving || saved}
          onClick={() => complete(allDone ? score : 0)}
          className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition disabled:cursor-not-allowed ${
            saved ? "bg-emerald-500 text-white" : `${solid} text-white hover:brightness-110`
          }`}
        >
          {saving && <Loader2 className="animate-spin" size={16} />}
          {saved ? "Сабак бүттү ✓" : "Сабакты бүттү деп белгилөө"}
        </button>
      </div>
      {error && <p className="mt-3 text-sm font-medium text-rose-600">{error}</p>}
    </section>
  );
}
