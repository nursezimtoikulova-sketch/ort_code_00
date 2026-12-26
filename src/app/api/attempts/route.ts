import { and, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { attempts } from "@/db/schema";
import { getTest, questionsOf } from "@/content";
import { getExam, RUN_ID_RE } from "@/content/exam";
import { ensureProfile, getOrCreatePid } from "@/lib/profile";

export const dynamic = "force-dynamic";

type Body = {
  testId?: unknown;
  answers?: unknown;
  durationSec?: unknown;
  examId?: unknown;
  examRun?: unknown;
};

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return Response.json({ error: "Туура эмес сурам" }, { status: 400 });
  }

  const test = typeof body.testId === "string" ? getTest(body.testId) : undefined;
  if (!test) return Response.json({ error: "Тест табылган жок" }, { status: 404 });

  // Толук ЖРТнын бөлүгү катары тапшырылса
  let examId: string | null = null;
  let examRun: string | null = null;
  if (body.examId !== undefined || body.examRun !== undefined) {
    const exam = typeof body.examId === "string" ? getExam(body.examId) : undefined;
    if (
      !exam ||
      !exam.parts.some((p) => p.testId === test.id) ||
      typeof body.examRun !== "string" ||
      !RUN_ID_RE.test(body.examRun)
    ) {
      return Response.json({ error: "Туура эмес сурам" }, { status: 400 });
    }
    examId = exam.id;
    examRun = body.examRun;
  }

  const raw = (body.answers && typeof body.answers === "object" ? body.answers : {}) as Record<
    string,
    unknown
  >;

  const questions = questionsOf(test);
  const clean: Record<string, number | null> = {};
  let correct = 0;
  let wrong = 0;
  let skipped = 0;

  for (const qn of questions) {
    const v = raw[qn.id];
    if (typeof v === "number" && Number.isInteger(v) && v >= 0 && v < qn.options.length) {
      clean[qn.id] = v;
      if (v === qn.answer) correct++;
      else wrong++;
    } else {
      clean[qn.id] = null;
      skipped++;
    }
  }

  const total = questions.length;
  const percent = Math.round((correct / total) * 100);
  const maxSec = test.durationMin * 60 * 2;
  const durationSec = Math.min(
    maxSec,
    Math.max(0, Math.round(typeof body.durationSec === "number" ? body.durationSec : 0)),
  );

  try {
    const pid = await getOrCreatePid();
    await ensureProfile(pid);
    const db = await getDb();
    const [row] = await db
      .insert(attempts)
      .values({
        profileId: pid,
        testId: test.id,
        subject: test.subject,
        correct,
        wrong,
        skipped,
        total,
        percent,
        durationSec,
        examId,
        examRun,
        answers: clean,
      })
      .onConflictDoNothing()
      .returning({ id: attempts.id });

    if (row) return Response.json({ id: row.id });

    // Бул бөлүм мурда эле сакталган (мисалы, жооп интернеттен улам жетпей калган)
    const [prev] = examRun
      ? await db
          .select({ id: attempts.id })
          .from(attempts)
          .where(
            and(
              eq(attempts.profileId, pid),
              eq(attempts.examRun, examRun),
              eq(attempts.testId, test.id),
            ),
          )
          .limit(1)
      : [];
    if (!prev) throw new Error("attempt not saved");
    return Response.json({ id: prev.id });
  } catch {
    return Response.json({ error: "Жыйынтыкты сактоо мүмкүн болгон жок" }, { status: 500 });
  }
}
