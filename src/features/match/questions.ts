import type { MatchAnswers } from "@/utils/match";

type Question<K extends keyof MatchAnswers> = {
  key: K;
  title: string;
  options: readonly { value: MatchAnswers[K]; label: string }[];
};

export type MatchQuestion = {
  [K in keyof MatchAnswers]: Question<K>;
}[keyof MatchAnswers];

export const MATCH_QUESTIONS: readonly MatchQuestion[] = [
  {
    key: "home",
    title: "Where do you live?",
    options: [
      { value: "apartment", label: "A flat or apartment" },
      { value: "smallYard", label: "A house with a small garden" },
      { value: "bigYard", label: "A house with a big garden or land" },
    ],
  },
  {
    key: "activity",
    title: "How active are you?",
    options: [
      { value: "relaxed", label: "Mostly relaxed" },
      { value: "moderate", label: "A walk or two every day" },
      { value: "active", label: "Very active: running, hiking" },
    ],
  },
  {
    key: "kids",
    title: "Are there young children at home?",
    options: [
      { value: "yes", label: "Yes" },
      { value: "no", label: "No" },
    ],
  },
  {
    key: "otherDogs",
    title: "Will your new dog live with other dogs?",
    options: [
      { value: "yes", label: "Yes" },
      { value: "no", label: "No" },
    ],
  },
  {
    key: "shedding",
    title: "How do you feel about dog hair?",
    options: [
      { value: "minimal", label: "As little as possible" },
      { value: "some", label: "A bit is fine" },
      { value: "any", label: "I don't mind" },
    ],
  },
  {
    key: "experience",
    title: "Have you had a dog before?",
    options: [
      { value: "first", label: "No, this would be my first" },
      { value: "experienced", label: "Yes" },
    ],
  },
  {
    key: "barking",
    title: "How much barking is OK?",
    options: [
      { value: "quiet", label: "I need a quiet dog" },
      { value: "some", label: "Some is fine" },
      { value: "any", label: "I don't mind" },
    ],
  },
];

export function isComplete(
  answers: Partial<MatchAnswers>,
): answers is MatchAnswers {
  return MATCH_QUESTIONS.every((question) => answers[question.key] != null);
}
