export type QuestionWidgetParamsType = {
  question: string;
  confirm: string;
  decline: string;
};

export type QuestionWidgetChangeParamsType = (params: QuestionWidgetParamsType) => void;
