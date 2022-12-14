import { StoryVideoBackground } from '@features/stories/components';
import { Story } from '@features/stories/types';
import { getReducedValue } from '@features/stories/utils';
import { renderBackgroundStyles } from '@modules/EditorModule/utils';
import React, { useEffect, useState } from 'react';
import { BondsType, CARD_WIDTH_INIT } from '@features';
import block from 'bem-cn';
import { DateTime } from 'luxon';
import { useTranslation } from 'react-i18next';
import { useCardSize } from '@hooks';
import './StoryEditorBackground.scss';
import { IconIphoneBattery, IconIphoneCellular, IconIphoneWifi } from '@components';

interface StoryEditorBackgroundProps {
  selectedStory: Story;
  cardTop: number;
  cardWeight: number;
  cardHeight: number;
  showBounds: BondsType;
}

const BACKGROUND_HEIGHT_SIZE_INDEX = 0.727;

const INIT_ELEMENT_STYLES = {
  backgroundTop: 19,
  bakgroundBorderRadius: 20,
  topFontSize: 14,
  paddingSideMockTop: 37,
  paddingSideMockBottom: 14,
  paddingBottomMockTop: 12,
  paddingTopMockBottom: 25,
  paddingBottomMockBottom: 51,
  mockIconCellularWidth: 17,
  mockIconWifiWidth: 15,
  mockIconBatteryWidth: 25,
  mockIconHeight: 17,
  tooltipFontSize: 12,
  tooltipPostition: 20
};

const b = block('StoryEditorBackground');

