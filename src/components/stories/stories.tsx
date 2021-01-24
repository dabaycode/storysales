import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import Swiper from 'react-id-swiper';
import 'swiper/swiper.scss';
import { Button } from 'components/button';
import { StoriesActions } from './stories-actions';
import './stories.scss';

export const views = {
  TALE: 'tale',
  CAROUSEL: 'carousel'
};

type PropsType = {
  items: Array<{ component: React.ReactNode }>;
  className?: string;
  editor?: boolean;
  view?: string;
  viewCount?: number | 'auto';
  [key: string]: any;
};

export const Stories = ({
  items = null,
  className = '',
  editor = false,
  view = views.TALE, // tale carousel
  viewCount = 'auto',
  ...props
}: PropsType) => {
  const isTale = view === views.TALE;
  const isCarousel = view === views.CAROUSEL;

  const getStyleObject: any = {
    '--slides-per-view': viewCount,
    '--space-between': '20px'
  };

  const sectionClassName = classNames('stories-section', className);
  const headerClassName = 'stories-header d-flex flex-nowrap align-items-center pt-1_25';
  const titleClassName = 'stories-title h4 text-truncate flex-fill';
  const titleCountClassName = 'text-md font-weight-normal ml-0_5';

  const taleContainerClassName = 'tale-container overflow-hidden mx-n1_875';
  const taleWrapperClassName = classNames(
    'tale-wrapper overflow-y-auto px-1_875 py-1_25 overflow-hidden px-1_875 d-grid gap-1_25 flex-nowrap justify-content-start grid-cols-auto',
    {
      'grid-cols-auto': !viewCount,
      'grid-cols-1': Number(viewCount) === 1,
      'grid-cols-2': Number(viewCount) === 2,
      'grid-cols-3': Number(viewCount) === 3,
      'grid-cols-4': Number(viewCount) === 4
    }
  );

  const swiperParams = {
    navigation: {
      // nextEl: '.swiper-button-next',
      // prevEl: '.swiper-button-prev'
    },
    slidesPerView: viewCount,
    spaceBetween: 20,
    renderPrevButton: () => (
      <Button
        className="stories-prev position-absolute swiper-button-prev rounded-circle"
        color="white"
        iconName="chevron-left"
        onlyIcon
        tag="div"
        text="prev"
      />
    ),
    renderNextButton: () => (
      <Button
        className="stories-next position-absolute swiper-button-next rounded-circle"
        color="white"
        iconName="chevron-right"
        onlyIcon
        tag="div"
        text="next"
      />
    )
  };

  const carouseItems =
    items &&
    items.map(({ component }) => {
      const Component: any = component;

      return (
        <div className="d-flex stories-slide">{Component && <Component editor={editor} />}</div>
      );
    });

  const taleItems =
    items &&
    items.map(({ component }) => {
      const Component: any = component;

      return <>{Component && <Component editor={editor} />}</>;
    });

  return (
    <section className={sectionClassName} style={getStyleObject}>
      {!editor && (
        <header className={headerClassName}>
          <h4 className={titleClassName}>
            Group1:
            <small className={titleCountClassName}>2 stories</small>
          </h4>
          <StoriesActions />
        </header>
      )}
      {isCarousel && <Swiper {...swiperParams}>{carouseItems}</Swiper>}
      {isTale && (
        <div className={taleContainerClassName}>
          <div className={taleWrapperClassName}>{taleItems}</div>
        </div>
      )}
    </section>
  );
};
