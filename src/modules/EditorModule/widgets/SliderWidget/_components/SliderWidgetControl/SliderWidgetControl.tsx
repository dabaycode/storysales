import React, { useCallback, useMemo } from 'react';
import cn from 'classnames';
import { WidgetPositionType, WidgetPositionLimitsType } from '@features';
import { calculateElementSize } from '@modules/EditorModule/utils';
import { SliderStatic } from '../SliderStatic';
import './SliderWidgetControl.scss';
import { SliderWidgetParamsType } from '../../_types';

const CLASS_NAME = 'SliderWidgetControl';

type PropsType = {
  params: SliderWidgetParamsType;
  position?: WidgetPositionType;
  positionLimits?: WidgetPositionLimitsType;
  onChange?(params: SliderWidgetParamsType): void;
};

const INIT_ELEMENT_STYLES = {
  widget: {
    borderRadius: 10,
    paddingTop: 20,
    paddingLeft: 20,
    paddingRight: 20,
    paddingBottom: 30
  },
  emoji: {
    width: 30,
    height: 30
  },
  text: {
    fontSize: 16,
    marginBottom: 15
  },
  slider: {
    height: 11,
    borderRadius: 6
  }
};

export const SliderWidgetControl = ({
  params: { emoji, color, text },
  position,
  positionLimits,
  onChange
}: PropsType) => {
  const calculate = useCallback(
    (size) => {
      if (position && positionLimits) {
        return calculateElementSize(position, positionLimits, size);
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
        paddingRight: calculate(INIT_ELEMENT_STYLES.widget.paddingRight),
        paddingLeft: calculate(INIT_ELEMENT_STYLES.widget.paddingLeft),
        paddingBottom: calculate(INIT_ELEMENT_STYLES.widget.paddingBottom)
      },
      emoji: {
        width: calculate(INIT_ELEMENT_STYLES.emoji.width)
      },
      text: {
        fontSize: calculate(INIT_ELEMENT_STYLES.text.fontSize),
        marginBottom: calculate(INIT_ELEMENT_STYLES.text.marginBottom)
      },
      slider: {
        height: calculate(INIT_ELEMENT_STYLES.slider.height),
        borderRadius: calculate(INIT_ELEMENT_STYLES.slider.borderRadius)
      }
    }),
    [calculate]
  );

  return (
    <div
      className={cn(CLASS_NAME, {
        [`${CLASS_NAME}--${color}`]: Boolean(color)
      })}
      style={elementSizes.widget}
    >
      <div
        className={cn(`${CLASS_NAME}__text`, {
          [`${CLASS_NAME}__text--white`]: color !== 'white'
        })}
        style={elementSizes.text}
      >
        {text}
      </div>
      <div className={cn(`${CLASS_NAME}__slider`)}>
        <SliderStatic
          emoji={emoji.name}
          styles={{
            emoji: elementSizes.emoji,
            slider: elementSizes.slider
          }}
        />
      </div>
    </div>
  );
};
