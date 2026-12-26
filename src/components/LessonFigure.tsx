import type { ReactNode } from "react";
import type { FigureName } from "@/content/types";

/**
 * Сабактардагы чиймелер. Негизги түс — currentColor (предметтин түсү), калганы — кара көк жана боз.
 * viewBox 360 бирдик: телефондо да жазуулар окулгандай чоңдукта калат.
 */
const INK = "#0b1230";
const MUTED = "#64748b";
const GRID = "#cbd5e1";
const GOLD = "#f5b800";

function T({
  x,
  y,
  children,
  a = "middle",
  s = 13,
  b = false,
  c = INK,
}: {
  x: number;
  y: number;
  children: ReactNode;
  a?: "start" | "middle" | "end";
  s?: number;
  b?: boolean;
  c?: string;
}) {
  return (
    <text x={x} y={y} textAnchor={a} fontSize={s} fontWeight={b ? 700 : 500} fill={c}>
      {children}
    </text>
  );
}

function L({
  p,
  c = INK,
  w = 2,
  d,
}: {
  p: [number, number, number, number];
  c?: string;
  w?: number;
  d?: string;
}) {
  return <line x1={p[0]} y1={p[1]} x2={p[2]} y2={p[3]} stroke={c} strokeWidth={w} strokeDasharray={d} strokeLinecap="round" />;
}

const Dot = ({ x, y, r = 5, c = "currentColor", open = false }: { x: number; y: number; r?: number; c?: string; open?: boolean }) => (
  <circle cx={x} cy={y} r={r} fill={open ? "#fff" : c} stroke={c} strokeWidth={2.5} />
);

/** Функциянын графиги: (ox, oy) — координата башталышы, sx, sy — бир бирдиктин узундугу */
function plot(f: (x: number) => number, from: number, to: number, ox: number, oy: number, sx: number, sy: number) {
  const n = 48;
  return Array.from({ length: n + 1 }, (_, i) => {
    const x = from + ((to - from) * i) / n;
    return `${i ? "L" : "M"}${(ox + x * sx).toFixed(1)} ${(oy - f(x) * sy).toFixed(1)}`;
  }).join(" ");
}

const Curve = ({ d, c = "currentColor", w = 3 }: { d: string; c?: string; w?: number }) => (
  <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
);

