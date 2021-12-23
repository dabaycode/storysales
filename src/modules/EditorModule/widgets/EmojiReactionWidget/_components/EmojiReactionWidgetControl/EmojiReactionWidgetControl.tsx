import React, { useCallback, useMemo } from 'react';
import block from 'bem-cn';
import './EmojiReactionWidgetControl.scss';
import { Emoji, getEmojiDataFromNative } from 'emoji-mart';
import { WidgetPositionType, WidgetPositionLimitsType } from '@features';
import { calculateElementSizeByHeight } from '@modules/EditorModule/utils';
// eslint-disable-next-line
import data from 'emoji-mart/data/all.json';
import { nanoid } from 'nanoid';
import { EmojiReactionWidgetParamsType } from '../../_types';

const b = block('EmojiReactionWidgetControl');

interface Props {
  params: EmojiReactionWidgetParamsType;
  position?: WidgetPositionType;
  positionLimits?: WidgetPositionLimitsType;
}

const INIT_ELEMENT_STYLES = {
  widget: {
    borderRadius: 50,
    paddingTop: 14,
    paddingBottom: 14,
    paddingRight: 11,
    paddingLeft: 11
  },
  emoji: {
    width: 34
  },
  item: {
    marginRight: 11,
    marginLeft: 11
  }
};

export const EmojiReactionWidgetControl: React.FunctionComponent<Props> = (props) => {
  const { params, position, positionLimits } = props;

  const calculate = useCallback(
    (size) => {
      if (position && positionLimits) {
        return calculateElementSizeByHeight(position, positionLimits, size);
      }

      return size;
    },
    [position, positionLimits]
  );

  const elementSizes = useMemo(
    () => ({
      widget: {
        borderRadius: calculate(INIT_ELEMENT_STYLES.widget.borderRadius),
        paddingTop: calculate(INIT_ELEMENT_STYLES.widget.paddingTop),
        paddingBottom: calculate(INIT_ELEMENT_STYLES.widget.paddingBottom),
        paddingRight: calculate(INIT_ELEMENT_STYLES.widget.paddingRight),
        paddingLeft: calculate(INIT_ELEMENT_STYLES.widget.paddingLeft)
      },
      emoji: {
        width: calculate(INIT_ELEMENT_STYLES.emoji.width)
      },
      item: {
        marginRight: calculate(INIT_ELEMENT_STYLES.item.marginRight),
        marginLeft: calculate(INIT_ELEMENT_STYLES.item.marginLeft)
      }
    }),
    [calculate]
  );

  return (
    <div className={b({ color: params.color })} style={elementSizes.widget}>
      {params.emoji.map((emoji) => (
        <div className={b('item')} key={nanoid()} style={elementSizes.item}>
          <Emoji emoji={emoji.name} set="apple" size={elementSizes.emoji.width} />
        </div>
      ))}
    </div>
  );
};
