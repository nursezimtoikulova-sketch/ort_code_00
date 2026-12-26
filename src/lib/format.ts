export function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const mm = String(m).padStart(2, "0");
  const ss = String(sec).padStart(2, "0");
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

export function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  if (m === 0) return `${s} сек`;
  return s === 0 ? `${m} мүн` : `${m} мүн ${s} сек`;
}

export function formatDate(d: Date | string): string {
  // Сервер кайсы алкакта иштебесин, убакыт Бишкек боюнча көрсөтүлөт (UTC+6)
  const date = new Date(new Date(d).getTime() + 6 * 60 * 60 * 1000);
  const months = [
    "январь",
    "февраль",
    "март",
    "апрель",
    "май",
    "июнь",
    "июль",
    "август",
    "сентябрь",
    "октябрь",
    "ноябрь",
    "декабрь",
  ];
  const hh = String(date.getUTCHours()).padStart(2, "0");
  const mm = String(date.getUTCMinutes()).padStart(2, "0");
  return `${date.getUTCDate()}-${months[date.getUTCMonth()]}, ${date.getUTCFullYear()} · ${hh}:${mm}`;
}

export type Level = {
  label: string;
  message: string;
  emoji: string;
  text: string;
  bg: string;
  ring: string;
};

/** Жыйынтык деңгээли (пайыз боюнча) */
export function levelOf(percent: number): Level {
  if (percent >= 85)
    return {
      label: "Эң сонун!",
      message: "Сен жогорку балл топтоого даяр экенсиң. Ушул ритмди сакта!",
      emoji: "🏆",
      text: "text-emerald-700",
      bg: "bg-emerald-50",
      ring: "#10b981",
    };
  if (percent >= 70)
    return {
      label: "Жакшы жыйынтык",
      message: "Абдан жакшы! Бир аз кошумча машыгуу менен эң жогорку баллга жетесиң.",
      emoji: "🎯",
      text: "text-sky-700",
      bg: "bg-sky-50",
      ring: "#0ea5e9",
    };
  if (percent >= 50)
    return {
      label: "Орточо деңгээл",
      message: "Негизи бар. Каталарыңды талдап, алсыз темаларды кайра кайтала.",
      emoji: "📈",
      text: "text-amber-700",
      bg: "bg-amber-50",
      ring: "#f59e0b",
    };
  if (percent >= 30)
    return {
      label: "Көбүрөөк даярдык керек",
      message: "Үмүтүңдү үзбө! Сабактарды кайра оку жана темалар боюнча тест чеч.",
      emoji: "💪",
      text: "text-orange-700",
      bg: "bg-orange-50",
      ring: "#f97316",
    };
  return {
    label: "Баштапкы деңгээл",
    message: "Эч нерсе эмес — баары башталгыч деңгээлден башталат. Сабактардан баштайлы!",
    emoji: "🌱",
    text: "text-rose-700",
    bg: "bg-rose-50",
    ring: "#f43f5e",
  };
}

/** ЖРТнын 245 баллдык шкаласы боюнча болжолдуу балл (расмий эмес) */
export function estimateOrtScore(percent: number): number {
  return Math.round((percent / 100) * 245);
}
