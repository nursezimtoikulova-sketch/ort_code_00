"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, CheckCircle2, RefreshCw, XCircle } from "lucide-react";
import type { Question } from "@/content/types";
import { LETTERS } from "@/content/helpers";
import { RichText } from "./RichText";
import { CompareBox, PassageText } from "./QuestionView";

type Item = {
  question: Question;
  passage?: { title: string; text: string };
  sectionTitle: string;
  testTitle: string;
};

type Theme = { solid: string; soft: string; text: string; border: string; name: string; slug: string };

export function PracticeRunner({ items, theme }: { items: Item[]; theme: Theme }) {
  const router = useRouter();
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<Record<number, number>>({});
  const finished = idx >= items.length;
  const correct = items.reduce((n, it, i) => (picked[i] === it.question.answer ? n + 1 : n), 0);

  if (finished) {
    const pct = Math.round((correct / items.length) * 100);
    return (
      <div className="mx-auto max-w-xl rounded-[2rem] border border-slate-200 bg-white p-8 text-center card-shadow-lg sm:p-12">
        <div className="text-6xl">{pct >= 80 ? "🏆" : pct >= 50 ? "👍" : "💪"}</div>
        <h2 className="mt-4 font-display text-3xl font-semibold text-ink-900">
          {correct} / {items.length}
        </h2>
        <p className="mt-2 text-lg text-slate-600">
          {pct >= 80
            ? "Эң сонун жыйынтык!"
            : pct >= 50
              ? "Жакшы! Дагы бир аз машыгуу керек."
              : "Эч нерсе эмес, машыгуу — ийгиликтин ачкычы."}
        </p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => router.refresh()}
            className={`inline-flex items-center justify-center gap-2 rounded-full ${theme.solid} px-6 py-3.5 text-sm font-bold text-white transition hover:brightness-110`}
          >
            <RefreshCw size={16} /> Жаңы топтом
          </button>
          <Link
            href={`/subjects/${theme.slug}`}
            className="inline-flex items-center justify-center rounded-full bg-slate-100 px-6 py-3.5 text-sm font-bold text-slate-700 transition hover:bg-slate-200"
          >
            Предметке кайтуу
          </Link>
        </div>
      </div>
    );
  }

  const it = items[idx];
  const q = it.question;
  const sel = picked[idx];
  const done = sel !== undefined;

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div className="text-sm font-bold text-slate-500">
          Суроо {idx + 1} / {items.length}
        </div>
        <div className="h-2.5 w-48 overflow-hidden rounded-full bg-slate-200">
          <div className={`h-full rounded-full ${theme.solid} transition-all`} style={{ width: `${((idx + (done ? 1 : 0)) / items.length) * 100}%` }} />
        </div>
      </div>

      {it.passage && (
        <details open className="mb-5 rounded-3xl border border-emerald-200 bg-emerald-50/60 p-5">
          <summary className="cursor-pointer font-semibold text-emerald-900">📄 {it.passage.title}</summary>
          <div className="mt-4 max-h-80 overflow-y-auto pr-2 scroll-thin">
            <PassageText text={it.passage.text} />
          </div>
        </details>
      )}

      <div className="rounded-[2rem] border border-slate-200 bg-white p-6 card-shadow-lg sm:p-9">
        <div className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">{it.testTitle}</div>
        <p className="text-xl font-semibold leading-9 text-ink-900">
          <RichText text={q.text} />
        </p>
        {q.compare && (
          <div className="mt-5">
            <CompareBox a={q.compare.a} b={q.compare.b} />
          </div>
        )}
        <div className="mt-6 grid gap-3">
          {q.options.map((o, oi) => {
            const right = oi === q.answer;
            const isSel = sel === oi;
            let cls = "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50";
            if (done && right) cls = "border-emerald-400 bg-emerald-50";
            else if (done && isSel) cls = "border-rose-400 bg-rose-50";
            else if (done) cls = "border-slate-200 bg-white opacity-60";
            return (
              <button
                key={oi}
                type="button"
                disabled={done}
                onClick={() => setPicked((p) => ({ ...p, [idx]: oi }))}
                className={`flex items-center gap-4 rounded-2xl border-2 px-5 py-3.5 text-left text-[17px] font-medium transition ${cls}`}
              >
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-extrabold ${
                    done && right ? "bg-emerald-500 text-white" : done && isSel ? "bg-rose-500 text-white" : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {LETTERS[oi]}
                </span>
                <span className="flex-1 leading-7">
                  <RichText text={o} />
                </span>
                {done && right && <CheckCircle2 className="text-emerald-600" size={22} />}
                {done && isSel && !right && <XCircle className="text-rose-600" size={22} />}
              </button>
            );
          })}
        </div>

        {done && (
          <div className={`mt-6 rounded-2xl px-5 py-4 text-[16px] leading-8 ${sel === q.answer ? "bg-emerald-50 text-emerald-950" : "bg-indigo-50 text-indigo-950"}`}>
            <b>{sel === q.answer ? "🎉 Туура! " : "💡 Түшүндүрмө: "}</b>
            <RichText text={q.explanation} />
          </div>
        )}

        <div className="mt-7 flex justify-end">
          <button
            type="button"
            disabled={!done}
            onClick={() => setIdx((i) => i + 1)}
            className={`inline-flex items-center gap-2 rounded-full ${theme.solid} px-7 py-3.5 text-sm font-bold text-white transition hover:brightness-110 disabled:opacity-40`}
          >
            {idx === items.length - 1 ? "Жыйынтык" : "Кийинки"} <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
