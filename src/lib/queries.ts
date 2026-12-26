import { and, desc, eq, sql } from "drizzle-orm";
import { getDb } from "@/db";
import { createHash } from "node:crypto";
import { RUN_ID_RE } from "@/content/exam";
import { attempts, lessonProgress, profiles } from "@/db/schema";

export type AttemptRow = typeof attempts.$inferSelect;

export async function getProfile(pid: string | null) {
  if (!pid) return null;
  try {
    const rows = await (await getDb()).select().from(profiles).where(eq(profiles.id, pid)).limit(1);
    return rows[0] ?? null;
  } catch {
    return null;
  }
}

export async function getAttemptsForProfile(pid: string | null, limit = 200): Promise<AttemptRow[]> {
  if (!pid) return [];
  try {
    return await (await getDb())
      .select()
      .from(attempts)
      .where(eq(attempts.profileId, pid))
      .orderBy(desc(attempts.createdAt))
      .limit(limit);
  } catch {
    return [];
  }
}

export async function getAttempt(id: string): Promise<AttemptRow | null> {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  try {
    const rows = await (await getDb()).select().from(attempts).where(eq(attempts.id, id)).limit(1);
    return rows[0] ?? null;
  } catch {
    return null;
  }
}

export async function getCompletedLessons(pid: string | null): Promise<Map<string, number | null>> {
  const map = new Map<string, number | null>();
  if (!pid) return map;
  try {
    const rows = await (await getDb()).select().from(lessonProgress).where(eq(lessonProgress.profileId, pid));
    for (const r of rows) map.set(r.lessonKey, r.quizScore);
  } catch {
    /* DB убактылуу жеткиликсиз болсо, бош көрсөтөбүз */
  }
  return map;
}

export async function getBestByTest(pid: string | null): Promise<Map<string, number>> {
  const map = new Map<string, number>();
  if (!pid) return map;
  try {
    const rows = await (await getDb())
      .select({
        testId: attempts.testId,
        best: sql<number>`max(${attempts.percent})`.mapWith(Number),
      })
      .from(attempts)
      .where(eq(attempts.profileId, pid))
      .groupBy(attempts.testId);
    for (const r of rows) map.set(r.testId, r.best);
  } catch {
    /* ignore */
  }
  return map;
}

/** Бир толук ЖРТнын бөлүмдөрү (ээсине гана көрүнөт) */
export async function getExamRun(pid: string | null, run: string): Promise<AttemptRow[]> {
  if (!pid || !RUN_ID_RE.test(run)) return [];
  try {
    return await (await getDb())
      .select()
      .from(attempts)
      .where(and(eq(attempts.profileId, pid), eq(attempts.examRun, run)));
  } catch {
    return [];
  }
}

export type LeaderRow = {
  /** Профилдин чыныгы ID'си эмес: ал cookie болгондуктан браузерге жөнөтүлбөйт */
  key: string;
  isMe: boolean;
  name: string | null;
  grade: number | null;
  tests: number;
  points: number;
  avg: number;
};

export async function getLeaderboard(pid: string | null, limit = 30): Promise<LeaderRow[]> {
  try {
    const res = await (await getDb()).execute(sql`
      select p.id as id,
             p.display_name as name,
             p.grade as grade,
             count(*)::int as tests,
             sum(b.best)::int as points,
             round(avg(b.best))::int as avg
      from (
        select profile_id, test_id, max(percent) as best
        from attempts
        group by profile_id, test_id
      ) b
      join profiles p on p.id = b.profile_id
      group by p.id, p.display_name, p.grade
      order by points desc, tests desc
      limit ${limit}
    `);
    const rows = res.rows as unknown as (Omit<LeaderRow, "key" | "isMe"> & { id: string })[];
    return rows.map(({ id, ...r }) => ({
      ...r,
      key: createHash("sha256").update(id).digest("hex").slice(0, 12),
      isMe: id === pid,
    }));
  } catch {
    return [];
  }
}

export async function lessonDone(pid: string, key: string): Promise<boolean> {
  try {
    const rows = await (await getDb())
      .select({ id: lessonProgress.id })
      .from(lessonProgress)
      .where(and(eq(lessonProgress.profileId, pid), eq(lessonProgress.lessonKey, key)))
      .limit(1);
    return rows.length > 0;
  } catch {
    return false;
  }
}
