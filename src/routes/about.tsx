import { BookOpenCheck, Heart, ShieldCheck } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { StudyShell } from "@/components/StudyShell";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About CDIH JAMB Study | Community Digital Innovation Hub" },
      { name: "description", content: "Learn about CDIH JAMB Study, a free learning initiative for students preparing for UTME." },
      { property: "og:title", content: "About CDIH JAMB Study" },
      { property: "og:description", content: "Free education. Accessible learning. Better JAMB preparation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <StudyShell>
      <div className="about-mark" aria-hidden="true">C</div>
      <p className="eyebrow mt-5">Community Digital Innovation Hub</p>
      <h1 className="mt-1 font-display text-3xl font-semibold">Learn to succeed in JAMB.</h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
        CDIH JAMB Study is provided free of charge by the Community Digital Innovation Hub through the JAMB Success Campus Programme. It helps students prepare for the UTME with accessible study questions and explanations—without a subscription or student account.
      </p>

      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        <article className="about-value p-4">
          <Heart className="size-5 text-accent" aria-hidden="true" />
          <h2 className="mt-3 font-semibold">Free to study</h2>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">No payment and no sign-up required.</p>
        </article>
        <article className="about-value p-4">
          <BookOpenCheck className="size-5 text-primary" aria-hidden="true" />
          <h2 className="mt-3 font-semibold">Study at your pace</h2>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">Think through each question before revealing its answer.</p>
        </article>
        <article className="about-value p-4">
          <ShieldCheck className="size-5 text-success" aria-hidden="true" />
          <h2 className="mt-3 font-semibold">Available offline</h2>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">Saved question collections stay on this device.</p>
        </article>
      </div>
      <p className="mt-8 border-t border-border pt-5 text-xs leading-5 text-muted-foreground">
        Demonstration questions are original examples for exploring the app. They are not authentic JAMB past questions.
      </p>
    </StudyShell>
  );
}