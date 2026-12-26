"use client";

import { useState } from "react";
import { CheckCircle2, ChevronDown, CircleSlash, XCircle } from "lucide-react";
import { LETTERS } from "@/content/helpers";
import { RichText } from "./RichText";
import { CompareBox, PassageText } from "./QuestionView";

export type ReviewItem = {
  n: number;
  text: string;
  options: string[];
  compare?: { a: string; b: string };
  answer: number;
  explanation: string;
  picked: number | null;
};

export type ReviewSection = {
  title: string;
  passage?: { title: string; text: string };
  items: ReviewItem[];
};

type Filter = "all" | "wrong" | "skipped" | "right";

export function ReviewList({ sections }: { sections: ReviewSection[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<Record<number, boolean>>({});

  const all = sections.flatMap((s) => s.items);
  const counts = {
    all: all.length,
    wrong: all.filter((i) => i.picked !== null && i.picked !== i.answer).length,
    skipped: all.filter((i) => i.picked === null).length,
    right: all.filter((i) => i.picked === i.answer).length,
  };

  const match = (i: ReviewItem) =>
    filter === "all" ||
    (filter === "wrong" && i.picked !== null && i.picked !== i.answer) ||
    (filter === "skipped" && i.picked === null) ||
    (filter === "right" && i.picked === i.answer);

  const tabs: { key: Filter; label: string }[] = [
    { key: "all", label: "Бардыгы" },
    { key: "wrong", label: "Туура эмес" },
    { key: "skipped", label: "Жооп берилбеген" },
    { key: "right", label: "Туура" },
  ];

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist">
        {tabs.map((t) => (
          <button
            key={t.key}
            role="tab"
            aria-selected={filter === t.key}
            type="button"
            onClick={() => setFilter(t.key)}
            className={`rounded-full px-4 py-2 text-sm font-bold transition ${
              filter === t.key
                ? "bg-ink-900 text-white"
                : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
            }`}
          >
            {t.label} <span className="opacity-60">({counts[t.key]})</span>
          </button>
        ))}
      </div>

      <div className="mt-8 space-y-10">
        {sections.map((sec, si) => {
          const items = sec.items.filter(match);
          if (items.length === 0) return null;
          return (
            <div key={si}>
              <h3 className="mb-4 text-sm font-extrabold uppercase tracking-[0.16em] text-slate-500">
                {sec.title}
              </h3>
              {sec.passage && (
                <details className="mb-5 rounded-3xl border border-emerald-200 bg-emerald-50/60 p-5">
                  <summary className="flex cursor-pointer items-center justify-between gap-3 font-semibold text-emerald-900">
                    <span>📄 Текст: {sec.passage.title}</span>
                    <ChevronDown size={18} />
                  </summary>
                  <div className="mt-4">
                    <PassageText text={sec.passage.text} />
                  </div>
                </details>
              )}
              <div className="space-y-5">
                {items.map((it) => {
                  const status =
                    it.picked === null ? "skipped" : it.picked === it.answer ? "right" : "wrong";
                  const isOpen = open[it.n] ?? status !== "right";
                  return (
                    <article
                      key={it.n}
                      className={`rounded-3xl border bg-white p-5 card-shadow sm:p-7 ${
                        status === "right"
                          ? "border-emerald-200"
                          : status === "wrong"
                            ? "border-rose-200"
                            : "border-amber-200"
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <span
                          className={`grid h-10 min-w-10 place-items-center rounded-xl px-2 text-base font-extrabold text-white ${
                            status === "right" ? "bg-emerald-500" : status === "wrong" ? "bg-rose-500" : "bg-amber-500"
                          }`}
                        >
                          {it.n}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-[17px] font-semibold leading-8 text-ink-900">
                            <RichText text={it.text} />
                          </p>
                          {it.compare && (
                            <div className="mt-4">
                              <CompareBox a={it.compare.a} b={it.compare.b} />
                            </div>
                          )}
                        </div>
                        <span className="hidden shrink-0 sm:block">
                          {status === "right" && <CheckCircle2 className="text-emerald-500" />}
                          {status === "wrong" && <XCircle className="text-rose-500" />}
                          {status === "skipped" && <CircleSlash className="text-amber-500" />}
                        </span>
                      </div>

                      <div className="mt-5 grid gap-2.5">
                        {it.options.map((o, oi) => {
                          const isRight = oi === it.answer;
                          const isPicked = it.picked === oi;
                          let cls = "border-slate-200 bg-white text-slate-600";
                          if (isRight) cls = "border-emerald-400 bg-emerald-50 text-emerald-900";
                          else if (isPicked) cls = "border-rose-400 bg-rose-50 text-rose-900";
                          return (
                            <div
                              key={oi}
                              className={`flex items-center gap-3 rounded-2xl border-2 px-4 py-3 text-[16px] font-medium ${cls}`}
                            >
                              <span
                                className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-extrabold ${
                                  isRight
                                    ? "bg-emerald-500 text-white"
                                    : isPicked
                                      ? "bg-rose-500 text-white"
                                      : "bg-slate-100 text-slate-500"
                                }`}
                              >
                                {LETTERS[oi]}
                              </span>
                              <span className="flex-1 leading-7">
                                <RichText text={o} />
                              </span>
                              {isRight && <span className="text-xs font-bold uppercase text-emerald-700">Туура жооп</span>}
                              {isPicked && !isRight && (
                                <span className="text-xs font-bold uppercase text-rose-700">Сенин жообуң</span>
                              )}
                            </div>
                          );
                        })}
                      </div>

                      {status === "skipped" && (
                        <p className="mt-3 text-sm font-semibold text-amber-700">Бул суроого жооп берилген жок.</p>
                      )}

                      <button
                        type="button"
                        onClick={() => setOpen((p) => ({ ...p, [it.n]: !isOpen }))}
                        className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-indigo-700 hover:text-indigo-900"
                      >
                        <ChevronDown size={16} className={`transition ${isOpen ? "rotate-180" : ""}`} />
                        {isOpen ? "Түшүндүрмөнү жашыруу" : "Түшүндүрмөнү көрсөтүү"}
                      </button>
                      {isOpen && (
                        <div className="mt-3 rounded-2xl bg-indigo-50 px-5 py-4 text-[16px] leading-8 text-indigo-950">
                          <b>💡 Түшүндүрмө: </b>
                          <RichText text={it.explanation} />
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
