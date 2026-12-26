import { cookies } from "next/headers";
import { randomUUID } from "node:crypto";
import { getDb } from "@/db";
import { profiles } from "@/db/schema";

export const PID_COOKIE = "ort_pid";
const PID_RE = /^[a-zA-Z0-9-]{16,64}$/;

export function isValidPid(v: string | undefined | null): v is string {
  return !!v && PID_RE.test(v);
}

/** Cookie ичиндеги профиль идентификаторун окуйт (жок болсо null) */
export async function getPid(): Promise<string | null> {
  const store = await cookies();
  const v = store.get(PID_COOKIE)?.value;
  return isValidPid(v) ? v : null;
}

/** API маршруттар үчүн: cookie жок болсо жаңысын түзүп коёт */
export async function getOrCreatePid(): Promise<string> {
  const store = await cookies();
  const v = store.get(PID_COOKIE)?.value;
  if (isValidPid(v)) return v;
  const pid = randomUUID();
  store.set(PID_COOKIE, pid, {
    path: "/",
    maxAge: 60 * 60 * 24 * 730,
    sameSite: "lax",
    httpOnly: false,
  });
  return pid;
}

export async function ensureProfile(pid: string): Promise<void> {
  const db = await getDb();
  await db.insert(profiles).values({ id: pid }).onConflictDoNothing();
}
