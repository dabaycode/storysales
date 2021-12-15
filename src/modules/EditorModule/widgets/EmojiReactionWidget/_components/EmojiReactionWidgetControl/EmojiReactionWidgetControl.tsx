import React from 'react';
import block from 'bem-cn';
import './EmojiReactionWidgetControl.scss';
import { Emoji, getEmojiDataFromNative } from 'emoji-mart';
// eslint-disable-next-line
import data from 'emoji-mart/data/all.json';
import { nanoid } from 'nanoid';
import { EmojiReactionWidgetParamsType } from '../../_types';

const b = block('EmojiReactionWidgetControl');

interface Props {
  params: EmojiReactionWidgetParamsType;
}

export const EmojiReactionWidgetControl: React.FunctionComponent<Props> = (props) => {
  const { params } = props;

  return (
    <ul className={b({ color: params.color })}>
      {params.emoji.map((emoji) => (
        <li className={b('item')} key={nanoid()}>
          <Emoji emoji={emoji.name} set="apple" size={34} />
        </li>
      ))}
    </ul>
  );
};
