import type { Metadata } from "next";
import Link from "next/link";
import { CalendarCheck, ChevronDown, Info, Lightbulb, ShieldAlert } from "lucide-react";

export const metadata: Metadata = {
  title: "ЖРТ (ОРТ) жөнүндө",
  description: "Жалпы республикалык тест: түзүлүшү, баллдар, убакыт жана даярдануу планы.",
};

const rows = [
  ["Математика", "60", "90 мүнөт", "I бөлүм — 4 жооп (А–Г); II бөлүм — 5 жооп (А–Д)"],
  ["Аналогиялар жана сүйлөмдү толуктоо", "30", "30 мүнөт", "4 жооп (А–Г)"],
  ["Окуп түшүнүү", "30", "60 мүнөт", "4 жооп (А–Г)"],
  ["Практикалык грамматика", "30", "35 мүнөт", "4 жооп (А–Г)"],
  ["Бардыгы", "150", "215 мүнөт", "—"],
];

const plan = [
  {
    week: "1-апта",
    title: "Пайдубал",
    items: ["Арифметика, пайыз, пропорция сабактары", "Кыргыз тили: фонетика жана сөз түзүлүшү", "Окуп түшүнүү стратегиясы (4 кадам)", "Ар бир сабакта мини-тест"],
  },
  {
    week: "2-апта",
    title: "Алгебра жана грамматика",
    items: ["Теңдемелер, барабарсыздыктар, модуль", "Жөндөмөлөр, этиш, сын жана сан атооч", "Тематикалык тесттер: алгебра жана орфография", "Алсыз темаларды кайра кайтала"],
  },
  {
    week: "3-апта",
    title: "Геометрия жана текст",
    items: ["Үч бурчтук, тегерек, аянттар, тригонометрия", "Тыныш белгилер, орфография, лексика", "Окуп түшүнүү: дистракторлор, жыйынтык чыгаруу", "Аналогиялар жана сүйлөмдү толуктоо"],
  },
  {
    week: "4-апта",
    title: "Толук симуляция",
    items: ["Толук ЖРТ: Вариант 1 (150 суроо, 215 мүнөт)", "Каталарды талдап, алсыз темаларды кайталоо", "Толук ЖРТ: Вариант 2", "Убакыт менен иштөөнү машыктыр"],
  },
];

const faqs = [
  {
    q: "ЖРТга эмне үчүн жана кимдер катышат?",
    a: "ЖРТ — жогорку окуу жайларына тапшыруу жана грант үчүн жалпы республикалык тест. Негизги тестти бардык абитуриенттер тапшырат. Кошумча предметтик тесттер (мисалы, химия, биология, физика, математика, тарых, англис тили) атайын багыттар үчүн керек.",
  },
  {
    q: "Максималдуу балл канча?",
    a: "Негизги тесттин максималдуу баллы — 245. 2026-жылы ЖОЖдорго тапшыруу үчүн негизги тесттин босого баллы 110, предметтик тесттердики 60 болгон; айрым адистиктерде босого башкача. 2026-жылдан тартып 11-класстан кийин колледжге тапшырууда да ЖРТ керек, анын босогосу 70 балл. Бул цифралар ар жылы өзгөрүшү мүмкүн — сөзсүз расмий сайттан (testing.kg) текшер.",
  },
  {
    q: "Туура эмес жооп үчүн балл алынабы?",
    a: "Жок, туура эмес жооп үчүн штраф жок. Ошондуктан эч бир суроону бош калтырба — акыркы мүнөттөрдө болсо да жооп тандап кой.",
  },
  {
    q: "Бир бөлүмдөн экинчисине кайтууга болобу?",
    a: "Жок. Ар бир бөлүмгө так убакыт берилет, ал бүткөндө кийинки бөлүмгө өтөсүң, мурунку бөлүмгө кайтууга болбойт. Ошондуктан убакытты бөлүштүрүүнү машыктыр.",
  },
  {
    q: "Бул платформадагы тесттер расмий тапшырмаларбы?",
    a: "Жок. Бул — расмий форматка негизделип түзүлгөн машыгуу тесттери. Алар түзүлүшү, убакыты жана татаалдыгы боюнча чыныгы ЖРТга окшош, бирок Борбордук тестирлөө борборунун расмий тапшырмалары эмес.",
  },
  {
    q: "Мамлекеттик тил боюнча тест барбы?",
    a: "2024-жылдан тартып мамлекеттик тил боюнча тест жогорку окуу жайларына тапшыруучулар үчүн милдеттүү болду. Ал негизги тесттен өзүнчө өтөт. Так талаптарды расмий булактан текшер.",
  },
];

