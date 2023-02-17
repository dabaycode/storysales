import React, { useMemo, useCallback } from 'react';
import block from 'bem-cn';
import './TalkAboutWidgetControl.scss';
import { WidgetPositionType, WidgetPositionLimitsType } from '@features';
import { calculateElementSize, renderTextBackgroundStyles } from '@modules/EditorModule/utils';
import { useTranslation } from 'react-i18next';
import { IconLogoCircle } from '@components/Icon';
import { TalkAboutWidgetParamsType } from '../../_types';

const b = block('TalkAboutWidgetControl');

interface Props {
  params: TalkAboutWidgetParamsType;
  position?: WidgetPositionType;
  positionLimits?: WidgetPositionLimitsType;
}

const INIT_ELEMENT_STYLES = {
  widget: {
    borderRadius: 10,
    paddingRight: 12,
    paddingLeft: 12,
    paddingBottom: 12,
    paddingTop: 30
  },
  text: {
    fontSize: 14,
    marginBottom: 15
  },
  input: {
    fontSize: 10,
    padding: 11,
    borderRadius: 8
  },
  empty: {
    height: 18
  },
  imageWrapper: {
    width: 36,
    height: 36
  }
};

export const TalkAboutWidgetControl: React.FunctionComponent<Props> = (props) => {
  const { params, position, positionLimits } = props;

  const { t } = useTranslation();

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
        paddingRight: calculate(INIT_ELEMENT_STYLES.widget.paddingRight),
        paddingLeft: calculate(INIT_ELEMENT_STYLES.widget.paddingLeft),
        paddingBottom: calculate(INIT_ELEMENT_STYLES.widget.paddingBottom),
        paddingTop: calculate(INIT_ELEMENT_STYLES.widget.paddingTop)
      },
      text: {
        fontSize: calculate(INIT_ELEMENT_STYLES.text.fontSize),
        marginBottom: calculate(INIT_ELEMENT_STYLES.text.marginBottom)
      },
      input: {
        fontSize: calculate(INIT_ELEMENT_STYLES.input.fontSize),
        padding: calculate(INIT_ELEMENT_STYLES.input.padding),
        borderRadius: calculate(INIT_ELEMENT_STYLES.input.borderRadius)
      },
      empty: {
        height: calculate(INIT_ELEMENT_STYLES.empty.height)
      },
      imageWrapper: {
        width: calculate(INIT_ELEMENT_STYLES.imageWrapper.width),
        height: calculate(INIT_ELEMENT_STYLES.imageWrapper.height)
      }
    }),
    [calculate]
  );

  const textStyles = params.fontColor
    ? (renderTextBackgroundStyles({ color: params.fontColor }) as React.CSSProperties)
    : undefined;

  return (
    <div className={b('container')}>
      <picture className={b('imageWrapper')} style={elementSizes.imageWrapper}>
        {params.image ? (
          <img alt="" className={b('image')} src={params.image} />
        ) : (
          <IconLogoCircle className={b('image').toString()} />
        )}
      </picture>

      <div className={b('empty')} style={elementSizes.empty} />

      <div className={b({ color: params.color })} style={elementSizes.widget}>
        {!params.isTitleHidden && (
          <div
            className={b('text', { gradient: params.fontColor?.type === 'gradient' })}
            style={{
              ...elementSizes.text,
              fontStyle: params.fontParams?.style,
              fontWeight: params.fontParams?.weight,
              fontFamily: params.fontFamily,
              ...textStyles
            }}
          >
            {params.text}
          </div>
        )}

        <input
          className={b('input')}
          disabled
          placeholder={t('form.enterTextPlaceholder')}
          style={elementSizes.input}
          type="text"
        />
      </div>
    </div>
  );
};
