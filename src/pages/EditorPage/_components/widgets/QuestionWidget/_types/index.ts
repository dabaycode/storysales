export type QuestionWidgetParamsType = {
  question: string;
  confirm: string;
  decline: string;
  color: string;
};

export type QuestionWidgetChangeParamsType = (params: QuestionWidgetParamsType) => void;
