import { RichText } from "./RichText";

export function CompareBox({ a, b }: { a: string; b: string }) {
  return (
    <div className="grid grid-cols-2 overflow-hidden rounded-2xl border-2 border-slate-200 bg-white text-center">
      <div className="border-r-2 border-slate-200 p-4 sm:p-5">
        <div className="text-xs font-extrabold uppercase tracking-widest text-indigo-600">
          А чоңдугу
        </div>
        <div className="mt-2 text-xl font-semibold text-ink-900 sm:text-2xl">
          <RichText text={a} />
        </div>
      </div>
      <div className="p-4 sm:p-5">
        <div className="text-xs font-extrabold uppercase tracking-widest text-rose-600">
          Б чоңдугу
        </div>
        <div className="mt-2 text-xl font-semibold text-ink-900 sm:text-2xl">
          <RichText text={b} />
        </div>
      </div>
    </div>
  );
}

export function PassageText({ text }: { text: string }) {
  return (
    <div className="space-y-4 text-[16px] leading-8 text-slate-800">
      {text.split("\n\n").map((para, i) => (
        <p key={i} className="indent-6">
          {para}
        </p>
      ))}
    </div>
  );
}

export function PassageCard({
  title,
  text,
  className = "",
}: {
  title: string;
  text: string;
  className?: string;
}) {
  return (
    <article className={`rounded-3xl border border-slate-200 bg-white p-6 card-shadow sm:p-8 ${className}`}>
      <div className="mb-1 text-[11px] font-extrabold uppercase tracking-[0.18em] text-emerald-600">
        Текст
      </div>
      <h3 className="font-display text-lg font-semibold leading-snug text-ink-900 sm:text-xl">
        {title}
      </h3>
      <div className="mt-5">
        <PassageText text={text} />
      </div>
    </article>
  );
}
