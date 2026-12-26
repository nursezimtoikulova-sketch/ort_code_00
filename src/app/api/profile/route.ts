import { getDb } from "@/db";
import { profiles } from "@/db/schema";
import { getOrCreatePid } from "@/lib/profile";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  let body: { displayName?: unknown; grade?: unknown };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return Response.json({ error: "Туура эмес сурам" }, { status: 400 });
  }

  const nameRaw = typeof body.displayName === "string" ? body.displayName.trim() : "";
  const displayName = nameRaw.slice(0, 40) || null;
  const gradeNum = typeof body.grade === "number" ? body.grade : Number(body.grade);
  const grade = [9, 10, 11].includes(gradeNum) ? gradeNum : null;

  try {
    const pid = await getOrCreatePid();
    const db = await getDb();
    await db
      .insert(profiles)
      .values({ id: pid, displayName, grade })
      .onConflictDoUpdate({ target: profiles.id, set: { displayName, grade } });
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "Сактоо мүмкүн болгон жок" }, { status: 500 });
  }
}
