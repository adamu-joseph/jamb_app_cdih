import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { StudyShell } from "@/components/StudyShell";
import { SubjectIcon } from "@/components/SubjectIcon";
import { ensureDemoCollections, getQuestions, listCollections } from "@/lib/question-db";
import { type QuestionCollection } from "@/lib/study-types";
import { subjects } from "@/lib/subjects";

interface CollectionSummary {
  collection: QuestionCollection;
  count: number;
}

export const Route = createFileRoute("/subjects/")({
  head: () => ({
    meta: [
      { title: "Choose a subject | CDIH JAMB Study" },
      { name: "description", content: "Browse Mathematics, English Language, Chemistry, Physics, and Biology study collections." },
      { property: "og:title", content: "Choose a subject | CDIH JAMB Study" },
      { property: "og:description", content: "Five JAMB subjects, with free study collections from CDIH." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SubjectsPage,
});

function SubjectsPage() {
  const [collectionCounts, setCollectionCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    let active = true;
    void ensureDemoCollections()
      .then(() => listCollections())
      .then(async (collections) => {
        const summaries: CollectionSummary[] = await Promise.all(
          collections.map(async (collection) => ({
            collection,
            count: (await getQuestions(collection.id)).length,
          })),
        );
        if (active) {
          setCollectionCounts(Object.fromEntries(summaries.map(({ collection, count }) => [collection.subjectId, count])));
        }
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <StudyShell>
      <div className="mb-7">
        <p className="eyebrow">JAMB Success Campus</p>
        <h1 className="mt-1 font-display text-3xl font-semibold">Choose a subject</h1>
        <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
          Start with a subject you want to understand better. You can reveal each answer whenever you’re ready.
        </p>
      </div>

      <div className="space-y-3">
        {subjects.map((subject) => (
          <Link
            key={subject.id}
            to="/subjects/$subject"
            params={{ subject: subject.id }}
            data-subject={subject.id}
            className="subject-list-row group flex items-center gap-4 p-4 transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <SubjectIcon subjectId={subject.id} size="large" />
            <span className="min-w-0 flex-1">
              <span className="block font-semibold">{subject.name}</span>
              <span className="mt-1 block text-sm text-muted-foreground">{subject.description}</span>
            </span>
            <span className="hidden shrink-0 text-right text-sm text-muted-foreground sm:block">
              {collectionCounts[subject.id] ?? "—"} questions
            </span>
            <ArrowRight className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        ))}
      </div>
    </StudyShell>
  );
}