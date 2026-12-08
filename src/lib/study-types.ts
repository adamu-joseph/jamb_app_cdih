import { z } from "zod";

export const answerKeySchema = z.enum(["A", "B", "C", "D"]);

export const studyQuestionSchema = z.object({
  id: z.string().min(1),
  collectionId: z.string().min(1),
  subjectId: z.string().min(1),
  year: z.number().int().min(1960).max(2100),
  questionNumber: z.number().int().positive(),
  questionText: z.string().min(1),
  options: z.object({
    A: z.string().min(1),
    B: z.string().min(1),
    C: z.string().min(1),
    D: z.string().min(1),
  }),
  correctAnswer: answerKeySchema,
  explanation: z.string().optional(),
  passage: z.string().optional(),
  imageUrl: z.string().optional(),
  imageAlt: z.string().optional(),
});

export const questionCollectionSchema = z.object({
  id: z.string().min(1),
  subjectId: z.string().min(1),
  year: z.number().int().min(1960).max(2100),
  title: z.string().min(1),
  description: z.string().optional(),
  source: z.enum(["demonstration", "provided"]),
});

export const questionImportSchema = z.object({
  collections: z.array(questionCollectionSchema).min(1),
  questions: z.array(studyQuestionSchema).min(1),
});

export type AnswerKey = z.infer<typeof answerKeySchema>;
export type StudyQuestion = z.infer<typeof studyQuestionSchema>;
export type QuestionCollection = z.infer<typeof questionCollectionSchema>;
export type QuestionImport = z.infer<typeof questionImportSchema>;