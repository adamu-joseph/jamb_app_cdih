import { useEffect, useState } from "react";
import { ArrowRight, BookOpen, Download, Sparkles } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { StudyShell } from "@/components/StudyShell";
import { SubjectIcon } from "@/components/SubjectIcon";
import { ensureDemoCollections } from "@/lib/question-db";
import { demoCollections } from "@/lib/questions";
import { readRecentSubjects, readStudyProgress, type StudyProgress } from "@/lib/study-session";
import { subjects, type SubjectId } from "@/lib/subjects";

interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CDIH JAMB Study | Home" },
      { name: "description", content: "Choose a JAMB subject and study free, clearly explained questions from CDIH JAMB Success Campus." },
      { property: "og:title", content: "CDIH JAMB Study | Home" },
      { property: "og:description", content: "Free, focused JAMB study resources from Community Digital Innovation Hub." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const [progress, setProgress] = useState<StudyProgress | null>(null);
  const [recentSubjects, setRecentSubjects] = useState<string[]>([]);
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null);

  useEffect(() => {
    void ensureDemoCollections();
    setProgress(readStudyProgress());
    setRecentSubjects(readRecentSubjects());

    const handleInstallPrompt = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as InstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", handleInstallPrompt);
    return () => window.removeEventListener("beforeinstallprompt", handleInstallPrompt);
  }, []);

  const continueCollection = demoCollections.find((collection) => collection.id === progress?.collectionId);
  const recent = recentSubjects
    .map((id) => subjects.find((subject) => subject.id === id))
    .filter((subject): subject is (typeof subjects)[number] => Boolean(subject));

  return (
    <StudyShell>
      <section className="home-welcome" aria-labelledby="welcome-title">
        <div className="flex items-center gap-2 text-sm font-semibold text-primary-foreground/80">
          <Sparkles className="size-4" aria-hidden="true" />
          <span>JAMB Success Campus</span>
        </div>
        <h1 id="welcome-title" className="mt-3 max-w-xl font-display text-3xl font-semibold leading-tight md:text-4xl">
          Learn to succeed in JAMB.
        </h1>
        <p className="mt-2 max-w-lg text-sm leading-6 text-primary-foreground/85 md:text-base">
          Choose a subject, take your time, and uncover each answer when you’re ready.
        </p>
        {installPrompt ? (
          <Button
            className="mt-5 bg-card text-foreground hover:bg-secondary"
            onClick={async () => {
              await installPrompt.prompt();
              await installPrompt.userChoice;
              setInstallPrompt(null);
            }}
          >
            <Download className="size-4" />
            Install app
          </Button>
        ) : null}
      </section>

      {progress ? (
        <section className="mt-7" aria-labelledby="continue-title">
          <div className="mb-3 flex items-end justify-between gap-3">
            <div>
              <p className="eyebrow">Pick up where you left off</p>
              <h2 id="continue-title" className="mt-1 text-xl font-semibold">Continue studying</h2>
            </div>
          </div>
          <Link
            to="/study/$collection"
            params={{ collection: progress.collectionId }}
            className="continue-row"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-secondary text-primary">
              <BookOpen className="size-5" aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-semibold">{continueCollection?.title ?? "Your last study collection"}</span>
              <span className="mt-0.5 block text-sm text-muted-foreground">
                Question {progress.questionNumber} · answers stay hidden until you reveal them
              </span>
            </span>
            <ArrowRight className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
          </Link>
        </section>
      ) : null}

      <section className="mt-8" aria-labelledby="subjects-title">
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <p className="eyebrow">Choose your next subject</p>
            <h2 id="subjects-title" className="mt-1 text-xl font-semibold">Your subjects</h2>
          </div>
          <Link to="/subjects" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
            All subjects <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {subjects.map((subject) => (
            <Link
              key={subject.id}
              to="/subjects/$subject"
              params={{ subject: subject.id }}
              data-subject={subject.id}
              className="subject-card group flex min-h-36 flex-col justify-between p-4 transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:min-h-40 md:p-5"
            >
              <SubjectIcon subjectId={subject.id} />
              <span className="mt-4 flex items-end justify-between gap-2">
                <span className="min-w-0">
                  <span className="block text-sm font-semibold leading-5 text-foreground">{subject.name}</span>
                  <span className="mt-1 block text-xs text-muted-foreground">3 demo questions</span>
                </span>
                <ArrowRight className="mb-0.5 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {recent.length > 0 ? (
        <section className="mt-8 border-t border-border pt-6" aria-labelledby="recent-title">
          <h2 id="recent-title" className="text-base font-semibold">Recently opened</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {recent.map((subject) => (
              <Link
                key={subject.id}
                to="/subjects/$subject"
                params={{ subject: subject.id as SubjectId }}
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-card px-3 text-sm font-medium hover:bg-muted"
              >
                <SubjectIcon subjectId={subject.id} />
                {subject.shortName}
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <div className="mt-8 flex items-center gap-2 border-t border-border pt-5 text-sm text-muted-foreground">
        <span className="demo-dot" aria-hidden="true" />
        <span>Sample questions are demonstrations, not official JAMB past questions.</span>
      </div>
    </StudyShell>
  );
}