import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto grid min-h-[60vh] max-w-2xl place-items-center px-4 py-24 text-center">
      <div>
        <div className="font-display text-8xl font-semibold text-gradient-gold">404</div>
        <h1 className="mt-4 font-display text-3xl font-semibold text-ink-900">Бет табылган жок</h1>
        <p className="mt-3 text-lg text-slate-600">Издеген бетиң жок же көчүрүлгөн. Башкы бетке кайтып көрөлү.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="rounded-full bg-flag-500 px-7 py-3.5 text-sm font-bold text-white hover:bg-flag-600">
            Башкы бет
          </Link>
          <Link href="/tests" className="rounded-full bg-white px-7 py-3.5 text-sm font-bold text-ink-900 ring-1 ring-slate-200 hover:bg-slate-50">
            Тесттер
          </Link>
        </div>
      </div>
    </section>
  );
}
