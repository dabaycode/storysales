import React, { FC } from 'react';
import block from 'bem-cn';
import { CarouselWidgetStyle } from '@features/appsManagerSlice/types/AppState';
import { CarouselViewItem } from './CarouselViewItem';
import './CarouselViewContainer.scss';

const b = block('CarouselViewContainer');

type CarouselViewContainerProps = {
  isActive?: boolean;
  type: CarouselWidgetStyle;
  handleSelect: () => void;
};

export const CarouselViewContainer: FC<CarouselViewContainerProps> = ({
  type,
  isActive,
  handleSelect
}) => (
  <div
    className={b({ active: isActive })}
    role="button"
    tabIndex={0}
    onClick={handleSelect}
    onKeyDown={handleSelect}
  >
    <CarouselViewItem
      image={
        type === CarouselWidgetStyle.TITLE_TOP ? '/images/carousel1.jpg' : '/images/carousel1-b.jpg'
      }
      isActive
      type={type}
    />
    <CarouselViewItem
      image={
        type === CarouselWidgetStyle.TITLE_TOP ? '/images/carousel2.jpg' : '/images/carousel2-b.jpg'
      }
      type={type}
    />
    <CarouselViewItem
      image={
        type === CarouselWidgetStyle.TITLE_TOP ? '/images/carousel3.jpg' : '/images/carousel3-b.jpg'
      }
      type={type}
    />
  </div>
);
