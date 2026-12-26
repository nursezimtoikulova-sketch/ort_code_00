import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTest, subjectOf, toPublicTest } from "@/content";
import { TestRunner } from "@/components/TestRunner";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const t = getTest(id);
  return { title: t ? `${t.title} — тест` : "Тест" };
}

export default async function TakeTestPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const test = getTest(id);
  if (!test) notFound();
  const s = subjectOf(test.subject);

  return (
    <TestRunner
      test={toPublicTest(test)}
      theme={{
        name: s.name,
        gradient: s.gradient,
        solid: s.solid,
        soft: s.soft,
        text: s.text,
        border: s.border,
      }}
    />
  );
}
