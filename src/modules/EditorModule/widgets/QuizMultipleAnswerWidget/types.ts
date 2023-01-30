import { EmojiItemType } from '@features';

export interface QuizMultipleAnswerWidgetParamsType {
  title: string;
  color?: string;
  answers: Array<{ id: string; title: string; emoji: EmojiItemType | undefined }>;
  isTitleHidden: boolean;
  nextStoryId?: string;
}
