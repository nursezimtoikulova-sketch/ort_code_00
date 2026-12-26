"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Sparkles } from "lucide-react";
import { Logo } from "./Logo";

const links = [
  { href: "/subjects/math", label: "Математика" },
  { href: "/subjects/reading", label: "Окуп түшүнүү" },
  { href: "/subjects/kyrgyz", label: "Кыргыз тили" },
  { href: "/tests", label: "Тесттер" },
  { href: "/exam", label: "Толук ЖРТ" },
  { href: "/formulas", label: "Формулалар" },
  { href: "/leaderboard", label: "Рейтинг" },
  { href: "/progress", label: "Менин жолум" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Тест жүрүп жаткан бетте башкы меню көрсөтүлбөйт (көңүл чачпоо үчүн)
  if (pathname.endsWith("/take")) return null;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-paper/85 backdrop-blur-xl">
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="shrink-0" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 min-[1360px]:flex" aria-label="Негизги меню">
          {links.map((l) => {
            const active = pathname === l.href || pathname.startsWith(l.href + "/");
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold transition ${
                  active
                    ? "bg-ink-900 text-white"
                    : "text-slate-600 hover:bg-slate-900/5 hover:text-ink-900"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/tests"
            className="hidden items-center gap-1.5 whitespace-nowrap rounded-full bg-flag-500 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-flag-500/25 transition hover:bg-flag-600 sm:inline-flex"
          >
            <Sparkles size={16} /> Тест баштоо
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-ink-900 min-[1360px]:hidden"
            aria-label={open ? "Менюну жабуу" : "Менюну ачуу"}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-paper min-[1360px]:hidden">
          <nav className="mx-auto grid max-w-7xl gap-1 px-4 py-3 sm:px-6" aria-label="Мобилдик меню">
            {[...links, { href: "/ort", label: "ЖРТ жөнүндө" }].map(
              (l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-base font-semibold text-slate-700 hover:bg-slate-900/5"
                >
                  {l.label}
                </Link>
              ),
            )}
            <Link
              href="/tests"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-xl bg-flag-500 px-4 py-3 text-center text-base font-bold text-white"
            >
              Тест баштоо
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
