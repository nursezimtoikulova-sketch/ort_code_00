import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExamRunner } from "@/components/ExamRunner";
import { subjectOf, toPublicTest } from "@/content";
import { examTests, getExam } from "@/content/exam";

export const metadata: Metadata = { title: "Толук ЖРТ — тест" };

export default async function TakeExamPage({ params }: { params: Promise<{ id: string }> }) {
  const exam = getExam((await params).id);
  if (!exam) notFound();

  const parts = examTests(exam).map((test, i) => {
    const s = subjectOf(test.subject);
    return {
      name: exam.parts[i].name,
      test: toPublicTest(test),
      theme: {
        name: `${i + 1}-бөлүм / ${exam.parts.length}`,
        gradient: s.gradient,
        solid: s.solid,
        soft: s.soft,
        text: s.text,
        border: s.border,
      },
    };
  });

  return <ExamRunner examId={exam.id} title={exam.title} parts={parts} />;
}