export const StoryEditorBackground: React.FC<StoryEditorBackgroundProps> = ({
  selectedStory,
  cardTop,
  cardWeight,
  cardHeight,
  showBounds
}) => {
  const isBackroundFilled = selectedStory.background.isFilled;
  const backgroundSize = useCardSize(undefined, BACKGROUND_HEIGHT_SIZE_INDEX);
  const [time, setTime] = useState(DateTime.now().toFormat('HH:mm'));

  const [isVideoLoading, setVideoLoading] = useState(false);

  const backgroundTop = getReducedValue(
    INIT_ELEMENT_STYLES.backgroundTop * backgroundSize.width,
    CARD_WIDTH_INIT
  );
  const topFontSize = getReducedValue(
    INIT_ELEMENT_STYLES.topFontSize * backgroundSize.width,
    CARD_WIDTH_INIT
  );
  const paddingSideMockTop = getReducedValue(
    INIT_ELEMENT_STYLES.paddingSideMockTop * backgroundSize.width,
    CARD_WIDTH_INIT
  );
  const paddingSideMockBottom = getReducedValue(
    INIT_ELEMENT_STYLES.paddingSideMockBottom * backgroundSize.width,
    CARD_WIDTH_INIT
  );
  const paddingBottomMockTop = getReducedValue(
    INIT_ELEMENT_STYLES.paddingBottomMockTop * backgroundSize.width,
    CARD_WIDTH_INIT
  );
  const paddingBottomMockBottom = getReducedValue(
    INIT_ELEMENT_STYLES.paddingBottomMockBottom * backgroundSize.width,
    CARD_WIDTH_INIT
  );
  const mockIconCellularWidth = getReducedValue(
    INIT_ELEMENT_STYLES.mockIconCellularWidth * backgroundSize.width,
    CARD_WIDTH_INIT
  );
  const mockIconWifiWidth = getReducedValue(
    INIT_ELEMENT_STYLES.mockIconWifiWidth * backgroundSize.width,
    CARD_WIDTH_INIT
  );
  const mockIconBatteryWidth = getReducedValue(
    INIT_ELEMENT_STYLES.mockIconBatteryWidth * backgroundSize.width,
    CARD_WIDTH_INIT
  );
  const mockIconHeight = getReducedValue(
    INIT_ELEMENT_STYLES.mockIconHeight * backgroundSize.width,
    CARD_WIDTH_INIT
  );
  const paddingTopMockBottom = getReducedValue(
    INIT_ELEMENT_STYLES.paddingTopMockBottom * backgroundSize.width,
    CARD_WIDTH_INIT
  );
  const tooltipFontSize = getReducedValue(
    INIT_ELEMENT_STYLES.tooltipFontSize * backgroundSize.width,
    CARD_WIDTH_INIT
  );
  const tooltipPostition = getReducedValue(
    INIT_ELEMENT_STYLES.tooltipPostition * backgroundSize.width,
    CARD_WIDTH_INIT
  );

  const { t } = useTranslation();

  useEffect(() => {
    if (selectedStory.background.type === 'video') {
      setVideoLoading(true);
    }
  }, [selectedStory.background.type]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(DateTime.now().toFormat('HH:mm'));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div
        className={b('background')}
        style={{
          background: renderBackgroundStyles(selectedStory.background),
          width: isBackroundFilled ? backgroundSize.width : cardWeight,
          height: isBackroundFilled ? backgroundSize.height : cardHeight,
          top: isBackroundFilled ? backgroundTop : cardTop,
          borderRadius: isBackroundFilled ? INIT_ELEMENT_STYLES.bakgroundBorderRadius : 0
        }}
      >
        {selectedStory.background.type === 'video' && (
          <StoryVideoBackground
            autoplay
            isLoading={isVideoLoading}
            src={selectedStory.background.value}
            onLoadEnd={() => {
              setVideoLoading(false);
            }}
          />
        )}
      </div>

      <div
        className={b('backroundMockTop', {
          yellow: showBounds.top,
          transparent: !showBounds.top
        })}
        style={{
          height: cardTop,
          paddingLeft: paddingSideMockTop,
          paddingRight: paddingSideMockTop,
          paddingBottom: paddingBottomMockTop
        }}
      >
        {showBounds.top && (
          <div
            className={b('tooltip')}
            style={{
              top: tooltipPostition,
              fontSize: tooltipFontSize
            }}
          >
            {t('editor.safeZoneTooltipText')}
          </div>
        )}

        {!isBackroundFilled && (
          <>
            <span
              className={b('backroundMockTopTime')}
              style={{
                fontSize: topFontSize
              }}
            >
              {time}
            </span>
            <div
              className={b('backroundMockTopRightContainer')}
              style={{
                height: mockIconHeight
              }}
            >
              <div
                className={b('backroundMockTopIconWrapper')}
                style={{
                  width: mockIconCellularWidth
                }}
              >
                <IconIphoneCellular className={b('backroundMockTopIcon').toString()} />
              </div>
              <div
                className={b('backroundMockTopIconWrapper')}
                style={{
                  width: mockIconWifiWidth
                }}
              >
                <IconIphoneWifi className={b('backroundMockTopIcon').toString()} />
              </div>
              <div
                className={b('backroundMockTopIconWrapper')}
                style={{
                  width: mockIconBatteryWidth
                }}
              >
                <IconIphoneBattery className={b('backroundMockTopIcon').toString()} />
              </div>
            </div>
          </>
        )}
      </div>

      <div
        className={b('backroundMockBottom', {
          yellow: showBounds.bottom,
          transparent: isBackroundFilled && !showBounds.bottom
        })}
        style={{
          paddingTop: paddingTopMockBottom,
          paddingLeft: paddingSideMockBottom,
          paddingRight: paddingSideMockBottom,
          paddingBottom: paddingBottomMockBottom
        }}
      >
        <img
          alt=""
          className={b('backroundMockBottomImage', { hide: isBackroundFilled })}
          src="/images/iphone-mockup-bottom.png"
        />

        {showBounds.bottom && (
          <div
            className={b('tooltip')}
            style={{
              bottom: tooltipPostition,
              fontSize: tooltipFontSize
            }}
          >
            {t('editor.safeZoneTooltipText')}
          </div>
        )}
      </div>
    </>
  );
};
