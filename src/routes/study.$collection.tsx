import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Eye, EyeOff } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { MathText } from "@/components/MathText";
import { StudyShell } from "@/components/StudyShell";
import { Button } from "@/components/ui/button";
import { ensureDemoCollections, getCollection, getQuestions } from "@/lib/question-db";
import { readStudyProgress, recordRecentSubject, saveStudyProgress } from "@/lib/study-session";
import { getSubject } from "@/lib/subjects";
import type { AnswerKey, QuestionCollection, StudyQuestion } from "@/lib/study-types";

export const Route = createFileRoute("/study/$collection")({
  head: ({ params }) => {
    const collectionName = params.collection.replaceAll("-", " ");
    const title = `Study ${collectionName} | CDIH JAMB Study`;
    const description = "Read JAMB study questions, reveal answers when you’re ready, and review clear explanations.";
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
  component: StudyPage,
});

function StudyPage() {
  const { collection: collectionId } = Route.useParams();
  const [collection, setCollection] = useState<QuestionCollection | null>(null);
  const [questions, setQuestions] = useState<StudyQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visitedQuestionNumbers, setVisitedQuestionNumbers] = useState<number[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<AnswerKey | null>(null);
  const [isAnswerVisible, setIsAnswerVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    setHasError(false);
    void ensureDemoCollections()
      .then(async () => {
        const loadedCollection = await getCollection(collectionId);
        if (!loadedCollection) throw new Error("Collection not found");
        const loadedQuestions = await getQuestions(collectionId);
        if (loadedQuestions.length === 0) throw new Error("No questions in collection");
        if (!active) return;

        const saved = readStudyProgress();
        const savedIndex = saved?.collectionId === collectionId
          ? loadedQuestions.findIndex((question) => question.questionNumber === saved.questionNumber)
          : -1;
        const startIndex = savedIndex >= 0 ? savedIndex : 0;
        const currentQuestion = loadedQuestions[startIndex];
        setCollection(loadedCollection);
        setQuestions(loadedQuestions);
        setCurrentIndex(startIndex);
        setVisitedQuestionNumbers(
          Array.from(new Set([...(saved?.collectionId === collectionId ? saved.visitedQuestionNumbers : []), ...(currentQuestion ? [currentQuestion.questionNumber] : [])])),
        );
        setSelectedAnswer(null);
        setIsAnswerVisible(false);
        setIsLoading(false);
        recordRecentSubject(loadedCollection.subjectId);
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
  }, [collectionId]);

  const currentQuestion = questions[currentIndex];

  useEffect(() => {
    if (!collection || !currentQuestion) return;
    saveStudyProgress({
      collectionId: collection.id,
      questionNumber: currentQuestion.questionNumber,
      visitedQuestionNumbers,
    });
  }, [collection, currentQuestion, visitedQuestionNumbers]);

  function moveToQuestion(index: number) {
    const nextQuestion = questions[index];
    if (!nextQuestion) return;
    setCurrentIndex(index);
    setVisitedQuestionNumbers((visited) =>
      visited.includes(nextQuestion.questionNumber) ? visited : [...visited, nextQuestion.questionNumber],
    );
    setSelectedAnswer(null);
    setIsAnswerVisible(false);
  }

  if (isLoading) {
    return <StudyShell><p className="py-12 text-center text-sm text-muted-foreground">Opening your saved questions…</p></StudyShell>;
  }
  if (hasError || !collection || !currentQuestion) {
    return (
      <StudyShell>
        <div className="empty-state">
          <h1 className="font-display text-2xl font-semibold">This collection isn’t available</h1>
          <p className="mt-2 text-sm text-muted-foreground">Choose a subject to see the study collections saved on this device.</p>
          <Button asChild className="mt-5"><Link to="/subjects"><ArrowLeft /> Browse subjects</Link></Button>
        </div>
      </StudyShell>
    );
  }

  const subject = getSubject(collection.subjectId);
  const answerOptions: [AnswerKey, string][] = [
    ["A", currentQuestion.options.A],
    ["B", currentQuestion.options.B],
    ["C", currentQuestion.options.C],
    ["D", currentQuestion.options.D],
  ];

  return (
    <StudyShell>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/subjects/$subject"
          params={{ subject: collection.subjectId }}
          className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden="true" /> {subject?.name ?? "Subject"}
        </Link>
        <span className="text-sm font-medium text-muted-foreground">{collection.year} · Study mode</span>
      </div>

      <div className="mt-5 flex flex-wrap items-end justify-between gap-3 border-b border-border pb-4">
        <div>
          <p className="eyebrow">{subject?.name ?? "Study collection"}</p>
          <h1 className="mt-1 text-lg font-semibold">Question {currentQuestion.questionNumber} of {questions.length}</h1>
        </div>
        <span className="demo-label">Demonstration · Not authentic JAMB past questions</span>
      </div>

      {currentQuestion.passage ? (
        <section className="passage-panel mt-5 p-4 md:p-5" aria-labelledby="passage-title">
          <h2 id="passage-title" className="text-sm font-semibold">Read the passage</h2>
          <p className="mt-2 whitespace-pre-line text-sm leading-7 text-foreground/90">{currentQuestion.passage}</p>
        </section>
      ) : null}

      <article className="question-panel mt-4 p-4 md:p-6">
        <p className="eyebrow">Question {currentQuestion.questionNumber}</p>
        <div className="question-copy mt-3 text-base font-medium leading-7 md:text-lg">
          <MathText>{currentQuestion.questionText}</MathText>
        </div>
        {currentQuestion.imageUrl ? (
          <img className="mt-4 max-h-72 w-full rounded-md object-contain" src={currentQuestion.imageUrl} alt={currentQuestion.imageAlt ?? "Question illustration"} loading="lazy" />
        ) : null}

        <div className="mt-5 space-y-2.5" role="group" aria-label="Answer options">
          {answerOptions.map(([key, text]) => {
            const isCorrect = isAnswerVisible && key === currentQuestion.correctAnswer;
            const isSelected = selectedAnswer === key;
            return (
              <Button
                key={key}
                type="button"
                variant="outline"
                aria-pressed={isSelected}
                onClick={() => setSelectedAnswer(key)}
                className={`question-option h-auto min-h-12 w-full justify-start whitespace-normal px-3 py-3 text-left font-normal ${isSelected ? "question-option-selected" : ""} ${isCorrect ? "question-option-correct" : ""}`}
              >
                <span className="option-letter">{key}</span>
                <MathText className="flex-1">{text}</MathText>
                {isCorrect ? <span className="ml-auto text-xs font-semibold">Correct answer</span> : null}
              </Button>
            );
          })}
        </div>

        <div className="mt-5 border-t border-border pt-4">
          {isAnswerVisible ? (
            <div className="answer-reveal p-4" aria-live="polite">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold">Answer: {currentQuestion.correctAnswer} · {currentQuestion.options[currentQuestion.correctAnswer]}</p>
                <Button type="button" variant="ghost" size="sm" onClick={() => { setIsAnswerVisible(false); setSelectedAnswer(null); }}>
                  <EyeOff /> Hide answer
                </Button>
              </div>
              <p className="mt-3 text-sm font-semibold">Explanation</p>
              <p className="mt-1 text-sm leading-6">
                {currentQuestion.explanation ? <MathText>{currentQuestion.explanation}</MathText> : "No explanation is available for this question yet."}
              </p>
            </div>
          ) : (
            <Button type="button" onClick={() => setIsAnswerVisible(true)} className="min-h-11 w-full sm:w-auto">
              <Eye /> Show answer
            </Button>
          )}
        </div>
      </article>

      <section className="mt-5" aria-labelledby="question-nav-title">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 id="question-nav-title" className="text-sm font-semibold">Question navigator</h2>
          <span className="text-xs text-muted-foreground">{visitedQuestionNumbers.length} opened</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {questions.map((question, index) => {
            const isCurrent = currentIndex === index;
            const hasVisited = visitedQuestionNumbers.includes(question.questionNumber);
            return (
              <Button
                key={question.id}
                type="button"
                variant={isCurrent ? "default" : "outline"}
                size="icon"
                aria-label={`Go to question ${question.questionNumber}${hasVisited ? ", opened" : ""}`}
                aria-current={isCurrent ? "step" : undefined}
                onClick={() => moveToQuestion(index)}
                className="question-number"
              >
                {question.questionNumber}
                {hasVisited && !isCurrent ? <span className="visited-dot" aria-hidden="true" /> : null}
              </Button>
            );
          })}
        </div>
      </section>

      <div className="mt-5 grid grid-cols-2 gap-3 border-t border-border pt-5">
        <Button type="button" variant="outline" disabled={currentIndex === 0} onClick={() => moveToQuestion(currentIndex - 1)}>
          <ChevronLeft /> Previous
        </Button>
        <Button type="button" disabled={currentIndex >= questions.length - 1} onClick={() => moveToQuestion(currentIndex + 1)}>
          Next <ChevronRight />
        </Button>
      </div>
      <p className="mt-5 flex items-center justify-center gap-2 text-xs text-muted-foreground">
        <Eye className="size-3.5" aria-hidden="true" /> Answers stay hidden until you choose to reveal them.
      </p>
      <Link to="/subjects" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
        <ArrowRight className="size-4" aria-hidden="true" /> Choose another subject
      </Link>
    </StudyShell>
  );
}