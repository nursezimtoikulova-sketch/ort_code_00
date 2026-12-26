import type { ReactNode } from "react";

/**
 * Жеңил форматтоо:
 *  **калың**, ==белгилөө==, {алым|бөлүүчү} — бөлчөк, ^{даража}, _{индекс}, \n — жаңы сап.
 */

function findClose(s: string, start: number): number {
  let depth = 0;
  for (let i = start; i < s.length; i++) {
    if (s[i] === "{") depth++;
    else if (s[i] === "}") {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function topBar(inner: string): number {
  let depth = 0;
  for (let i = 0; i < inner.length; i++) {
    const c = inner[i];
    if (c === "{") depth++;
    else if (c === "}") depth--;
    else if (c === "|" && depth === 0) return i;
  }
  return -1;
}

function parse(s: string, kp: string): ReactNode[] {
  const out: ReactNode[] = [];
  let buf = "";
  let n = 0;
  const key = () => `${kp}-${n++}`;
  const flush = () => {
    if (buf) {
      out.push(buf);
      buf = "";
    }
  };

  let i = 0;
  while (i < s.length) {
    const c = s[i];

    if (c === "*" && s[i + 1] === "*") {
      const end = s.indexOf("**", i + 2);
      if (end > -1) {
        flush();
        const k = key();
        out.push(
          <strong key={k} className="font-bold text-slate-900">
            {parse(s.slice(i + 2, end), k)}
          </strong>,
        );
        i = end + 2;
        continue;
      }
    }

    if (c === "=" && s[i + 1] === "=") {
      const end = s.indexOf("==", i + 2);
      if (end > -1) {
        flush();
        const k = key();
        out.push(
          <mark key={k} className="rounded bg-gold-300/70 px-1 font-semibold text-ink-900">
            {parse(s.slice(i + 2, end), k)}
          </mark>,
        );
        i = end + 2;
        continue;
      }
    }

    if ((c === "^" || c === "_") && s[i + 1] === "{") {
      const end = findClose(s, i + 1);
      if (end > -1) {
        flush();
        const k = key();
        const inner = parse(s.slice(i + 2, end), k);
        out.push(
          c === "^" ? (
            <sup key={k} className="text-[0.7em]">
              {inner}
            </sup>
          ) : (
            <sub key={k} className="text-[0.7em]">
              {inner}
            </sub>
          ),
        );
        i = end + 1;
        continue;
      }
    }

    if (c === "{") {
      const end = findClose(s, i);
      if (end > -1) {
        const inner = s.slice(i + 1, end);
        const bar = topBar(inner);
        if (bar > -1) {
          flush();
          const k = key();
          out.push(
            <span
              key={k}
              className="mx-0.5 inline-flex flex-col items-center align-middle text-[0.86em] leading-tight"
            >
              <span className="border-b border-current px-1 pb-px">
                {parse(inner.slice(0, bar), k + "n")}
              </span>
              <span className="px-1 pt-px">{parse(inner.slice(bar + 1), k + "d")}</span>
            </span>,
          );
          i = end + 1;
          continue;
        }
      }
    }

    if (c === "\n") {
      flush();
      out.push(<br key={key()} />);
      i++;
      continue;
    }

    buf += c;
    i++;
  }
  flush();
  return out;
}

export function RichText({ text, className }: { text: string; className?: string }) {
  return <span className={className}>{parse(text, "r")}</span>;
}
