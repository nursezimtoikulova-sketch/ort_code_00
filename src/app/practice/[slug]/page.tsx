import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Dumbbell } from "lucide-react";
import { buildPractice, getSubject } from "@/content";
import { PracticeRunner } from "@/components/PracticeRunner";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Тез машыгуу" };

export default async function PracticePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const subject = getSubject(slug);
  if (!subject) notFound();
  const items = buildPractice(subject.slug, 10);

  return (
    <>
      <section className={`relative overflow-hidden bg-gradient-to-br ${subject.gradient} text-white`}>
        <div className="ornament absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-4xl px-4 py-12 sm:px-6">
          <nav className="text-sm font-medium text-white/70" aria-label="Жол">
            <Link href={`/subjects/${subject.slug}`} className="hover:text-white">{subject.name}</Link>{" "}
            <span className="mx-1">/</span> <span className="text-white">Тез машыгуу</span>
          </nav>
          <h1 className="mt-4 flex items-center gap-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            <Dumbbell /> Тез машыгуу: {subject.name}
          </h1>
          <p className="mt-3 max-w-2xl text-white/85">
            {subject.slug === "reading"
              ? "Туш келди тандалган бир текст жана анын суроолору. Ар бир жоопко ошол замат түшүндүрмө көрсөтүлөт."
              : "Бардык тесттерден туш келди 10 суроо. Ар бир жоопко ошол замат түшүндүрмө көрсөтүлөт — убакыт чектелген эмес."}
          </p>
        </div>
      </section>
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <PracticeRunner
          key={items.map((i) => i.question.id).join("|")}
          items={items}
          theme={{
            solid: subject.solid,
            soft: subject.soft,
            text: subject.text,
            border: subject.border,
            name: subject.name,
            slug: subject.slug,
          }}
        />
      </div>
    </>
  );
}
