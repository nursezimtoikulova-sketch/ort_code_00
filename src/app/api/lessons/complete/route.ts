import { sql } from "drizzle-orm";
import { getDb } from "@/db";
import { lessonProgress } from "@/db/schema";
import { getLesson, lessonKey } from "@/content";
import { ensureProfile, getOrCreatePid } from "@/lib/profile";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  let body: { subject?: unknown; slug?: unknown; quizScore?: unknown };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return Response.json({ error: "Туура эмес сурам" }, { status: 400 });
  }

  const lesson =
    typeof body.subject === "string" && typeof body.slug === "string"
      ? getLesson(body.subject, body.slug)
      : undefined;
  if (!lesson) return Response.json({ error: "Сабак табылган жок" }, { status: 404 });

  const score =
    typeof body.quizScore === "number" && Number.isFinite(body.quizScore)
      ? Math.max(0, Math.min(100, Math.round(body.quizScore)))
      : null;

  try {
    const pid = await getOrCreatePid();
    await ensureProfile(pid);
    const db = await getDb();
    await db
      .insert(lessonProgress)
      .values({ profileId: pid, lessonKey: lessonKey(lesson), quizScore: score })
      .onConflictDoUpdate({
        target: [lessonProgress.profileId, lessonProgress.lessonKey],
        set: {
          quizScore: sql`greatest(coalesce(${lessonProgress.quizScore}, 0), coalesce(${score}::int, 0))`,
        },
      });
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "Сактоо мүмкүн болгон жок" }, { status: 500 });
  }
}
