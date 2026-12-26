import Link from "next/link";
import { Logo } from "./Logo";
import { subjects } from "@/content";

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-ink-950 text-white">
      <div className="ornament absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo dark />
          <p className="mt-5 max-w-md text-sm leading-7 text-white/65">
            9–11-класстын окуучулары үчүн Жалпы республикалык тестирлөөгө (ЖРТ / ОРТ) даярдануучу
            кыргызча платформа: түшүнүктүү сабактар, расмий форматтагы тесттер жана жеке прогресс.
          </p>
          <p className="mt-4 text-xs text-white/40">
            Платформадагы тесттер расмий ЖРТ форматына негизделген машыгуу материалдары. Алар
            Борбордук тестирлөө борборунун расмий тапшырмалары эмес.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-gold-400">Предметтер</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/75">
            {subjects.map((s) => (
              <li key={s.slug}>
                <Link href={`/subjects/${s.slug}`} className="transition hover:text-white">
                  {s.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/formulas" className="transition hover:text-white">
                Формулалар китепчеси
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-gold-400">Платформа</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/75">
            <li>
              <Link href="/tests" className="transition hover:text-white">
                Бардык тесттер
              </Link>
            </li>
            <li>
              <Link href="/exam" className="transition hover:text-white">
                Толук ЖРТ
              </Link>
            </li>
            <li>
              <Link href="/ort" className="transition hover:text-white">
                ЖРТ жөнүндө
              </Link>
            </li>
            <li>
              <Link href="/progress" className="transition hover:text-white">
                Менин жолум
              </Link>
            </li>
            <li>
              <Link href="/leaderboard" className="transition hover:text-white">
                Рейтинг
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-white/10 py-5 text-center text-xs text-white/40">
        © {new Date().getFullYear()} ЖРТ Академия · Кыргыз окуучулары үчүн ❤️ менен жасалган
      </div>
    </footer>
  );
}
