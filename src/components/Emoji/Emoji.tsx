import React from 'react';
import data from '@emoji-mart/data';
import { convertEmoji } from '@utils';

interface EmojiProps {
  emoji: string; // emoji id, name, or unicode
  size?: number;
  data?: any; // emoji data, optional for compatibility
}

export const Emoji: React.FC<EmojiProps> = ({ emoji, size = 24, data: emojiData }) => {
  // Use provided data or fallback to imported data
  const emojiDataToUse = emojiData || data;
  
  // Try to find emoji in data by id or name
  const emojiInfo = emojiDataToUse?.emojis?.[emoji];
  
  if (emojiInfo) {
    // Use native unicode emoji if available
    if (emojiInfo.skins && emojiInfo.skins[0]) {
      const unicode = emojiInfo.skins[0].native;
      if (unicode) {
        return (
          <span style={{ fontSize: `${size}px`, lineHeight: 1, display: 'inline-block' }}>
            {unicode}
          </span>
        );
      }
      // Fallback to unified code
      const unified = emojiInfo.skins[0].unified;
      if (unified) {
        const unicodeString = unified.split('-').map((u: string) => parseInt(u, 16));
        return (
          <span style={{ fontSize: `${size}px`, lineHeight: 1, display: 'inline-block' }}>
            {String.fromCodePoint(...unicodeString)}
          </span>
        );
      }
    }
  }
  
  // If emoji is already a unicode string (like from answer.emoji.unicode), convert it
  if (typeof emoji === 'string') {
    // Check if it's a hex string that needs conversion
    if (/^[0-9a-fA-F-]+$/.test(emoji) && emoji.includes('-')) {
      const unicodeString = emoji.split('-').map((u: string) => parseInt(u, 16));
      return (
        <span style={{ fontSize: `${size}px`, lineHeight: 1, display: 'inline-block' }}>
          {String.fromCodePoint(...unicodeString)}
        </span>
      );
    }
    // If it's a single hex code
    if (/^[0-9a-fA-F]+$/.test(emoji)) {
      const converted = convertEmoji(emoji);
      return (
        <span style={{ fontSize: `${size}px`, lineHeight: 1, display: 'inline-block' }}>
          {converted}
        </span>
      );
    }
    // If it's already a unicode emoji character
    return (
      <span style={{ fontSize: `${size}px`, lineHeight: 1, display: 'inline-block' }}>
        {emoji}
      </span>
    );
  }
  
  // Last resort: return empty span
  return <span style={{ fontSize: `${size}px`, lineHeight: 1, display: 'inline-block' }} />;
};
