"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  LayoutGrid,
  Loader2,
  Send,
  X,
} from "lucide-react";
import type { PublicTest } from "@/content/types";
import { LETTERS } from "@/content/helpers";
import { formatClock } from "@/lib/format";
import { RichText } from "./RichText";
import { CompareBox, PassageText } from "./QuestionView";

type Theme = {
  name: string;
  gradient: string;
  solid: string;
  soft: string;
  text: string;
  border: string;
};

type Saved = {
  startedAt: number;
  endAt: number;
  answers: Record<string, number>;
  flagged: Record<string, boolean>;
  idx: number;
};

/** Толук ЖРТнын ичинде иштегенде: бөлүм бүткөндө башкарууну ExamRunner алат */
type ExamContext = { examId: string; run: string; onDone: () => void };

export function TestRunner({ test, theme, exam }: { test: PublicTest; theme: Theme; exam?: ExamContext }) {
  const router = useRouter();
  const examId = exam?.examId;
  const examRun = exam?.run;
  const onDone = exam?.onDone;
  const storageKey = examRun ? `ort:run:${examRun}:${test.id}` : `ort:run:${test.id}`;
  const totalMs = test.durationMin * 60 * 1000;

  const flat = useMemo(() => {
    let n = 0;
    return test.sections.flatMap((sec, si) => sec.questions.map((q) => ({ q, si, n: ++n })));
  }, [test]);

  const [ready, setReady] = useState(false);
  const [startedAt, setStartedAt] = useState(0);
  const [endAt, setEndAt] = useState(0);
  const [now, setNow] = useState(0);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const submittedRef = useRef(false);
  const autoTriedRef = useRef(false);

  // Сакталган абалды калыбына келтирүү же жаңы тестти баштоо
  useEffect(() => {
    const t = Date.now();
    let saved: Saved | null = null;
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) saved = JSON.parse(raw) as Saved;
    } catch {
      saved = null;
    }
    if (saved && typeof saved.endAt === "number" && (examRun || saved.endAt + 5 * 60 * 1000 > t)) {
      // localStorage серверде жок, абал браузерде гана окулат
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStartedAt(saved.startedAt);
      setEndAt(saved.endAt);
      setAnswers(saved.answers ?? {});
      setFlagged(saved.flagged ?? {});
      setIdx(Math.min(Math.max(saved.idx ?? 0, 0), flat.length - 1));
    } else {
      setStartedAt(t);
      setEndAt(t + totalMs);
    }
    setNow(t);
    setReady(true);
  }, [storageKey, totalMs, flat.length, examRun]);

  // Ар бир өзгөрүүдө сактоо
  useEffect(() => {
    if (!ready || submittedRef.current) return;
    try {
      const data: Saved = { startedAt, endAt, answers, flagged, idx };
      localStorage.setItem(storageKey, JSON.stringify(data));
    } catch {
      /* ignore */
    }
  }, [ready, startedAt, endAt, answers, flagged, idx, storageKey]);

  // Таймер
  useEffect(() => {
    if (!ready) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [ready]);

  const remaining = ready ? Math.max(0, Math.ceil((endAt - now) / 1000)) : test.durationMin * 60;

  const submit = useCallback(async () => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    setSubmitting(true);
    setError(null);
    const durationSec = Math.min(
      test.durationMin * 60,
      Math.max(0, Math.round((Date.now() - startedAt) / 1000)),
    );
    try {
      const res = await fetch("/api/attempts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ testId: test.id, answers, durationSec, examId, examRun }),
      });
      if (!res.ok) throw new Error("bad");
      const data = (await res.json()) as { id: string };
      try {
        localStorage.removeItem(storageKey);
      } catch {
        /* ignore */
      }
      if (onDone) onDone();
      else router.push(`/results/${data.id}`);
    } catch {
      submittedRef.current = false;
      setSubmitting(false);
      setError("Жыйынтыкты жөнөтүү мүмкүн болгон жок. Интернетти текшерип, кайра аракет кыл.");
    }
  }, [answers, router, startedAt, storageKey, test.durationMin, test.id, examId, examRun, onDone]);

  // Убакыт бүткөндө автоматтык тапшыруу
  useEffect(() => {
    if (ready && remaining === 0 && !autoTriedRef.current) {
      autoTriedRef.current = true;
      void submit();
    }
  }, [ready, remaining, submit]);

  const cur = flat[idx];
  const section = test.sections[cur.si];
  const answeredCount = Object.keys(answers).length;
  const flaggedCount = Object.values(flagged).filter(Boolean).length;

  const select = useCallback(
    (oi: number) => {
      const id = flat[idx].q.id;
      setAnswers((prev) => {
        const next = { ...prev };
        if (next[id] === oi) delete next[id];
        else next[id] = oi;
        return next;
      });
    },
    [flat, idx],
  );

  const toggleFlag = useCallback(() => {
    const id = flat[idx].q.id;
    setFlagged((prev) => ({ ...prev, [id]: !prev[id] }));
  }, [flat, idx]);

  const go = useCallback(
    (to: number) => setIdx(Math.min(Math.max(to, 0), flat.length - 1)),
    [flat.length],
  );

  useEffect(() => {
    if (!ready) return;
    const onKey = (e: KeyboardEvent) => {
      if (confirmOpen || submitting) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "ArrowRight") go(idx + 1);
      else if (e.key === "ArrowLeft") go(idx - 1);
      else if (/^[1-5]$/.test(e.key)) {
        const oi = Number(e.key) - 1;
        if (oi < flat[idx].q.options.length) select(oi);
      } else if (e.key.toLowerCase() === "f") toggleFlag();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [ready, confirmOpen, submitting, idx, flat, go, select, toggleFlag]);

  if (!ready) {
    return (
      <div className="fixed inset-0 z-50 grid place-items-center bg-paper">
        <div className="flex items-center gap-3 text-lg font-semibold text-slate-600">
          <Loader2 className="animate-spin" /> Тест даярдалууда…
        </div>
      </div>
    );
  }

  const lowTime = remaining <= 300;
  const progress = Math.round((answeredCount / flat.length) * 100);

  const navPanel = (
    <div className="space-y-5">
      {test.sections.map((sec, si) => (
        <div key={si}>
          <div className="mb-2 line-clamp-2 text-xs font-bold uppercase tracking-wider text-slate-400">
            {sec.title}
          </div>
          <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-8 lg:grid-cols-6">
            {flat
              .filter((f) => f.si === si)
              .map((f) => {
                const i = f.n - 1;
                const answered = answers[f.q.id] !== undefined;
                const isCur = i === idx;
                const fl = flagged[f.q.id];
                return (
                  <button
                    key={f.q.id}
                    type="button"
                    onClick={() => {
                      go(i);
                      setNavOpen(false);
                    }}
                    className={`relative grid aspect-square place-items-center rounded-xl text-sm font-bold transition ${
                      isCur
                        ? "bg-ink-900 text-white ring-2 ring-ink-900 ring-offset-2"
                        : answered
                          ? `${theme.solid} text-white`
                          : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
                    }`}
                    aria-label={`${f.n}-суроо${answered ? ", жооп берилген" : ""}${fl ? ", белгиленген" : ""}`}
                  >
                    {f.n}
                    {fl && (
                      <span className="absolute -right-1 -top-1 grid h-4 w-4 place-items-center rounded-full bg-amber-400 text-white">
                        <Flag size={9} />
                      </span>
                    )}
                  </button>
                );
              })}
          </div>
        </div>
      ))}
      <div className="flex flex-wrap gap-x-4 gap-y-2 border-t border-slate-100 pt-4 text-xs font-semibold text-slate-500">
        <span className="inline-flex items-center gap-1.5">
          <span className={`h-3 w-3 rounded ${theme.solid}`} /> Жооп берилген
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded bg-white ring-1 ring-slate-300" /> Бош
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full bg-amber-400" /> Белгиленген
        </span>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-paper">
      {/* Top bar */}
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href={examId ? `/exam/${examId}` : `/tests/${test.id}`}
              onClick={(e) => {
                if (!window.confirm("Тесттен чыгасыңбы? Жооптору сакталат, бирок таймер токтобойт.")) {
                  e.preventDefault();
                }
              }}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200"
              aria-label="Чыгуу"
            >
              <X size={18} />
            </Link>
            <div className="min-w-0">
              <div className={`text-[11px] font-extrabold uppercase tracking-widest ${theme.text}`}>
                {theme.name}
              </div>
              <div className="truncate text-sm font-bold text-ink-900 sm:text-base">{test.title}</div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden w-40 sm:block">
              <div className="flex justify-between text-[11px] font-bold text-slate-500">
                <span>
                  {answeredCount}/{flat.length}
                </span>
                <span>{progress}%</span>
              </div>
              <div className="mt-1 h-2 overflow-hidden rounded-full bg-slate-100">
                <div className={`h-full rounded-full ${theme.solid} transition-all`} style={{ width: `${progress}%` }} />
              </div>
            </div>
            <div
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-base font-bold tabular-nums ${
                lowTime ? "animate-pulse-soft bg-rose-100 text-rose-700" : "bg-ink-900 text-white"
              }`}
              role="timer"
              aria-label="Калган убакыт"
            >
              <Clock size={16} /> {formatClock(remaining)}
            </div>
            <button
              type="button"
              onClick={() => setNavOpen(true)}
              className="grid h-10 w-10 place-items-center rounded-full bg-slate-100 text-slate-700 lg:hidden"
              aria-label="Суроолордун тизмеси"
            >
              <LayoutGrid size={18} />
            </button>
            <button
              type="button"
              onClick={() => setConfirmOpen(true)}
              className="hidden items-center gap-2 rounded-full bg-flag-500 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-flag-600 sm:inline-flex"
            >
              <Send size={15} /> Аяктоо
            </button>
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="flex-1 overflow-y-auto overscroll-contain scroll-thin">
        <div className="mx-auto grid max-w-7xl gap-6 px-3 py-5 sm:px-6 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="min-w-0">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className={`grid h-11 min-w-11 place-items-center rounded-2xl ${theme.solid} px-3 text-lg font-extrabold text-white`}>
                  {cur.n}
                </span>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    {cur.n} / {flat.length}
                  </div>
                  <div className="text-sm font-bold text-ink-900">{section.title}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={toggleFlag}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition ${
                  flagged[cur.q.id]
                    ? "bg-amber-400 text-white"
                    : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
                }`}
              >
                <Flag size={15} /> {flagged[cur.q.id] ? "Белгиленген" : "Кийин кайтуу"}
              </button>
            </div>

            {section.instruction && cur.q.id === section.questions[0].id && (
              <div className={`mb-4 rounded-2xl ${theme.soft} px-5 py-3 text-sm font-medium leading-6 ${theme.text}`}>
                <b>Тапшырма: </b>
                {section.instruction}
              </div>
            )}

            <div className={section.passage ? "grid items-start gap-5 xl:grid-cols-2" : "mx-auto max-w-3xl"}>
              {section.passage && (
                <article className="rounded-3xl border border-slate-200 bg-white p-5 card-shadow sm:p-7 xl:sticky xl:top-0 xl:max-h-[calc(100vh-14rem)] xl:overflow-y-auto scroll-thin">
                  <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-emerald-600">Текст</div>
                  <h3 className="mt-1 font-display text-lg font-semibold leading-snug text-ink-900">
                    {section.passage.title}
                  </h3>
                  <div className="mt-4">
                    <PassageText text={section.passage.text} />
                  </div>
                </article>
              )}

              <div className="rounded-3xl border border-slate-200 bg-white p-5 card-shadow sm:p-8">
                <p className="text-lg font-semibold leading-8 text-ink-900 sm:text-xl sm:leading-9">
                  <RichText text={cur.q.text} />
                </p>
                {cur.q.compare && (
                  <div className="mt-5">
                    <CompareBox a={cur.q.compare.a} b={cur.q.compare.b} />
                  </div>
                )}
                <div className="mt-6 grid gap-3">
                  {cur.q.options.map((o, oi) => {
                    const sel = answers[cur.q.id] === oi;
                    return (
                      <button
                        key={oi}
                        type="button"
                        onClick={() => select(oi)}
                        aria-pressed={sel}
                        className={`group flex items-center gap-4 rounded-2xl border-2 px-4 py-3.5 text-left text-[16px] font-medium transition sm:px-5 sm:text-[17px] ${
                          sel
                            ? `${theme.border} ${theme.soft} text-ink-900 shadow-md`
                            : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                        }`}
                      >
                        <span
                          className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-extrabold transition ${
                            sel ? `${theme.solid} text-white` : "bg-slate-100 text-slate-500 group-hover:bg-slate-200"
                          }`}
                        >
                          {LETTERS[oi]}
                        </span>
                        <span className="flex-1 leading-7">
                          <RichText text={o} />
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-5 hidden text-xs text-slate-400 sm:block">
                  Кыска жолдор: ← → суроолор арасында, 1–{cur.q.options.length} — жооп тандоо, F — белгилөө
                </p>
              </div>
            </div>
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-0 max-h-[calc(100vh-9rem)] overflow-y-auto rounded-3xl border border-slate-200 bg-white p-5 card-shadow scroll-thin">
              <div className="mb-4 text-sm font-extrabold text-ink-900">Суроолор</div>
              {navPanel}
            </div>
          </aside>
        </div>
      </div>

      {/* Bottom bar */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-3 py-3 sm:px-6">
          <button
            type="button"
            onClick={() => go(idx - 1)}
            disabled={idx === 0}
            className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-5 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-200 disabled:opacity-40"
          >
            <ChevronLeft size={18} /> <span className="hidden sm:inline">Мурунку</span>
          </button>
          <div className="text-center text-xs font-semibold text-slate-500">
            <span className="hidden sm:inline">Жооп берилген: </span>
            <b className="text-ink-900">{answeredCount}</b> / {flat.length}
            {flaggedCount > 0 && <span className="ml-2 text-amber-600">⚑ {flaggedCount}</span>}
          </div>
          {idx < flat.length - 1 ? (
            <button
              type="button"
              onClick={() => go(idx + 1)}
              className={`inline-flex items-center gap-2 rounded-full ${theme.solid} px-6 py-3 text-sm font-bold text-white transition hover:brightness-110`}
            >
              <span className="hidden sm:inline">Кийинки</span> <ChevronRight size={18} />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-flag-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-flag-600"
            >
              <Send size={16} /> Аяктоо
            </button>
          )}
        </div>
      </footer>

      {/* Mobile navigator */}
      {navOpen && (
        <div className="fixed inset-0 z-[60] flex items-end bg-ink-950/60 backdrop-blur-sm lg:hidden" onClick={() => setNavOpen(false)}>
          <div
            className="max-h-[80vh] w-full overflow-y-auto rounded-t-[2rem] bg-white p-6 scroll-thin"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="font-display text-lg font-semibold text-ink-900">Суроолор</div>
              <button type="button" onClick={() => setNavOpen(false)} className="grid h-9 w-9 place-items-center rounded-full bg-slate-100">
                <X size={16} />
              </button>
            </div>
            {navPanel}
            <button
              type="button"
              onClick={() => {
                setNavOpen(false);
                setConfirmOpen(true);
              }}
              className="mt-6 w-full rounded-full bg-flag-500 py-3.5 text-sm font-bold text-white"
            >
              Тестти аяктоо
            </button>
          </div>
        </div>
      )}

      {/* Confirm modal */}
      {(confirmOpen || error) && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-ink-950/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-[2rem] bg-white p-7 card-shadow-lg">
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-amber-100 text-amber-600">
              <AlertTriangle size={28} />
            </div>
            <h3 className="mt-5 font-display text-xl font-semibold text-ink-900">{exam ? "Бөлүмдү аяктайсыңбы?" : "Тестти аяктайсыңбы?"}</h3>
            {exam && (
              <p className="mt-2 text-sm leading-6 text-slate-500">Кийинки бөлүмгө өткөндөн кийин бул бөлүмгө кайтууга болбойт.</p>
            )}
            <div className="mt-4 space-y-2 text-[15px] text-slate-600">
              <div className="flex justify-between rounded-xl bg-slate-50 px-4 py-2.5">
                <span>Жооп берилген</span>
                <b className="text-ink-900">
                  {answeredCount} / {flat.length}
                </b>
              </div>
              {flat.length - answeredCount > 0 && (
                <div className="flex justify-between rounded-xl bg-rose-50 px-4 py-2.5 text-rose-700">
                  <span>Жооп берилбеген</span>
                  <b>{flat.length - answeredCount}</b>
                </div>
              )}
              {flaggedCount > 0 && (
                <div className="flex justify-between rounded-xl bg-amber-50 px-4 py-2.5 text-amber-700">
                  <span>Белгиленген</span>
                  <b>{flaggedCount}</b>
                </div>
              )}
              <div className="flex justify-between rounded-xl bg-slate-50 px-4 py-2.5">
                <span>Калган убакыт</span>
                <b className="font-mono text-ink-900">{formatClock(remaining)}</b>
              </div>
            </div>
            {error && <p className="mt-4 rounded-xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">{error}</p>}
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                disabled={submitting}
                onClick={() => {
                  setConfirmOpen(false);
                  setError(null);
                }}
                className="rounded-full bg-slate-100 px-5 py-3.5 text-sm font-bold text-slate-700 transition hover:bg-slate-200 disabled:opacity-50"
              >
                Текшерүүгө кайтуу
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={() => void submit()}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-flag-500 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-flag-600 disabled:opacity-60"
              >
                {submitting ? <Loader2 className="animate-spin" size={16} /> : <Send size={16} />}
                {error ? "Кайра жөнөтүү" : "Аяктоо"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
