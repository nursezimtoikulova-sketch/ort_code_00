import {
  index,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

/** Аноним окуучунун профили (браузердеги cookie аркылуу аныкталат) */
export const profiles = pgTable("profiles", {
  id: text("id").primaryKey(),
  displayName: text("display_name"),
  grade: integer("grade"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

/** Тест тапшыруу аракеттери */
export const attempts = pgTable("attempts", {
  id: uuid("id").defaultRandom().primaryKey(),
  profileId: text("profile_id")
    .notNull()
    .references(() => profiles.id, { onDelete: "cascade" }),
  testId: text("test_id").notNull(),
  subject: text("subject").notNull(),
  correct: integer("correct").notNull(),
  wrong: integer("wrong").notNull(),
  skipped: integer("skipped").notNull(),
  total: integer("total").notNull(),
  percent: integer("percent").notNull(),
  durationSec: integer("duration_sec").notNull(),
  /** Толук ЖРТнын бир өтүүсүнө тиешелүү болсо: варианттын жана өтүүнүн ID'си */
  examId: text("exam_id"),
  examRun: uuid("exam_run"),
  answers: jsonb("answers").$type<Record<string, number | null>>().notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (t) => [
  index("attempts_profile_idx").on(t.profileId, t.createdAt),
  // Толук ЖРТда ар бир бөлүм бир гана жолу тапшырылат
  uniqueIndex("attempts_exam_part_unique").on(t.profileId, t.examRun, t.testId),
]);

/** Бүтүрүлгөн сабактар */
export const lessonProgress = pgTable(
  "lesson_progress",
  {
    id: serial("id").primaryKey(),
    profileId: text("profile_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    lessonKey: text("lesson_key").notNull(),
    quizScore: integer("quiz_score"),
    completedAt: timestamp("completed_at").defaultNow().notNull(),
  },
  (t) => [uniqueIndex("lesson_progress_unique").on(t.profileId, t.lessonKey)],
);
