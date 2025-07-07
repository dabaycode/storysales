import React, { FC } from 'react';
import block from 'bem-cn';
import { CarouselWidgetStyle } from '@features/appsManagerSlice/types/AppState';

import './CarouselViewItem.scss';

type CarouselViewItemProps = {
  isActive?: boolean;
  type: CarouselWidgetStyle;
  image: string;
};

const b = block('CarouselViewItem');

export const CarouselViewItem: FC<CarouselViewItemProps> = ({ type, image, isActive }) => (
  <div className={b({ type, active: isActive })}>
    <div className={b('imgContainer', { type })}>
      <img alt="" className={b('img', { type })} src={image} />
    </div>
  </div>
);
