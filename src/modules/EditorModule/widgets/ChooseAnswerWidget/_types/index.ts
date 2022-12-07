export interface ChooseAnswerParamsType {
  text: string;
  color: string;
  markCorrectAnswer: boolean;
  answers: Array<{ id: string; title: string }>;
  correct: string;
  isTitleHidden: boolean;
}
