export type QuestionWidgetParamsType = {
  question: string;
  confirm: string;
  decline: string;
  color: string;
  isTitleHidden: boolean;
};

export type QuestionWidgetChangeParamsType = (params: QuestionWidgetParamsType) => void;
