import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BookOpenCheck,
  Calculator,
  CheckCircle2,
  Clock,
  Flame,
  GraduationCap,
  LineChart,
  ListChecks,
  Medal,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import { lessons, questionCount, subjects, tests, totalQuestions, testsOf, lessonsOf } from "@/content";
import { RichText } from "@/components/RichText";
import { TestCard } from "@/components/TestCard";

const structure = [
  { name: "Математика", q: 60, min: 90, note: "I бөлүм: салыштыруу (30) · II бөлүм: көп тандоо (30)", color: "bg-indigo-500" },
  { name: "Аналогиялар жана сүйлөмдү толуктоо", q: 30, min: 30, note: "Сөздүк-логикалык ой жүгүртүү", color: "bg-rose-500" },
  { name: "Окуп түшүнүү", q: 30, min: 60, note: "Эки өз алдынча текст жана байланышкан үзүндүлөр", color: "bg-emerald-500" },
  { name: "Практикалык грамматика", q: 30, min: 35, note: "Орфография, пунктуация, сөз түзүлүшү, лексика", color: "bg-amber-500" },
];

const features = [
  {
    icon: ShieldCheck,
    title: "Расмий форматта",
    text: "Суроолордун түзүлүшү, жооптордун саны (А–Г, А–Д) жана убакыт чыныгы ЖРТга ылайык.",
  },
  {
    icon: BookOpenCheck,
    title: "Түшүнүктүү сабактар",
    text: "Ар бир тема кызыктуу киришүү, формулалар, чечилген мисалдар жана ЖРТ кеңештери менен.",
  },
  {
    icon: Clock,
    title: "Чыныгы таймер",
    text: "Убакыт эсептелет, бет жаңыртылса да сакталат. Убакыт бүтөндө тест автоматтык түрдө тапшырылат.",
  },
  {
    icon: Target,
    title: "Ар бир каталын талда",
    text: "Тесттен кийин ар бир суроонун туура жообу жана кадам-кадам түшүндүрмөсү көрсөтүлөт.",
  },
  {
    icon: LineChart,
    title: "Жеке прогресс",
    text: "Тапшырылган тесттер, мыкты жыйынтыктар жана бүткөн сабактар «Менин жолум» бетинде.",
  },
  {
    icon: Medal,
    title: "Рейтинг",
    text: "Достор менен бәсеке: мыкты окуучулардын тизмеси жана жыйынтыктар таблицасы.",
  },
];

