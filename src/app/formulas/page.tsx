import type { Metadata } from "next";
import Link from "next/link";
import { RichText } from "@/components/RichText";

export const metadata: Metadata = {
  title: "Формулалар китепчеси",
  description: "ЖРТ математикасы үчүн негизги формулалар: арифметика, алгебра, геометрия, тригонометрия.",
};

type Group = {
  title: string;
  emoji: string;
  color: string;
  soft: string;
  items: { name: string; f: string }[];
};

const groups: Group[] = [
  {
    title: "Арифметика жана пайыздар",
    emoji: "🧮",
    color: "text-indigo-700",
    soft: "bg-indigo-50 border-indigo-200",
    items: [
      { name: "a санынын p%ы", f: "a · {p|100}" },
      { name: "a саны b дан канча пайыз", f: "{a|b} · 100%" },
      { name: "p% ке өсүү / кемүү", f: "x·(1 ± {p|100})" },
      { name: "ЭЧЖБ жана ЭКЖЭ", f: "ЭЧЖБ(a; b) · ЭКЖЭ(a; b) = a · b" },
      { name: "Гаусс суммасы", f: "1 + 2 + … + n = {n(n + 1)|2}" },
      { name: "Орточо ылдамдык (барып-келүү)", f: "{2v₁v₂|v₁ + v₂}" },
      { name: "Бирге жумуш", f: "{1|t} = {1|t₁} + {1|t₂}" },
    ],
  },
  {
    title: "Даража, тамыр жана кыскача көбөйтүү",
    emoji: "√",
    color: "text-violet-700",
    soft: "bg-violet-50 border-violet-200",
    items: [
      { name: "Даражаларды көбөйтүү", f: "a^{m} · a^{n} = a^{m+n}" },
      { name: "Даражаларды бөлүү", f: "a^{m} : a^{n} = a^{m−n}" },
      { name: "Даражанын даражасы", f: "(a^{m})^{n} = a^{mn}" },
      { name: "Терс көрсөткүч", f: "a^{−n} = {1|a^{n}}" },
      { name: "Тамыр касиеттери", f: "√(ab) = √a·√b;  √(a²) = |a|" },
      { name: "Квадраттардын суммасы жана айырмасы", f: "(a ± b)² = a² ± 2ab + b²" },
      { name: "Квадраттардын айырмасы", f: "a² − b² = (a − b)(a + b)" },
      { name: "Кубдардын суммасы / айырмасы", f: "a³ ± b³ = (a ± b)(a² ∓ ab + b²)" },
    ],
  },
  {
    title: "Теңдемелер жана барабарсыздыктар",
    emoji: "🟰",
    color: "text-sky-700",
    soft: "bg-sky-50 border-sky-200",
    items: [
      { name: "Квадраттык теңдеменин дискриминанты", f: "D = b² − 4ac" },
      { name: "Квадраттык теңдеменин тамырлары", f: "x₁,₂ = {−b ± √D|2a}" },
      { name: "Виет теоремасы", f: "x₁ + x₂ = −{b|a};  x₁·x₂ = {c|a}" },
      { name: "Параболанын чокусу", f: "x₀ = −{b|2a}" },
      { name: "Модуль", f: "|x| < a ⇔ −a < x < a" },
      { name: "Модуль (чоң)", f: "|x| > a ⇔ x < −a же x > a" },
    ],
  },
  {
    title: "Прогрессиялар жана логарифм",
    emoji: "📈",
    color: "text-emerald-700",
    soft: "bg-emerald-50 border-emerald-200",
    items: [
      { name: "АП: n-мүчө", f: "aₙ = a₁ + (n − 1)d" },
      { name: "АП: сумма", f: "Sₙ = {(a₁ + aₙ)·n|2}" },
      { name: "ГП: n-мүчө", f: "bₙ = b₁ · q^{n−1}" },
      { name: "ГП: сумма", f: "Sₙ = {b₁(qⁿ − 1)|q − 1}" },
      { name: "Чексиз кемүүчү ГП", f: "S = {b₁|1 − q},  |q| < 1" },
      { name: "Логарифмдин аныктамасы", f: "log_{a} b = c ⇔ a^{c} = b" },
      { name: "Логарифмдердин суммасы / айырмасы", f: "log_{a}(bc) = log_{a} b + log_{a} c" },
    ],
  },
  {
    title: "Планиметрия (аянттар)",
    emoji: "📐",
    color: "text-amber-700",
    soft: "bg-amber-50 border-amber-200",
    items: [
      { name: "Үч бурчтук", f: "S = {1|2}·a·h" },
      { name: "Герон формуласы", f: "S = √(p(p−a)(p−b)(p−c))" },
      { name: "Тең жактуу үч бурчтук", f: "S = {a²√3|4}" },
      { name: "Пифагор теоремасы", f: "a² + b² = c²" },
      { name: "Параллелограмм", f: "S = a · h" },
      { name: "Ромб", f: "S = {d₁·d₂|2}" },
      { name: "Трапеция", f: "S = {a + b|2} · h" },
      { name: "Тегерек: аянты жана узундугу", f: "S = πr²;  C = 2πr" },
      { name: "Сектор", f: "S = πr²·{α|360°}" },
      { name: "Чарчынын диагоналы", f: "d = a√2" },
    ],
  },
  {
    title: "Тригонометрия",
    emoji: "🌀",
    color: "text-rose-700",
    soft: "bg-rose-50 border-rose-200",
    items: [
      { name: "Негизги теңдештик", f: "sin²α + cos²α = 1" },
      { name: "Тангенс", f: "tg α = {sin α|cos α}" },
      { name: "Кош бурч (синус)", f: "sin 2α = 2 sin α cos α" },
      { name: "Кош бурч (косинус)", f: "cos 2α = cos²α − sin²α" },
      { name: "Төмөндөтүү", f: "sin(180° − α) = sin α;  cos(180° − α) = −cos α" },
      { name: "Градус ↔ радиан", f: "π = 180°" },
    ],
  },
];

export default function FormulasPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-700 via-blue-700 to-sky-600 text-white">
        <div className="ornament absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <div className="text-xs font-extrabold uppercase tracking-[0.2em] text-gold-300">Шпаргалка эмес — эс тутум</div>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">Формулалар китепчеси</h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-white/85">
            ЖРТ математикасында эң көп колдонулган формулалар бир жерде. ЖРТда формулалар берилбейт, ошондуктан
            аларды түшүнүп, эстеп алуу керек. Ар бир формуланын сабагы өзүнчө түшүндүрүлгөн.
          </p>
          <Link
            href="/subjects/math"
            className="mt-6 inline-flex rounded-full bg-white px-6 py-3 text-sm font-bold text-indigo-700 transition hover:scale-105"
          >
            Математика сабактары →
          </Link>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-2">
          {groups.map((g) => (
            <section key={g.title} className="rounded-[2rem] border border-slate-200 bg-white p-6 card-shadow sm:p-8">
              <h2 className={`flex items-center gap-3 font-display text-xl font-semibold ${g.color}`}>
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-slate-100 text-2xl">{g.emoji}</span>
                {g.title}
              </h2>
              <dl className="mt-6 space-y-3">
                {g.items.map((it) => (
                  <div key={it.name} className={`rounded-2xl border ${g.soft} px-4 py-3`}>
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">{it.name}</dt>
                    <dd className="mt-1 overflow-x-auto text-lg font-semibold text-ink-900">
                      <RichText text={it.f} />
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
