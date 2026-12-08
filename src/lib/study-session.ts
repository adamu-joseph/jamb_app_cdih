const progressKey = "cdih-jamb-study-progress";
const recentSubjectsKey = "cdih-jamb-recent-subjects";

export interface StudyProgress {
  collectionId: string;
  questionNumber: number;
  visitedQuestionNumbers: number[];
}

export function readStudyProgress(): StudyProgress | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(progressKey);
    if (!raw) return null;
    const value: unknown = JSON.parse(raw);
    if (typeof value !== "object" || value === null) return null;
    const record = value as Record<string, unknown>;
    if (
      typeof record["collectionId"] !== "string" ||
      typeof record["questionNumber"] !== "number" ||
      !Array.isArray(record["visitedQuestionNumbers"])
    ) {
      return null;
    }
    return {
      collectionId: record["collectionId"],
      questionNumber: record["questionNumber"],
      visitedQuestionNumbers: record["visitedQuestionNumbers"].filter(
        (number): number is number => typeof number === "number",
      ),
    };
  } catch {
    return null;
  }
}

export function saveStudyProgress(progress: StudyProgress): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(progressKey, JSON.stringify(progress));
}

export function readRecentSubjects(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(recentSubjectsKey);
    const value: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export function recordRecentSubject(subjectId: string): void {
  if (typeof window === "undefined") return;
  const recent = readRecentSubjects().filter((id) => id !== subjectId);
  window.localStorage.setItem(recentSubjectsKey, JSON.stringify([subjectId, ...recent].slice(0, 4)));
}