export default function HomePage() {
  const featured = ["math-1", "reading-1", "kyrgyz-1"].flatMap((id) => tests.filter((t) => t.id === id));

  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-ink-950 text-white">
        <div className="ornament absolute inset-0 -z-10" aria-hidden="true" />
        <div
          className="absolute -right-32 -top-32 -z-10 h-[620px] w-[620px] rounded-full bg-flag-500/30 blur-[120px]"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-40 left-0 -z-10 h-[520px] w-[520px] rounded-full bg-gold-500/20 blur-[120px]"
          aria-hidden="true"
        />
        {/* Күн / түндүк */}
        <svg
          className="absolute -right-40 top-1/2 -z-10 h-[760px] w-[760px] -translate-y-1/2 animate-spin-slow text-gold-400/15"
          viewBox="0 0 200 200"
          fill="none"
          stroke="currentColor"
          aria-hidden="true"
        >
          <circle cx="100" cy="100" r="92" strokeWidth="14" strokeDasharray="1.4 4.2" />
          <circle cx="100" cy="100" r="58" strokeWidth="3" />
          <g strokeWidth="3" strokeLinecap="round">
            <path d="M100 42v116" />
            <path d="M49.8 71l100.4 58" />
            <path d="M49.8 129l100.4-58" />
          </g>
        </svg>

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 pb-24 pt-16 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:pb-32 lg:pt-24">
          <div className="reveal">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-gold-300 ring-1 ring-white/15 backdrop-blur">
              <Flame size={16} /> 9–11-класстар үчүн · толугу менен кыргызча
            </span>
            <h1 className="mt-7 font-display text-[2.6rem] font-semibold leading-[1.08] tracking-tight sm:text-6xl">
              ЖРТга <span className="text-gradient-gold">ишенимдүү</span> даярдан — кыргызча!
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75">
              Математика, окуп түшүнүү жана кыргыз тили. Түшүнүктүү сабактар, расмий форматтагы
              тесттер жана ар бир катаңдын түшүндүрмөсү — бир жерде.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/exam"
                className="group inline-flex items-center gap-2 rounded-full bg-flag-500 px-8 py-4 text-base font-bold text-white shadow-2xl shadow-flag-500/40 transition hover:bg-flag-600 hover:scale-[1.03]"
              >
                Толук ЖРТ тапшыруу
                <ArrowRight size={20} className="transition group-hover:translate-x-1" />
              </Link>
              <Link
                href="/subjects/math"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-8 py-4 text-base font-bold text-white backdrop-blur transition hover:bg-white/10"
              >
                Сабактарды көрүү
              </Link>
            </div>

            <dl className="mt-12 grid max-w-xl grid-cols-3 gap-4">
              {[
                { v: lessons.length, l: "сабак" },
                { v: tests.length, l: "тест" },
                { v: totalQuestions, l: "суроо" },
              ].map((s) => (
                <div key={s.l} className="rounded-2xl bg-white/8 p-4 ring-1 ring-white/10 backdrop-blur">
                  <dt className="sr-only">{s.l}</dt>
                  <dd className="font-display text-3xl font-semibold text-gold-400">{s.v}</dd>
                  <div className="mt-1 text-sm font-medium text-white/60">{s.l}</div>
                </div>
              ))}
            </dl>
          </div>

          {/* Mock card */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="animate-float rounded-[2rem] bg-white p-6 text-ink-900 card-shadow-lg sm:p-8">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-extrabold text-indigo-700">
                  Математика · 32-суроо
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-ink-900 px-3 py-1 text-xs font-bold text-white">
                  <Clock size={13} /> 74:18
                </span>
              </div>
              <p className="mt-6 text-2xl font-semibold leading-snug">
                <RichText text="{3|4} + {5|6} − {1|3} = ?" />
              </p>
              <div className="mt-6 grid gap-3">
                {["{5|4}", "{7|6}", "{3|2}", "{4|3}"].map((o, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-3 rounded-2xl border-2 px-4 py-3 font-semibold ${
                      i === 0
                        ? "border-emerald-400 bg-emerald-50 text-emerald-900"
                        : "border-slate-200 text-slate-700"
                    }`}
                  >
                    <span
                      className={`grid h-8 w-8 place-items-center rounded-full text-sm font-extrabold ${
                        i === 0 ? "bg-emerald-500 text-white" : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {"АБВГ"[i]}
                    </span>
                    <RichText text={o} />
                    {i === 0 && <CheckCircle2 className="ml-auto text-emerald-600" size={20} />}
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
                <b className="text-ink-900">Түшүндүрмө:</b> жалпы бөлүүчү 12: 9/12 + 10/12 − 4/12 = 15/12 = 5/4.
              </div>
            </div>
            <div className="absolute -left-4 -top-5 hidden rotate-[-6deg] rounded-2xl bg-gold-400 px-4 py-3 text-sm font-extrabold text-ink-900 shadow-xl sm:block">
              🎯 ЖРТ форматы
            </div>
            <div className="absolute -bottom-5 -right-3 hidden rotate-[5deg] items-center gap-2 rounded-2xl bg-emerald-500 px-4 py-3 text-sm font-extrabold text-white shadow-xl sm:flex">
              <Sparkles size={16} /> Түшүндүрмөсү менен
            </div>
          </div>
        </div>
      </section>

      {/* SUBJECTS */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="text-xs font-extrabold uppercase tracking-[0.2em] text-flag-500">Үч негизги бөлүм</div>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
            Ар бир предмет — өзүнчө дүйнө
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            Өзүнчө сабактар, өзүнчө тесттер жана өзүнчө прогресс. Алсыз жагыңды тап жана күчтөндүр.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {subjects.map((s) => (
            <Link
              key={s.slug}
              href={`/subjects/${s.slug}`}
              className={`group relative flex flex-col overflow-hidden rounded-[2rem] bg-gradient-to-br ${s.gradient} p-8 text-white shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl`}
            >
              <div className="ornament absolute inset-0" aria-hidden="true" />
              <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />
              <div className="relative">
                <div className="grid h-16 w-16 place-items-center rounded-3xl bg-white/20 text-3xl backdrop-blur">
                  {s.emoji}
                </div>
                <h3 className="mt-6 font-display text-2xl font-semibold">{s.name}</h3>
                <p className="mt-2 font-medium text-white/85">{s.tagline}</p>
                <p className="mt-4 text-[15px] leading-7 text-white/75">{s.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {s.skills.map((sk) => (
                    <span key={sk} className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold backdrop-blur">
                      {sk}
                    </span>
                  ))}
                </div>
                <div className="mt-8 flex items-center justify-between border-t border-white/20 pt-5 text-sm font-bold">
                  <span>
                    {lessonsOf(s.slug).length} сабак · {testsOf(s.slug).length} тест
                  </span>
                  <span className="inline-flex items-center gap-1 transition group-hover:gap-2.5">
                    Баштоо <ArrowRight size={18} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="relative bg-white py-24">
        <div className="ornament-dark absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <div className="text-xs font-extrabold uppercase tracking-[0.2em] text-flag-500">Кантип иштейт</div>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
              Үч кадам — жогорку баллга
            </h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                n: "01",
                icon: GraduationCap,
                title: "Сабакты оку",
                text: "Кызыктуу киришүү, эреже, чечилген мисалдар жана мини-тест. Ар бир сабак 10–18 мүнөт.",
              },
              {
                n: "02",
                icon: ListChecks,
                title: "Тестти чеч",
                text: "Чыныгы ЖРТдагыдай таймер, суроолордун навигациясы жана «кийинчерээк кайтуу» белгиси.",
              },
              {
                n: "03",
                icon: BarChart3,
                title: "Каталарды талда",
                text: "Ар бир бөлүмдүн жыйынтыгы, толук ЖРТдан кийин балл боюнча болжол жана ар бир суроонун түшүндүрмөсү.",
              },
            ].map((st) => (
              <div
                key={st.n}
                className="relative rounded-[2rem] border border-slate-200 bg-paper p-8 card-shadow transition hover:-translate-y-1"
              >
                <span className="absolute right-6 top-5 font-display text-5xl font-semibold text-slate-200">
                  {st.n}
                </span>
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-ink-900 text-gold-400">
                  <st.icon size={26} />
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold text-ink-900">{st.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{st.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STRUCTURE */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-[0.2em] text-flag-500">ЖРТ түзүлүшү</div>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
              Негизги тест: 150 суроо, 215 мүнөт
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              Негизги тестти бардык абитуриенттер тапшырат. Максималдуу балл — 245, кирүү босогосу
              көпчүлүк окуу жайларда 110 баллдан башталат. Ар бир бөлүмдүн убактысы так бөлүнгөн,
              ошондуктан убакытты башкаруу — ийгиликтин жарымы.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/ort"
                className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-ink-700"
              >
                ЖРТ жөнүндө толук <ArrowRight size={16} />
              </Link>
              <Link
                href="/formulas"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-ink-900 ring-1 ring-slate-200 transition hover:bg-slate-50"
              >
                <Calculator size={16} /> Формулалар
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            {structure.map((s) => (
              <div key={s.name} className="rounded-3xl border border-slate-200 bg-white p-5 card-shadow sm:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-[17px] font-semibold text-ink-900">{s.name}</h3>
                  <div className="text-sm font-bold text-slate-500">
                    {s.q} суроо · {s.min} мүнөт
                  </div>
                </div>
                <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-100">
                  <div className={`h-full rounded-full ${s.color}`} style={{ width: `${(s.min / 90) * 100}%` }} />
                </div>
                <p className="mt-3 text-sm text-slate-500">{s.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-ink-900 py-24 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <div className="text-xs font-extrabold uppercase tracking-[0.2em] text-gold-400">Артыкчылыктар</div>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Ийгиликке керектүү бардык нерсе
            </h2>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-[1.75rem] bg-white/5 p-7 ring-1 ring-white/10 transition hover:bg-white/10"
              >
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gold-400 text-ink-900">
                  <f.icon size={24} />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 leading-7 text-white/65">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED TESTS */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-[0.2em] text-flag-500">Тесттер</div>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
              Азыр эле баштап көр
            </h2>
          </div>
          <Link href="/tests" className="inline-flex items-center gap-2 text-sm font-bold text-flag-600 hover:gap-3">
            Бардык тесттер ({tests.length}) <ArrowRight size={16} />
          </Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((t) => (
            <TestCard key={t.id} test={t} />
          ))}
        </div>
        <p className="mt-6 text-sm text-slate-500">
          Жалпы {tests.reduce((n, t) => n + questionCount(t), 0)} суроо, ар биринин толук түшүндүрмөсү менен.
        </p>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-flag-500 via-flag-600 to-[#8f0a1c] p-10 text-center text-white sm:p-16">
          <div className="ornament absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-display text-3xl font-semibold leading-tight sm:text-4xl">
              Бүгүн баштасаң — эртең жыйынтык көрөсүң
            </h2>
            <p className="mt-4 text-lg text-white/85">
              Катталуунун кереги жок. Тестти тапшыр, прогрессиң автоматтык түрдө сакталат.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/tests"
                className="rounded-full bg-white px-8 py-4 text-base font-bold text-flag-600 shadow-xl transition hover:scale-105"
              >
                Биринчи тестти баштоо
              </Link>
              <Link
                href="/practice/math"
                className="rounded-full border border-white/40 px-8 py-4 text-base font-bold text-white transition hover:bg-white/10"
              >
                Тез машыгуу
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
