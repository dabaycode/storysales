type EmojiItemType = {
  name: string;
  unicode: string;
};

export interface EmojiReactionWidgetParamsType {
  emoji: EmojiItemType[];
  color: string;
}
