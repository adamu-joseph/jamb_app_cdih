import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpenCheck } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { StudyShell } from "@/components/StudyShell";
import { SubjectIcon } from "@/components/SubjectIcon";
import { ensureDemoCollections, getQuestions, listCollections } from "@/lib/question-db";
import { recordRecentSubject } from "@/lib/study-session";
import { getSubject } from "@/lib/subjects";
import type { QuestionCollection } from "@/lib/study-types";

interface CollectionSummary {
  collection: QuestionCollection;
  count: number;
}

export const Route = createFileRoute("/subjects/$subject")({
  head: ({ params }) => {
    const subject = getSubject(params.subject);
    const title = subject ? `${subject.name} study collections | CDIH JAMB Study` : "Subject not found | CDIH JAMB Study";
    const description = subject
      ? `Browse ${subject.name} question collections and study at your own pace with CDIH JAMB Study.`
      : "Browse free JAMB study subjects from CDIH JAMB Success Campus.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: SubjectPage,
});

function SubjectPage() {
  const { subject: subjectId } = Route.useParams();
  const subject = getSubject(subjectId);
  const [collections, setCollections] = useState<CollectionSummary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let active = true;
    void ensureDemoCollections()
      .then(() => listCollections(subjectId))
      .then(async (items) => {
        const summaries = await Promise.all(
          items.map(async (collection) => ({ collection, count: (await getQuestions(collection.id)).length })),
        );
        if (active) {
          setCollections(summaries);
          setIsLoading(false);
          recordRecentSubject(subjectId);
        }
      })
      .catch(() => {
        if (active) {
          setHasError(true);
          setIsLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, [subjectId]);

  if (!subject) {
    return (
      <StudyShell>
        <h1 className="font-display text-3xl font-semibold">Subject not found</h1>
        <p className="mt-2 text-muted-foreground">Choose one of the available study subjects.</p>
        <Button asChild className="mt-5"><Link to="/subjects"><ArrowLeft /> Back to subjects</Link></Button>
      </StudyShell>
    );
  }

  return (
    <StudyShell>
      <Link to="/subjects" className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" aria-hidden="true" /> All subjects
      </Link>
      <section className="mt-6 border-b border-border pb-6">
        <SubjectIcon subjectId={subject.id} size="large" />
        <p className="eyebrow mt-4">Subject</p>
        <h1 className="mt-1 font-display text-3xl font-semibold">{subject.name}</h1>
        <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">{subject.description}</p>
      </section>

      <section className="mt-7" aria-labelledby="collections-title">
        <div className="mb-4">
          <p className="eyebrow">Study collections</p>
          <h2 id="collections-title" className="mt-1 text-xl font-semibold">Available years</h2>
        </div>
        {isLoading ? <p className="py-8 text-sm text-muted-foreground">Loading your saved collections…</p> : null}
        {hasError ? (
          <div className="empty-state">
            <p className="font-semibold">Collections couldn’t be opened.</p>
            <p className="mt-1 text-sm text-muted-foreground">Try again after the app has loaded its local study content.</p>
          </div>
        ) : null}
        {!isLoading && !hasError && collections.length === 0 ? (
          <div className="empty-state">There are no collections for this subject yet.</div>
        ) : null}
        <div className="space-y-3">
          {collections.map(({ collection, count }) => (
            <article key={collection.id} className="collection-row flex flex-wrap items-center justify-between gap-4 p-4 md:p-5">
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-secondary text-primary">
                  <BookOpenCheck className="size-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-semibold">{collection.year} study collection</p>
                  <p className="mt-1 text-sm text-muted-foreground">{count} questions · Available offline</p>
                </div>
              </div>
              <Button asChild>
                <Link to="/study/$collection" params={{ collection: collection.id }}>
                  Start studying <ArrowRight />
                </Link>
              </Button>
            </article>
          ))}
        </div>
      </section>
    </StudyShell>
  );
}