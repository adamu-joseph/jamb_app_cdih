import Dexie, { type Table } from "dexie";

import { demoCollections, demoQuestions } from "@/lib/questions";
import { questionImportSchema, type QuestionCollection, type StudyQuestion } from "@/lib/study-types";

class StudyDatabase extends Dexie {
  collections!: Table<QuestionCollection, string>;
  questions!: Table<StudyQuestion, string>;

  constructor() {
    super("cdih-jamb-study");
    this.version(1).stores({
      collections: "id, subjectId, year, source",
      questions: "id, collectionId, subjectId, year, questionNumber",
    });
  }
}

export const studyDatabase = new StudyDatabase();

export async function ensureDemoCollections(): Promise<void> {
  await studyDatabase.transaction("rw", studyDatabase.collections, studyDatabase.questions, async () => {
    for (const collection of demoCollections) {
      if (await studyDatabase.collections.get(collection.id)) continue;
      await studyDatabase.collections.put(collection);
      const questions = demoQuestions.filter((question) => question.collectionId === collection.id);
      await studyDatabase.questions.bulkPut(questions);
    }
  });
}

export async function listCollections(subjectId?: string): Promise<QuestionCollection[]> {
  const collections = subjectId
    ? await studyDatabase.collections.where("subjectId").equals(subjectId).toArray()
    : await studyDatabase.collections.toArray();
  return collections.sort((a, b) => b.year - a.year || a.title.localeCompare(b.title));
}

export async function getCollection(collectionId: string): Promise<QuestionCollection | undefined> {
  return studyDatabase.collections.get(collectionId);
}

export async function getQuestions(collectionId: string): Promise<StudyQuestion[]> {
  return studyDatabase.questions.where("collectionId").equals(collectionId).sortBy("questionNumber");
}

export async function importQuestionCollections(input: unknown): Promise<number> {
  const data = questionImportSchema.parse(input);
  const collectionIds = new Set(data.collections.map((collection) => collection.id));
  if (data.questions.some((question) => !collectionIds.has(question.collectionId))) {
    throw new Error("Every question must belong to a collection in this import.");
  }

  await studyDatabase.transaction("rw", studyDatabase.collections, studyDatabase.questions, async () => {
    for (const collection of data.collections) {
      await studyDatabase.collections.put(collection);
      await studyDatabase.questions.where("collectionId").equals(collection.id).delete();
    }
    await studyDatabase.questions.bulkPut(data.questions);
  });
  return data.collections.length;
}