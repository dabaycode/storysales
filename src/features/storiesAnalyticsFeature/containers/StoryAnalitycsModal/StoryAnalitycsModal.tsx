import React, { useEffect, useRef, useState } from 'react';
import block from 'bem-cn';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import { renderWidgetControl } from '@features/stories/utils';
import { Swiper, SwiperSlide } from 'swiper/react';
import SwiperCore, { Navigation } from 'swiper';
import { WidgetType } from '@features';
import { IconSliderArrow } from '@components';
import { FreshModal } from '@components/fresh';

import './StoryAnalitycsModal.scss';
import 'swiper/swiper.scss';

const b = block('StoryAnalitycsModal');

interface Props {
  isOpen: boolean;
  onClose(): void;
}

SwiperCore.use([Navigation]);

const STAT_WIGETS_TYPES = [
  'swipe_up',
  'slider',
  'question',
  'click_me',
  'talk_about',
  'emoji_reaction',
  'timer',
  'choose_answer'
];

export const StoryAnalitycsModal: React.FunctionComponent<Props> = (props) => {
  const { isOpen, onClose } = props;

  const storyData = useSelector((store: RootState) => store.storiesAnalyticsGroup.currentStory);

  const navigationPrevRef = useRef(null);
  const navigationNextRef = useRef(null);

  const [widgets, setWidgets] = useState<WidgetType[]>([]);
  const [activeWidget, setAciveWidget] = useState<WidgetType | null>(null);

  useEffect(() => {
    if (storyData && storyData.widgets.length) {
      const widgetsFiltered = [...storyData.widgets].filter((widget) =>
        STAT_WIGETS_TYPES.find((type) => type === widget.content.type)
      );

      setWidgets(widgetsFiltered);

      if (widgetsFiltered.length) {
        setAciveWidget(widgetsFiltered[0]);
      }
    }
  }, [storyData]);

  const handleChangeWidget = (index: number) => {
    if (widgets[index]) {
      setAciveWidget(widgets[index]);
    }
  };

  return (
    <>
      {storyData ? (
        <FreshModal
          className={b('modal')}
          isOpen={isOpen}
          position="right"
          size="md"
          template="light"
          onClose={onClose}
        >
          <div className={b()}>
            {widgets.length ? (
              <div className={b('widgetsStat')}>
                <p className={b('title')}>Interactions</p>
                <div className={b('widgetsContainer')}>
                  <Swiper
                    centeredSlides
                    navigation={{
                      prevEl: navigationPrevRef.current,
                      nextEl: navigationNextRef.current
                    }}
                    slidesPerView={1}
                    onBeforeInit={(swiper) => {
                      if (
                        swiper &&
                        swiper.params.navigation &&
                        typeof swiper.params.navigation !== 'boolean'
                      ) {
                        swiper.params.navigation.prevEl = navigationPrevRef.current;
                        swiper.params.navigation.nextEl = navigationNextRef.current;
                      }

                      swiper.navigation.update();
                    }}
                    onSlideChange={(swiper) => handleChangeWidget(swiper.activeIndex)}
                  >
                    {widgets.map((widget) => (
                      <SwiperSlide key={widget.id}>
                        <div
                          className={b('widget')}
                          style={{
                            width: `${widget.position.width}px`,
                            height: `${widget.position.height}px`
                          }}
                        >
                          {renderWidgetControl(widget.content)}
                        </div>
                      </SwiperSlide>
                    ))}
                    <button
                      aria-label="Prev"
                      className={b('widgetsNav', { prev: true })}
                      ref={navigationPrevRef}
                    >
                      <IconSliderArrow className={b('widgetsNavIcon', { prev: true })} />
                    </button>
                    <button aria-label="Next" className={b('widgetsNav')} ref={navigationNextRef}>
                      <IconSliderArrow className={b('widgetsNavIcon', { next: true })} />
                    </button>
                  </Swiper>
                </div>

                <div className={b('mainIndicatorContainer')}>
                  <p className={b('mainIndicatorValue')}>0</p>
                  <p className={b('mainIndicatorDesc')}>reactions</p>
                </div>

                <div className={b('statList')}>
                  <div className={b('statListItem')}>
                    <span className={b('statListItemTitle')}>Liked</span>
                    <span className={b('statListItemValue')}>
                      0 <span className={b('statListItemValueAdditional')}>(100%)</span>
                    </span>
                  </div>

                  <div className={b('statListItem')}>
                    <span className={b('statListItemTitle')}>Don&apos;t like</span>
                    <span className={b('statListItemValue')}>0</span>
                  </div>
                </div>
              </div>
            ) : null}

            <div className={b('storyStat')}>
              <p className={b('title')}>Statistics</p>

              <div className={b('mainIndicatorContainer')}>
                <p className={b('mainIndicatorValue')}>0</p>
                <p className={b('mainIndicatorDesc')}>show</p>
              </div>

              <div className={b('statList')}>
                <div className={b('statListItem')}>
                  <span className={b('statListItemTitle', { bold: true })}>Navigation</span>
                  <span className={b('statListItemValue', { bold: true })}>0</span>
                </div>

                <div className={b('statListItem')}>
                  <span className={b('statListItemTitle', { thin: true, grey: true })}>
                    Next story
                  </span>
                  <span className={b('statListItemValue', { thin: true, grey: true })}>0</span>
                </div>

                <div className={b('statListItem')}>
                  <span className={b('statListItemTitle', { thin: true, grey: true })}>Back</span>
                  <span className={b('statListItemValue', { thin: true, grey: true })}>0</span>
                </div>

                <div className={b('statListItem')}>
                  <span className={b('statListItemTitle', { thin: true, grey: true })}>Close</span>
                  <span className={b('statListItemValue', { thin: true, grey: true })}>0</span>
                </div>

                <div className={b('statListItem')}>
                  <span className={b('statListItemTitle', { bold: true })}>Average time</span>
                  <span className={b('statListItemValue', { bold: true })}>00:00</span>
                </div>
              </div>
            </div>
          </div>
        </FreshModal>
      ) : null}
    </>
  );
};
