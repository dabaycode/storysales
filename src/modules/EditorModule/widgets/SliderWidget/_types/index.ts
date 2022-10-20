export type EmojiType = {
  name: string;
  unicode: string;
};

export type SliderWidgetParamsType = {
  color: string;
  emoji: EmojiType;
  text?: string;
  value: number;
};