export default function OrtPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink-900 text-white">
        <div className="ornament absolute inset-0" aria-hidden="true" />
        <div className="absolute -right-20 top-0 h-96 w-96 rounded-full bg-flag-500/30 blur-[110px]" aria-hidden="true" />
        <div className="relative mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="text-xs font-extrabold uppercase tracking-[0.2em] text-gold-400">Билүү керек болгон нерселер</div>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            ЖРТ (ОРТ) жөнүндө толук маалымат
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-white/75">
            Жалпы республикалык тест (ЖРТ) — орусча «Общереспубликанское тестирование» (ОРТ). Ал билимиңди
            эмес, ой жүгүртүүңдү, логикаңды жана мектепте алган билимди колдоно билүүңдү текшерет.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-14 px-4 py-14 sm:px-6">
        <section>
          <h2 className="font-display text-2xl font-semibold text-ink-900">Негизги тесттин түзүлүшү</h2>
          <div className="mt-6 overflow-x-auto rounded-[2rem] border border-slate-200 bg-white card-shadow">
            <table className="w-full min-w-[640px] text-left text-[15px]">
              <thead>
                <tr className="bg-slate-50 text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  <th className="px-5 py-4">Бөлүм</th>
                  <th className="px-5 py-4">Суроо</th>
                  <th className="px-5 py-4">Убакыт</th>
                  <th className="px-5 py-4">Жооптор</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr
                    key={r[0]}
                    className={`border-t border-slate-100 ${i === rows.length - 1 ? "bg-ink-900 font-bold text-white" : ""}`}
                  >
                    <td className="px-5 py-4 font-semibold">{r[0]}</td>
                    <td className="px-5 py-4">{r[1]}</td>
                    <td className="px-5 py-4">{r[2]}</td>
                    <td className="px-5 py-4">{r[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              { icon: Info, t: "Тартип", d: "Математика → Аналогиялар → Окуп түшүнүү → Грамматика. Математикадан кийин кыска тыныгуу болот." },
              { icon: ShieldAlert, t: "Эрежелер", d: "Телефонду колдонууга болбойт. Бөлүм бүтсө, кийинкиге гана өтүүгө уруксат берилет." },
              { icon: Lightbulb, t: "Бааланышы", d: "Бардык суроолор бирдей баалуу. Жооптор ошол бөлүмдүн бардык катышуучулары менен салыштырылып баллга айландырылат." },
            ].map((c) => (
              <div key={c.t} className="rounded-3xl border border-slate-200 bg-white p-6 card-shadow">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gold-400 text-ink-900">
                  <c.icon size={22} />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink-900">{c.t}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{c.d}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="flex items-center gap-3 font-display text-2xl font-semibold text-ink-900">
            <CalendarCheck className="text-flag-500" /> 4 жумалык даярдык планы
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {plan.map((p, i) => (
              <div key={p.week} className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-6 card-shadow sm:p-7">
                <span className="absolute -right-2 -top-4 font-display text-8xl font-semibold text-slate-100">{i + 1}</span>
                <div className="relative">
                  <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-flag-500">{p.week}</div>
                  <h3 className="mt-1 font-display text-xl font-semibold text-ink-900">{p.title}</h3>
                  <ul className="mt-4 space-y-2.5">
                    {p.items.map((it) => (
                      <li key={it} className="flex gap-3 text-[15px] leading-6 text-slate-600">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-ink-900">Көп берилүүчү суроолор</h2>
          <div className="mt-6 space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-3xl border border-slate-200 bg-white p-5 card-shadow sm:p-6">
                <summary className="flex cursor-pointer items-center justify-between gap-4 font-semibold text-ink-900">
                  {f.q}
                  <ChevronDown className="shrink-0 transition group-open:rotate-180" size={20} />
                </summary>
                <p className="mt-4 text-[16px] leading-8 text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-6 text-sm text-slate-500">
            Расмий маалымат үчүн Борбордук тестирлөө жана окутуунун маселелери боюнча борборунун
            сайтын (testing.kg) караңыз.
          </p>
        </section>

        <section className="rounded-[2.5rem] bg-gradient-to-br from-flag-500 to-flag-600 p-8 text-center text-white sm:p-12">
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">Планды бүгүн баштайлы!</h2>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/subjects/math" className="rounded-full bg-white px-7 py-3.5 text-sm font-bold text-flag-600 transition hover:scale-105">
              Математика
            </Link>
            <Link href="/subjects/reading" className="rounded-full bg-white px-7 py-3.5 text-sm font-bold text-flag-600 transition hover:scale-105">
              Окуп түшүнүү
            </Link>
            <Link href="/subjects/kyrgyz" className="rounded-full bg-white px-7 py-3.5 text-sm font-bold text-flag-600 transition hover:scale-105">
              Кыргыз тили
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
