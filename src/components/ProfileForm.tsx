"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Check, Loader2 } from "lucide-react";

export function ProfileForm({
  initialName,
  initialGrade,
}: {
  initialName: string;
  initialGrade: number | null;
}) {
  const router = useRouter();
  const [name, setName] = useState(initialName);
  const [grade, setGrade] = useState<number | null>(initialGrade);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSaved(false);
    try {
      const res = await fetch("/api/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ displayName: name, grade }),
      });
      if (!res.ok) throw new Error();
      setSaved(true);
      router.refresh();
    } catch {
      setError("Сактоо мүмкүн болгон жок. Кайра аракет кыл.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div>
        <label htmlFor="name" className="text-sm font-bold text-ink-900">
          Атың (рейтингде көрүнөт)
        </label>
        <input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={40}
          placeholder="Мисалы: Айжан"
          className="mt-2 w-full rounded-2xl border-2 border-slate-200 bg-white px-4 py-3 text-base font-medium outline-none transition focus:border-indigo-500"
        />
      </div>
      <div>
        <div className="text-sm font-bold text-ink-900">Класс</div>
        <div className="mt-2 flex gap-2">
          {[9, 10, 11].map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGrade(grade === g ? null : g)}
              className={`flex-1 rounded-2xl border-2 py-3 text-sm font-bold transition ${
                grade === g
                  ? "border-ink-900 bg-ink-900 text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
              }`}
            >
              {g}-класс
            </button>
          ))}
        </div>
      </div>
      <button
        type="submit"
        disabled={saving}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-flag-500 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-flag-600 disabled:opacity-60"
      >
        {saving ? <Loader2 size={16} className="animate-spin" /> : saved ? <Check size={16} /> : null}
        {saved ? "Сакталды" : "Сактоо"}
      </button>
      {error && <p className="text-sm font-medium text-rose-600">{error}</p>}
    </form>
  );
}
