import React from 'react';
import block from 'bem-cn';
import './EmojiReactionWidgetControl.scss';
import { Emoji } from 'emoji-mart';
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
        <li className={b('item')} key={emoji}>
          <Emoji emoji={emoji} set="apple" size={34} />
        </li>
      ))}
    </ul>
  );
};
