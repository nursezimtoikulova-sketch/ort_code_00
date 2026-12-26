"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState, type ComponentProps } from "react";
import { Check, Loader2, PlayCircle } from "lucide-react";
import { TestRunner } from "./TestRunner";

type RunnerProps = ComponentProps<typeof TestRunner>;
type Part = { name: string; test: RunnerProps["test"]; theme: RunnerProps["theme"] };

/** started: учурдагы бөлүм башталганбы (таймер иштеп жатабы) */
type State = { run: string; idx: number; started: boolean };

function load(key: string, count: number): State {
  try {
    const s = JSON.parse(localStorage.getItem(key) ?? "null") as State | null;
    if (s && typeof s.run === "string" && Number.isInteger(s.idx) && s.idx >= 0 && s.idx < count) return s;
  } catch {
    /* бузулган сакталган абал: жаңыдан баштайбыз */
  }
  return { run: crypto.randomUUID(), idx: 0, started: false };
}

export function ExamRunner({ examId, title, parts }: { examId: string; title: string; parts: Part[] }) {
  const router = useRouter();
  const key = `ort:exam:${examId}`;
  const [state, setState] = useState<State | null>(null);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    // localStorage серверде жок, ошондуктан абал браузерде гана окулат
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState(load(key, parts.length));
  }, [key, parts.length]);

  const save = useCallback(
    (next: State) => {
      try {
        localStorage.setItem(key, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      setState(next);
    },
    [key],
  );

  const onDone = useCallback(() => {
    if (!state) return;
    if (state.idx + 1 < parts.length) {
      save({ ...state, idx: state.idx + 1, started: false });
      return;
    }
    setFinished(true);
    try {
      localStorage.removeItem(key);
    } catch {
      /* ignore */
    }
    router.push(`/exam/results/${state.run}`);
  }, [state, parts.length, save, key, router]);

  if (!state || finished) {
    return (
      <div className="fixed inset-0 z-50 grid place-items-center bg-paper">
        <div className="flex items-center gap-3 text-lg font-semibold text-slate-600">
          <Loader2 className="animate-spin" /> {finished ? "Жыйынтык эсептелүүдө…" : "Тест даярдалууда…"}
        </div>
      </div>
    );
  }

  const cur = parts[state.idx];

  if (state.started) {
    return (
      <TestRunner
        key={`${state.run}:${cur.test.id}`}
        test={cur.test}
        theme={cur.theme}
        exam={{ examId, run: state.run, onDone }}
      />
    );
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-paper">
      <div className="mx-auto flex min-h-full max-w-xl flex-col justify-center px-4 py-10">
        <div className="text-sm font-semibold text-slate-500">{title}</div>
        <h1 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink-900">
          {state.idx === 0 ? "Биринчи бөлүмгө даярсыңбы?" : "Бөлүм сакталды. Эс алып алсаң болот."}
        </h1>
        <ol className="mt-8 space-y-2">
          {parts.map((p, i) => {
            const done = i < state.idx;
            const active = i === state.idx;
            return (
              <li
                key={p.test.id}
                aria-current={active ? "step" : undefined}
                className={`flex items-center gap-4 rounded-2xl border px-4 py-3.5 ${
                  active ? "border-ink-900 bg-white" : "border-slate-200"
                } ${done ? "text-slate-500" : "text-ink-900"}`}
              >
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl text-sm font-bold ${
                    done
                      ? "bg-emerald-100 text-emerald-700"
                      : active
                        ? `${p.theme.solid} text-white`
                        : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {done ? <Check size={18} aria-label="Бүттү" /> : i + 1}
                </span>
                <span className="flex-1 font-semibold">{p.name}</span>
                <span className="shrink-0 text-sm text-slate-500">{p.test.durationMin} мүн</span>
              </li>
            );
          })}
        </ol>
        <button
          type="button"
          onClick={() => save({ ...state, started: true })}
          className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-flag-500 px-8 py-4 text-base font-bold text-white transition hover:bg-flag-600"
        >
          <PlayCircle size={22} /> {state.idx + 1}-бөлүмдү баштоо
        </button>
        <p className="mt-3 text-center text-sm text-slate-500">Таймер баскычты басканда иштей баштайт.</p>
        <Link
          href={`/exam/${examId}`}
          className="mt-5 text-center text-sm font-semibold text-slate-600 underline-offset-4 hover:underline"
        >
          Кийинчерээк улантуу
        </Link>
      </div>
    </div>
  );
}
