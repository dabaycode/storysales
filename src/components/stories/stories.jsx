import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import Swiper from 'react-id-swiper'
import 'swiper/swiper.scss'
import { Button } from 'components/button/index'
import StoriesActions from './stories-actions';
import StoriesCard from './stories-card';
import './stories.scss'

export const views = {
  TALE: 'tale',
  CAROUSEL: 'carousel',
}

const Stories = ({ className, view, viewCount, editor, items, ...props }) => {
  const isTale = view === views.TALE;
  const isCarousel = view === views.CAROUSEL;

  const getStyleObject = {
    '--slides-per-view': viewCount,
    '--space-between': '20px'
  }

  const sectionClassName = classNames('stories-section', className)
  const headerClassName = 'stories-header d-flex flex-nowrap align-items-center pt-1_25';
  const titleClassName = 'stories-title h4 text-truncate flex-fill';
  const titleCountClassName = 'text-md font-weight-normal ml-0_5'

  const taleContainerClassName = 'tale-container overflow-hidden mx-n1_875'
  const taleWrapperClassName = classNames('tale-wrapper overflow-y-auto px-1_875 py-1_25 overflow-hidden px-1_875 d-grid gap-1_25 flex-nowrap justify-content-start grid-cols-auto', {
    'grid-cols-auto': !viewCount,
    'grid-cols-1': viewCount === 1,
    'grid-cols-2': viewCount === 2,
    'grid-cols-3': viewCount === 3,
    'grid-cols-4': viewCount === 4,
  })

  const swiperParams = {
    navigation: {
      // nextEl: '.swiper-button-next',
      // prevEl: '.swiper-button-prev'
    },
    slidesPerView: viewCount,
    spaceBetween: 20,
    renderPrevButton: () => <Button onlyIcon iconName="chevron-left" color="white" className="stories-prev position-absolute swiper-button-prev rounded-circle" tag="div" text="prev" />,
    renderNextButton: () => <Button onlyIcon iconName="chevron-right" color="white" className="stories-next position-absolute swiper-button-next rounded-circle" tag="div" text="next" />,
  }

  const carouseItems = items && items.map(({ component }) => {
    const Component = component;

    return(
      <div className="d-flex stories-slide">
        {Component && <Component editor={editor} />}
      </div>
    )
  })

  const taleItems = items && items.map(({ component }) => {
    const Component = component;

    return(
      <>
        {Component && <Component editor={editor} />}
      </>
    )
  })

  return (
    <section className={sectionClassName} style={getStyleObject}>
      {
        !editor && (
          <header className={headerClassName}>
            <h4 className={titleClassName}>
              Group1:
              <small className={titleCountClassName}>2 stories</small>
            </h4>
            <StoriesActions />
          </header>
        )
      }
      {
        isCarousel && (
          <Swiper
            {...swiperParams}
          >
            {carouseItems}
          </Swiper>
        )
      }
      {
        isTale && (
          <div className={taleContainerClassName}>
            <div className={taleWrapperClassName}>
              {taleItems}
            </div>
          </div>
        )
      }
    </section>
  );
};

Stories.propTypes = {
  items: PropTypes.arrayOf({
    component: PropTypes.node,
  }),
  className: PropTypes.string,
  editor: PropTypes.bool,
  view: PropTypes.string,
  viewCount: PropTypes.string,
};

Stories.defaultProps = {
  items: null,
  className: '',
  editor: false,
  view: views.TALE, // tale carousel
  viewCount: 'auto',
};

export default Stories;
