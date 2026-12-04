import { useCallback, useMemo, useState } from "react";

import { navigateToBreed } from "@/features/breed-detail/navigation";
import { findMatches, type MatchAnswers } from "@/utils/match";

import { MATCH_QUESTIONS, isComplete } from "./questions";

export function useMatchViewModel() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<MatchAnswers>>({});

  const question = MATCH_QUESTIONS[step];
  const results = useMemo(
    () => (!question && isComplete(answers) ? findMatches(answers) : null),
    [question, answers],
  );

  const answer = useCallback(
    (value: string) => {
      if (!question) return;
      setAnswers((current) => ({ ...current, [question.key]: value }));
      setStep((current) => current + 1);
    },
    [question],
  );

  const goBack = useCallback(() => {
    setStep((current) => Math.max(0, current - 1));
  }, []);

  const startOver = useCallback(() => {
    setAnswers({});
    setStep(0);
  }, []);

  return {
    question,
    questionNumber: step + 1,
    questionCount: MATCH_QUESTIONS.length,
    selectedValue: question ? answers[question.key] : undefined,
    canGoBack: step > 0,
    answer,
    goBack,
    startOver,
    results,
    openBreed: navigateToBreed,
  };
}
