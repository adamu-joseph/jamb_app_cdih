import { Atom, BookOpenText, Calculator, FlaskConical, Leaf, type LucideIcon } from "lucide-react";

import type { SubjectId } from "@/lib/subjects";

const icons: Record<SubjectId, LucideIcon> = {
  mathematics: Calculator,
  english: BookOpenText,
  chemistry: FlaskConical,
  physics: Atom,
  biology: Leaf,
};

interface SubjectIconProps {
  subjectId: SubjectId;
  size?: "small" | "large";
}

export function SubjectIcon({ subjectId, size = "small" }: SubjectIconProps) {
  const Icon = icons[subjectId];
  return (
    <span
      aria-hidden="true"
      className={`subject-icon ${size === "large" ? "subject-icon-large" : "subject-icon-small"}`}
      data-subject={subjectId}
    >
      <Icon />
    </span>
  );
}