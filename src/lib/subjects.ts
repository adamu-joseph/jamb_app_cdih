export const subjects = [
  {
    id: "mathematics",
    name: "Mathematics",
    shortName: "Maths",
    description: "Work through numbers, patterns, and problem-solving.",
  },
  {
    id: "english",
    name: "English Language",
    shortName: "English",
    description: "Build confidence in comprehension, vocabulary, and grammar.",
  },
  {
    id: "chemistry",
    name: "Chemistry",
    shortName: "Chemistry",
    description: "Explore reactions, elements, and the world of matter.",
  },
  {
    id: "physics",
    name: "Physics",
    shortName: "Physics",
    description: "Understand motion, energy, and how the world works.",
  },
  {
    id: "biology",
    name: "Biology",
    shortName: "Biology",
    description: "Study living things and the systems that sustain them.",
  },
] as const;

export type SubjectId = (typeof subjects)[number]["id"];
export type Subject = (typeof subjects)[number];

export function getSubject(subjectId: string): Subject | undefined {
  return subjects.find((subject) => subject.id === subjectId);
}