const FIGURES: Record<FigureName, { h: number; body: ReactNode }> = {
  "x-x2": {
    h: 225,
    body: (
      <>
        <rect x={60} y={12} width={85} height={178} fill="currentColor" opacity={0.1} />
        <rect x={145} y={12} width={95} height={178} fill={GOLD} opacity={0.14} />
        <L p={[40, 190, 265, 190]} c={MUTED} w={1.5} />
        <L p={[60, 205, 60, 10]} c={MUTED} w={1.5} />
        <Curve d={plot((x) => x, 0, 2.1, 60, 190, 85, 42)} c={INK} />
        <Curve d={plot((x) => x * x, 0, 2.05, 60, 190, 85, 42)} />
        <Dot x={145} y={148} />
        <T x={145} y={208}>1</T>
        <T x={48} y={208}>0</T>
        <T x={272} y={194} a="start">x</T>
        <T x={250} y={106} a="start" b>А = x</T>
        <T x={246} y={24} a="start" b c="currentColor">Б = x²</T>
        <T x={102} y={36} s={12} b>А чоң</T>
        <T x={184} y={36} s={12} b>Б чоң</T>
      </>
    ),
  },
  gauss: {
    h: 130,
    body: (
      <>
        <path d="M30 70 C30 5 330 5 330 70" fill="none" stroke="currentColor" strokeWidth={2} />
        <path d="M75 70 C75 25 285 25 285 70" fill="none" stroke="currentColor" strokeWidth={2} />
        <path d="M120 70 C120 44 240 44 240 70" fill="none" stroke="currentColor" strokeWidth={2} />
        {[[30, "1"], [75, "2"], [120, "3"], [180, "…"], [240, "98"], [285, "99"], [330, "100"]].map(([x, t]) => (
          <T key={t} x={Number(x)} y={90} s={16} b>{t}</T>
        ))}
        <T x={180} y={118} c={MUTED}>Ар бир жуп = 101, жуптардын саны = 50</T>
      </>
    ),
  },
  bus: {
    h: 150,
    body: (
      <>
        <L p={[35, 75, 335, 75]} c={MUTED} />
        {[0, 12, 24, 36].map((t) => (
          <g key={t}>
            <Dot x={40 + t * 8} y={45} />
            <L p={[40 + t * 8, 52, 40 + t * 8, 75]} c={GRID} w={1.5} />
          </g>
        ))}
        {[0, 18, 36].map((t) => (
          <g key={t}>
            <Dot x={40 + t * 8} y={105} c={GOLD} />
            <L p={[40 + t * 8, 75, 40 + t * 8, 98]} c={GRID} w={1.5} />
          </g>
        ))}
        <rect x={312} y={28} width={32} height={94} rx={12} fill="none" stroke={INK} strokeWidth={2} strokeDasharray="4 4" />
        <T x={136} y={31}>12</T>
        <T x={232} y={31}>24</T>
        <T x={328} y={18} b>36</T>
        <T x={184} y={128}>18</T>
        <T x={40} y={22} a="start" s={12} c={MUTED}>12 мүн сайын</T>
        <T x={40} y={128} a="start" s={12} c={MUTED}>18 мүн сайын</T>
        <T x={328} y={142} b>жолугат</T>
      </>
    ),
  },
  "percent-grid": {
    h: 180,
    body: (
      <>
        {Array.from({ length: 100 }, (_, i) => (
          <rect
            key={i}
            x={12 + (i % 10) * 16}
            y={10 + Math.floor(i / 10) * 16}
            width={14}
            height={14}
            rx={3}
            fill={i < 35 ? "currentColor" : "#e2e8f0"}
          />
        ))}
        <T x={195} y={55} a="start" s={20} b c="currentColor">35%</T>
        <T x={195} y={82} a="start">100 чакмактын 35и</T>
        <T x={195} y={106} a="start">35 : 100 = 0,35</T>
        <T x={195} y={130} a="start" c={MUTED}>бүтүнү — 100%</T>
      </>
    ),
  },
  "percent-chain": {
    h: 185,
    body: (
      <>
        {[
          [35, 1000, GRID, "1000"],
          [150, 1100, "currentColor", "1100"],
          [265, 990, GOLD, "990"],
        ].map(([x, v, c, t]) => (
          <g key={String(t)}>
            <rect x={Number(x)} y={160 - Number(v) * 0.115} width={60} height={Number(v) * 0.115} rx={8} fill={String(c)} />
            <T x={Number(x) + 30} y={150 - Number(v) * 0.115} b s={15}>{t}</T>
          </g>
        ))}
        <L p={[25, 160, 335, 160]} c={MUTED} w={1.5} />
        <T x={122} y={100} b s={12}>· 1,1</T>
        <T x={238} y={100} b s={12}>· 0,9</T>
        <T x={65} y={178} s={12}>башында</T>
        <T x={180} y={178} s={12}>+10%</T>
        <T x={295} y={178} s={12}>−10%</T>
      </>
    ),
  },
  "square-sum": {
    h: 215,
    body: (
      <>
        <rect x={95} y={30} width={110} height={110} fill="currentColor" opacity={0.75} />
        <rect x={205} y={30} width={60} height={110} fill="currentColor" opacity={0.25} />
        <rect x={95} y={140} width={110} height={60} fill="currentColor" opacity={0.25} />
        <rect x={205} y={140} width={60} height={60} fill={GOLD} opacity={0.75} />
        <rect x={95} y={30} width={170} height={170} fill="none" stroke={INK} strokeWidth={2} />
        <T x={150} y={91} s={20} b c="#fff">a²</T>
        <T x={235} y={90} s={16} b>ab</T>
        <T x={150} y={176} s={16} b>ab</T>
        <T x={235} y={176} s={16} b>b²</T>
        <T x={150} y={22} b>a</T>
        <T x={235} y={22} b>b</T>
        <T x={82} y={90} b>a</T>
        <T x={82} y={175} b>b</T>
      </>
    ),
  },
  disc: {
    h: 165,
    body: (
      <>
        {[
          { cx: 62, k: -1, t: "D > 0", n: "2 тамыр" },
          { cx: 180, k: 0, t: "D = 0", n: "1 тамыр" },
          { cx: 298, k: 0.8, t: "D < 0", n: "тамыры жок" },
        ].map(({ cx, k, t, n }) => (
          <g key={t}>
            <L p={[cx - 50, 85, cx + 50, 85]} c={MUTED} w={1.5} />
            <Curve d={plot((x) => x * x + k, -1.55, 1.55, cx, 85, 26, 24)} />
            {k === -1 && (
              <>
                <Dot x={cx - 26} y={85} c={GOLD} />
                <Dot x={cx + 26} y={85} c={GOLD} />
              </>
            )}
            {k === 0 && <Dot x={cx} y={85} c={GOLD} />}
            <T x={cx} y={135} b s={15}>{t}</T>
            <T x={cx} y={155} s={12} c={MUTED}>{n}</T>
          </g>
        ))}
      </>
    ),
  },
  intervals: {
    h: 125,
    body: (
      <>
        <rect x={20} y={66} width={100} height={12} fill="currentColor" opacity={0.25} />
        <rect x={245} y={66} width={95} height={12} fill="currentColor" opacity={0.25} />
        <L p={[20, 72, 340, 72]} />
        <path d="M340 72 l-9 -5 v10 z" fill={INK} />
        <path d="M22 40 Q75 20 120 72 Q182 118 245 72 Q290 20 336 36" fill="none" stroke="currentColor" strokeWidth={2.5} />
        <Dot x={120} y={72} open />
        <Dot x={245} y={72} open />
        <T x={108} y={98} b>−3</T>
        <T x={258} y={98} b>2</T>
        <T x={60} y={60} s={22} b c="currentColor">+</T>
        <T x={182} y={62} s={22} b>−</T>
        <T x={300} y={60} s={22} b c="currentColor">+</T>
        <T x={182} y={118} s={12} c={MUTED}>&gt; 0 керек болсо, «+» аралыктарды алабыз</T>
      </>
    ),
  },
  modulus: {
    h: 115,
    body: (
      <>
        <rect x={75} y={54} width={210} height={12} fill="currentColor" opacity={0.25} />
        <L p={[20, 60, 340, 60]} />
        {[-2, -1, 0, 1, 2, 3, 4, 5, 6].map((n) => (
          <g key={n}>
            <L p={[110 + n * 35, 55, 110 + n * 35, 65]} w={1.5} />
            <T x={110 + n * 35} y={86} b={n === 2 || n === -1 || n === 5}>{n < 0 ? `−${-n}` : n}</T>
          </g>
        ))}
        <Dot x={75} y={60} open />
        <Dot x={285} y={60} open />
        <Dot x={180} y={60} c={GOLD} />
        <path d="M178 42 H80 M182 42 H280" stroke={INK} strokeWidth={1.5} />
        <T x={128} y={34} b>3</T>
        <T x={232} y={34} b>3</T>
        <T x={180} y={108} s={12} c={MUTED}>2ден аралыгы 3төн кичине болгон сандар</T>
      </>
    ),
  },
  "ap-gp": {
    h: 185,
    body: (
      <>
        {[3, 7, 11, 15].map((v, i) => (
          <g key={v}>
            <rect x={18 + i * 36} y={145 - v * 2.2} width={26} height={v * 2.2} rx={4} fill={INK} opacity={0.75} />
            <T x={31 + i * 36} y={138 - v * 2.2} b>{v}</T>
          </g>
        ))}
        {[2, 6, 18, 54].map((v, i) => (
          <g key={v}>
            <rect x={206 + i * 36} y={145 - v * 2.2} width={26} height={v * 2.2} rx={4} fill="currentColor" />
            <T x={219 + i * 36} y={138 - v * 2.2} b>{v}</T>
          </g>
        ))}
        <L p={[10, 145, 160, 145]} c={MUTED} w={1.5} />
        <L p={[198, 145, 348, 145]} c={MUTED} w={1.5} />
        <T x={85} y={165} b>Арифметикалык</T>
        <T x={85} y={181} s={12} c={MUTED}>ар бир кадамда +4</T>
        <T x={273} y={165} b c="currentColor">Геометриялык</T>
        <T x={273} y={181} s={12} c={MUTED}>ар бир кадамда ×3</T>
      </>
    ),
  },
  meeting: {
    h: 130,
    body: (
      <>
        <L p={[30, 70, 330, 70]} c={GRID} w={6} />
        <L p={[30, 70, 210, 70]} c="currentColor" w={6} />
        <L p={[214, 70, 330, 70]} c={GOLD} w={6} />
        <Dot x={30} y={70} r={7} />
        <Dot x={330} y={70} r={7} c={GOLD} />
        <Dot x={211} y={70} r={8} c={INK} />
        <T x={120} y={52} b c="currentColor">60 км/саат →</T>
        <T x={272} y={52} b>← 40 км/саат</T>
        <T x={120} y={94}>180 км</T>
        <T x={272} y={94}>120 км</T>
        <T x={180} y={22} b>300 км</T>
        <T x={211} y={118} b>3 сааттан кийин жолугат</T>
      </>
    ),
  },
  mixture: {
    h: 165,
    body: (
      <>
        {[
          { x: 15, h: 56, salt: 8, c: "20 г туз", m: "200 г", p: "10%" },
          { x: 130, h: 80, salt: 20, c: "60 г туз", m: "300 г", p: "20%" },
          { x: 255, h: 104, salt: 22, c: "80 г туз", m: "500 г", p: "16%" },
        ].map((v) => (
          <g key={v.x}>
            <rect x={v.x} y={130 - v.h} width={84} height={v.h} fill="currentColor" opacity={0.2} />
            <rect x={v.x} y={130 - v.salt} width={84} height={v.salt} fill={GOLD} />
            <path d={`M${v.x} 18 V130 H${v.x + 84} V18`} fill="none" stroke={INK} strokeWidth={2.5} />
            <T x={v.x + 42} y={98} b>{v.p}</T>
            <T x={v.x + 42} y={147} b>{v.m}</T>
            <T x={v.x + 42} y={162} s={11} c={MUTED}>{v.c}</T>
          </g>
        ))}
        <T x={115} y={80} s={22} b>+</T>
        <T x={235} y={80} s={22} b>=</T>
      </>
    ),
  },
  pythagoras: {
    h: 262,
    body: (
      <g transform="translate(0 14)">
        <rect x={64} y={84} width={66} height={66} fill="currentColor" opacity={0.3} />
        <rect x={130} y={150} width={88} height={88} fill={GOLD} opacity={0.5} />
        <path d="M130 84 L218 150 L284 62 L196 -4 Z" fill="currentColor" opacity={0.7} />
        <path d="M130 84 V150 H218 Z" fill="#fff" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
        <path d="M130 138 h12 v12" fill="none" stroke={INK} strokeWidth={1.5} />
        <T x={97} y={123} b s={17}>9</T>
        <T x={174} y={201} b s={17}>16</T>
        <T x={207} y={80} b s={17} c="#fff">25</T>
        <T x={141} y={122} b>3</T>
        <T x={168} y={145} b>4</T>
        <T x={157} y={127} b>5</T>
        <T x={290} y={170} b>9 + 16 = 25</T>
        <T x={290} y={190} c={MUTED}>3² + 4² = 5²</T>
      </g>
    ),
  },
  "triangle-height": {
    h: 170,
    body: (
      <>
        <path d="M60 140 H300 L215 25 Z" fill="currentColor" fillOpacity={0.12} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
        <L p={[215, 27, 215, 140]} c="currentColor" w={2.5} d="6 5" />
        <path d="M215 128 h-12 v12" fill="none" stroke={INK} strokeWidth={1.5} />
        <T x={180} y={160} b s={15}>a — негизи</T>
        <T x={223} y={100} a="start" b s={15} c="currentColor">h</T>
        <T x={66} y={40} a="start" c={MUTED}>h ⊥ a</T>
      </>
    ),
  },
  similar: {
    h: 150,
    body: (
      <>
        <path d="M25 115 H115 L85 55 Z" fill="currentColor" fillOpacity={0.2} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
        <path d="M185 115 H320 L275 25 Z" fill="currentColor" fillOpacity={0.4} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
        <T x={70} y={134} b>жагы 2</T>
        <T x={252} y={134} b>жагы 3</T>
        <T x={76} y={104} b>S = 4x</T>
        <T x={260} y={92} b>S = 9x</T>
        <T x={148} y={84} s={18} b c={MUTED}>~</T>
      </>
    ),
  },
  quads: {
    h: 155,
    body: (
      <>
        <path d="M30 30 H112 L92 100 H10 Z" fill="currentColor" fillOpacity={0.15} stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
        <L p={[34, 32, 34, 100]} c="currentColor" d="5 4" />
        <T x={44} y={72} a="start" b c="currentColor">h</T>
        <T x={52} y={116} b>a</T>
        <path d="M180 20 L222 65 L180 110 L138 65 Z" fill="currentColor" fillOpacity={0.15} stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
        <L p={[180, 22, 180, 108]} c="currentColor" d="5 4" />
        <L p={[140, 65, 220, 65]} c="currentColor" d="5 4" />
        <T x={192} y={48} b c="currentColor">d₁</T>
        <T x={160} y={80} b c="currentColor">d₂</T>
        <path d="M272 30 H320 L350 100 H246 Z" fill="currentColor" fillOpacity={0.15} stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
        <L p={[285, 32, 285, 100]} c="currentColor" d="5 4" />
        <T x={295} y={72} a="start" b c="currentColor">h</T>
        <T x={296} y={22} b>b</T>
        <T x={298} y={116} b>a</T>
        <T x={60} y={142} s={12} b>Параллелограмм</T>
        <T x={180} y={142} s={12} b>Ромб</T>
        <T x={298} y={142} s={12} b>Трапеция</T>
      </>
    ),
  },
  "circle-angles": {
    h: 210,
    body: (
      <>
        <circle cx={95} cy={95} r={75} fill="none" stroke={INK} strokeWidth={2.2} />
        <path d="M46.8 152.5 L95 95 L143.2 152.5" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinejoin="round" />
        <path d="M46.8 152.5 L95 20 L143.2 152.5" fill="none" stroke={GOLD} strokeWidth={2.5} strokeLinejoin="round" />
        <path d="M46.8 152.5 A75 75 0 0 0 143.2 152.5" fill="none" stroke="currentColor" strokeWidth={5} />
        <Dot x={95} y={95} r={3} c={INK} />
        <T x={95} y={125} b c="currentColor">80°</T>
        <T x={95} y={64} b>40°</T>
        <T x={95} y={192} s={12}>ичтей бурч =</T>
        <T x={95} y={206} s={12}>борбордуктун жарымы</T>
        <circle cx={265} cy={95} r={75} fill="none" stroke={INK} strokeWidth={2.2} />
        <L p={[190, 95, 340, 95]} c="currentColor" w={2.5} />
        <path d="M190 95 L302.5 30 L340 95" fill="none" stroke={GOLD} strokeWidth={2.5} strokeLinejoin="round" />
        <path d="M292.1 36 L298.1 46.4 L308.5 40.4" fill="none" stroke={INK} strokeWidth={1.5} />
        <Dot x={265} y={95} r={3} c={INK} />
        <T x={292} y={64} b>90°</T>
        <T x={265} y={114} s={12}>диаметр</T>
        <T x={265} y={192} s={12}>диаметрге таянган</T>
        <T x={265} y={206} s={12}>бурч — дайыма 90°</T>
      </>
    ),
  },
  line: {
    h: 235,
    body: (
      <>
        <L p={[30, 200, 330, 200]} c={MUTED} w={1.5} />
        <L p={[80, 225, 80, 10]} c={MUTED} w={1.5} />
        <L p={[130, 128, 230, 128]} c={GOLD} w={3} />
        <L p={[230, 128, 230, 32]} c={GOLD} w={3} />
        <Curve d={plot((x) => 2 * x + 1, -0.9, 3.35, 80, 200, 50, 24)} />
        <Dot x={80} y={176} c={INK} />
        <Dot x={130} y={128} />
        <Dot x={230} y={32} />
        <T x={70} y={172} a="end" b>b = 1</T>
        <T x={122} y={120} a="end">A(1; 3)</T>
        <T x={222} y={28} a="end">B(3; 7)</T>
        <T x={180} y={146} b>оңго 2</T>
        <T x={238} y={86} a="start" b>өйдө 4</T>
        <T x={238} y={176} a="start" b c="currentColor">k = 4 : 2 = 2</T>
        <T x={336} y={204} a="start">x</T>
        <T x={92} y={18} a="start">y</T>
      </>
    ),
  },
  parabola: {
    h: 215,
    body: (
      <>
        <L p={[60, 150, 320, 150]} c={MUTED} w={1.5} />
        <L p={[100, 205, 100, 12]} c={MUTED} w={1.5} />
        <L p={[180, 20, 180, 200]} c={GRID} d="5 5" />
        <Curve d={plot((x) => x * x - 4 * x + 3, -0.2, 4.2, 100, 150, 40, 32)} />
        <Dot x={140} y={150} c={GOLD} />
        <Dot x={220} y={150} c={GOLD} />
        <Dot x={180} y={182} c={INK} />
        <Dot x={100} y={54} />
        <T x={132} y={168}>1</T>
        <T x={230} y={168}>3</T>
        <T x={92} y={58} a="end" b>c = 3</T>
        <T x={180} y={204} b>чокусу (2; −1)</T>
        <T x={258} y={140} a="start" s={12} c={MUTED}>тамырлары</T>
        <T x={326} y={154} a="start">x</T>
        <T x={110} y={20} a="start">y</T>
      </>
    ),
  },
  sohcah: {
    h: 200,
    body: (
      <>
        <path d="M45 160 H275 V35 Z" fill="currentColor" fillOpacity={0.08} />
        <L p={[45, 160, 275, 160]} c={GOLD} w={4} />
        <L p={[275, 160, 275, 35]} c="currentColor" w={4} />
        <L p={[45, 160, 275, 35]} c={INK} w={4} />
        <path d="M275 146 h-14 v14" fill="none" stroke={INK} strokeWidth={1.5} />
        <path d="M90 160 A45 45 0 0 0 84.5 138.5" fill="none" stroke={INK} strokeWidth={2} />
        <T x={104} y={150} s={16} b>α</T>
        <T x={160} y={182} b>жанаша катет</T>
        <T x={284} y={94} a="start" b c="currentColor">каршы</T>
        <T x={284} y={110} a="start" b c="currentColor">катет</T>
        <T x={140} y={80} b>гипотенуза</T>
      </>
    ),
  },
  "unit-circle": {
    h: 240,
    body: (
      <>
        <circle cx={180} cy={118} r={82} fill="currentColor" fillOpacity={0.07} stroke={INK} strokeWidth={2} />
        <L p={[70, 118, 292, 118]} c={MUTED} w={1.5} />
        <L p={[180, 225, 180, 12]} c={MUTED} w={1.5} />
        <L p={[180, 118, 232.7, 55.2]} w={2.5} />
        <L p={[180, 118, 232.7, 118]} c={GOLD} w={4} />
        <L p={[232.7, 118, 232.7, 55.2]} c="currentColor" w={4} />
        <Dot x={232.7} y={55.2} c={INK} />
        <T x={206} y={134} b s={12}>cos α</T>
        <T x={264} y={90} a="start" b s={12} c="currentColor">sin α</T>
        <T x={275} y={34} a="start" b>I</T>
        <T x={275} y={50} a="start" s={12}>sin +, cos +</T>
        <T x={85} y={34} a="end" b>II</T>
        <T x={85} y={50} a="end" s={12}>sin +, cos −</T>
        <T x={85} y={198} a="end" b>III</T>
        <T x={85} y={214} a="end" s={12}>sin −, cos −</T>
        <T x={275} y={198} a="start" b>IV</T>
        <T x={275} y={214} a="start" s={12}>sin −, cos +</T>
        <T x={298} y={122} a="start">x</T>
        <T x={190} y={16} a="start">y</T>
      </>
    ),
  },
};

export function LessonFigure({ name, caption }: { name: FigureName; caption: string }) {
  const f = FIGURES[name];
  return (
    <svg
      viewBox={`0 0 360 ${f.h}`}
      role="img"
      aria-label={caption.replace(/\*\*|[{}]/g, "")}
      className="mx-auto block h-auto w-full max-w-[520px]"
    >
      {f.body}
    </svg>
  );
}
