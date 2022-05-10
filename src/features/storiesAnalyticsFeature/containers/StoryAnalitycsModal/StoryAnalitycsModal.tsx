import React, { useEffect, useRef, useState, useCallback } from 'react';
import block from 'bem-cn';
import { useSelector } from 'react-redux';
import { RootState } from '@store';
import { renderWidgetControl } from '@features/stories/utils';
import { Swiper, SwiperSlide } from 'swiper/react';
import SwiperCore, { Navigation } from 'swiper';
import { WidgetType } from '@features';
import { WidgetInitSize } from '@features/stories/consts';
import { StoryObjectType } from '@features/stories';
import { Duration } from 'luxon';
import { useTranslation } from 'react-i18next';
import { IconSliderArrow } from '@components';
import { FreshModal } from '@components/fresh';
import { shortEnglishHumanizer } from '@utils';
import './StoryAnalitycsModal.scss';
import 'swiper/swiper.scss';

const b = block('StoryAnalitycsModal');

interface Props {
  isOpen: boolean;
  loadStatus: string;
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
  'choose_answer'
];

export const StoryAnalitycsModal: React.FunctionComponent<Props> = (props) => {
  const { isOpen, loadStatus, onClose } = props;

  const storyData = useSelector((store: RootState) => store.storiesAnalyticsGroup.currentStory);

  const navigationPrevRef = useRef(null);
  const navigationNextRef = useRef(null);

  const [widgets, setWidgets] = useState<WidgetType[]>([]);
  const [activeWidget, setAciveWidget] = useState<any>(null);

  const { t } = useTranslation();

  useEffect(() => {
    if (storyData && storyData.widgets.length) {
      const widgetsFiltered = [...storyData.widgets].filter((widget) =>
        STAT_WIGETS_TYPES.find((type) => type === widget.content.type)
      );

      setWidgets(widgetsFiltered);

      if (widgetsFiltered.length && storyData.statistic) {
        setAciveWidget({
          id: widgetsFiltered[0].id,
          type: widgetsFiltered[0].content.type,
          params: widgetsFiltered[0].content.params,
          statistic: storyData.statistic.interactions[widgetsFiltered[0].id]
        });
      }
    }
  }, [storyData]);

  const handleChangeWidget = (index: number) => {
    if (widgets[index] && storyData && storyData.statistic) {
      setAciveWidget({
        id: widgets[index].id,
        type: widgets[index].content.type,
        params: widgets[index].content.params,
        statistic: storyData.statistic.interactions[widgets[index].id]
      });
    }
  };

  const getPercent = useCallback(
    (value: number, total: number) => `${Math.round((value / total) * 100)}%`,
    []
  );

  type OutputAnswerItemType = {
    answer: string;
    count: number;
    percent?: string;
  };

  const renderAnswerVariants = useCallback(
    (type: StoryObjectType, data: any, params?: any) => {
      const input = [];
      let totalCount = 0;

      for (const key in data) {
        if (data[key]) {
          input.push({
            answer: key,
            count: data[key]
          });
        }
      }

      if (type === StoryObjectType.SLIDER) {
        let left = 0;
        let right = 0;

        totalCount = input.length;

        input.forEach((item) => {
          if (+item.answer <= 50) {
            left += 1;
          } else {
            right += 1;
          }
        });

        return [
          { answer: 'Left', count: left, percent: getPercent(left, input.length) },
          { answer: 'Right', count: right, percent: getPercent(right, input.length) }
        ];
      }

      if (
        type === StoryObjectType.SWIPE_UP ||
        type === StoryObjectType.CLICK_ME ||
        type === StoryObjectType.CHOOSE_ANSWER ||
        type === StoryObjectType.QUESTION
      ) {
        input.forEach((item) => {
          totalCount += item.count;
        });

        return input.map((item: OutputAnswerItemType) => ({
          ...item,
          percent: getPercent(item.count, totalCount)
        }));
      }

      if (type === StoryObjectType.EMOJI_REACTION) {
        input.forEach((item) => {
          totalCount += item.count;
        });

        return input.map((item: OutputAnswerItemType) => ({
          ...item,
          answer: item.answer,
          percent: getPercent(item.count, totalCount)
        }));
      }

      return input;
    },
    [getPercent]
  );

  const convetEmoji = useCallback((input: string) => {
    const charcode = parseInt(input, 16);

    if (!isNaN(charcode)) {
      return String.fromCodePoint(charcode);
    }

    return input;
  }, []);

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
                <p className={b('title')}>{t('dashboard.analitycs.storyModal.title')}</p>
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
                        <div className={b('widgetContainer')}>
                          <div className={b('widget')} style={WidgetInitSize[widget.content.type]}>
                            {renderWidgetControl(widget.content)}
                          </div>
                        </div>
                      </SwiperSlide>
                    ))}

                    {widgets.length > 1 ? (
                      <>
                        <button
                          aria-label="Prev"
                          className={b('widgetsNav', { prev: true })}
                          ref={navigationPrevRef}
                        >
                          <IconSliderArrow className={b('widgetsNavIcon', { prev: true })} />
                        </button>
                        <button
                          aria-label="Next"
                          className={b('widgetsNav')}
                          ref={navigationNextRef}
                        >
                          <IconSliderArrow className={b('widgetsNavIcon', { next: true })} />
                        </button>
                      </>
                    ) : null}
                  </Swiper>
                </div>

                <div className={b('mainIndicatorContainer')}>
                  <p className={b('mainIndicatorValue')}>
                    {activeWidget?.statistic?.reactions || 0}
                  </p>
                  <p className={b('mainIndicatorDesc')}>
                    {t('dashboard.analitycs.storyModal.reactions')}
                  </p>
                </div>

                {activeWidget && activeWidget.statistic && activeWidget.statistic.variants && (
                  <div className={b('statList')}>
                    {renderAnswerVariants(
                      activeWidget.type,
                      activeWidget.statistic.variants,
                      activeWidget.params
                    ).map((item: OutputAnswerItemType) => (
                      <div className={b('statListItem')} key={`answer-${item.answer}`}>
                        <span
                          className={b('statListItemTitle', {
                            emoji: activeWidget.type === StoryObjectType.EMOJI_REACTION
                          })}
                        >
                          {activeWidget.type === StoryObjectType.EMOJI_REACTION
                            ? convetEmoji(item.answer)
                            : item.answer}
                        </span>

                        {activeWidget.type !== StoryObjectType.TALK_ABOUT && (
                          <span className={b('statListItemValue')}>
                            {item.count}{' '}
                            {item.percent && item.count && (
                              <span className={b('statListItemValueAdditional')}>
                                ({item.percent})
                              </span>
                            )}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : null}

            <div className={b('storyStat')}>
              <p className={b('title')}>{t('dashboard.analitycs.storyModal.statistics')}</p>

              <div className={b('mainIndicatorContainer')}>
                <p className={b('mainIndicatorValue')}>{storyData.statistic?.views || 0}</p>
                <p className={b('mainIndicatorDesc')}>{t('dashboard.analitycs.storyModal.show')}</p>
              </div>

              <div className={b('statList')}>
                <div className={b('statListItem')}>
                  <span className={b('statListItemTitle', { bold: true })}>
                    {t('dashboard.analitycs.storyModal.navigation')}
                  </span>
                  <span className={b('statListItemValue', { bold: true })}>
                    {(storyData.statistic?.back || 0) +
                      (storyData.statistic?.next || 0) +
                      (storyData.statistic?.close || 0)}
                  </span>
                </div>

                <div className={b('statListItem')}>
                  <span className={b('statListItemTitle', { thin: true, grey: true })}>
                    {t('dashboard.analitycs.storyModal.nextStory')}
                  </span>
                  <span className={b('statListItemValue', { thin: true, grey: true })}>
                    {storyData.statistic?.next || 0}
                  </span>
                </div>

                <div className={b('statListItem')}>
                  <span className={b('statListItemTitle', { thin: true, grey: true })}>
                    {t('dashboard.analitycs.storyModal.back')}
                  </span>
                  <span className={b('statListItemValue', { thin: true, grey: true })}>
                    {storyData.statistic?.back || 0}
                  </span>
                </div>

                <div className={b('statListItem')}>
                  <span className={b('statListItemTitle', { thin: true, grey: true })}>
                    {t('dashboard.analitycs.storyModal.close')}
                  </span>
                  <span className={b('statListItemValue', { thin: true, grey: true })}>
                    {storyData.statistic?.close || 0}
                  </span>
                </div>

                <div className={b('statListItem')}>
                  <span className={b('statListItemTitle', { bold: true })}>
                    {t('dashboard.analitycs.storyModal.averageTime')}
                  </span>
                  <span className={b('statListItemValue', { bold: true })}>
                    {storyData.statistic?.duration
                      ? shortEnglishHumanizer(storyData.statistic.duration * 1000)
                      : '0s'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </FreshModal>
      ) : null}
    </>
  );
};
