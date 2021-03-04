import React, { memo } from 'react';
import cn from 'classnames';
import Icon from '@components/icon/icon';
import { SwipeUpWidgetParamsType } from '../../_types';
import './SwipeUpWidgetControl.scss';

const CLASS_NAME = 'SwipeUpWidgetControl';

type PropsType = {
  isReadOnly?: boolean;
  params: SwipeUpWidgetParamsType;
};

export const SwipeUpWidgetControl = memo(
  ({
    isReadOnly = false,
    params: {
      text = '',
      icon: { MaterialIcon },
      ...styles
    }
  }: PropsType) => {
    if (isReadOnly) {
      return (
        <div
          className={cn(CLASS_NAME, {
            [`${CLASS_NAME}--isReadOnly`]: isReadOnly
          })}
        >
          <div className={cn(`${CLASS_NAME}__icon`)}>
            <Icon name="swipe-up" variant="editor" />
          </div>
          {text}
        </div>
      );
    }

    return (
      <div className={cn(CLASS_NAME)} style={styles}>
        <div className={cn(`${CLASS_NAME}__icon`)}>
          <MaterialIcon color={styles.color} />
        </div>
        {text}
      </div>
    );
  }
);

SwipeUpWidgetControl.displayName = 'SwipeUpWidgetControl';
