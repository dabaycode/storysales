import { StoryVideoBackground } from '@features/stories/components';
import { Story } from '@features/stories/types';
import { getReducedValue } from '@features/stories/utils';
import { renderBackgroundStyles } from '@modules/EditorModule/utils';
import React, { useEffect, useState } from 'react';
import { CARD_WIDTH_INIT } from '@features';
import block from 'bem-cn';
import { DateTime } from 'luxon';
import { useCardSize } from '@hooks';
import './StoryEditorBackground.scss';
import { IconIphoneBattery, IconIphoneCellular, IconIphoneWifi } from '@components';

interface StoryEditorBackgroundProps {
  selectedStory: Story;
  cardTop: number;
  cardWeight: number;
  cardHeight: number;
}

const BACKGROUND_HEIGHT_SIZE_INDEX = 0.727;

const INIT_ELEMENT_STYLES = {
  backgroundTop: 19,
  bakgroundBorderRadius: 20,
  topFontSize: 14,
  paddingSideMockTop: 47,
  paddingSideMockBottom: 24,
  paddingBottomMockTop: 12,
  paddingBottomMockBottom: 51,
  mockIconCellularWidth: 17,
  mockIconWifiWidth: 15,
  mockIconBatteryWidth: 25,
  mockIconHeight: 17
};

const b = block('StoryEditorBackground');

export const StoryEditorBackground: React.FC<StoryEditorBackgroundProps> = ({
  selectedStory,
  cardTop,
  cardWeight,
  cardHeight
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
    INIT_ELEMENT_STYLES.paddingBottomMockBottom * backgroundSize.width,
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
      {!isBackroundFilled && (
        <>
          <div
            className={b('backroundMockTop')}
            style={{
              height: cardTop,
              paddingLeft: paddingSideMockTop,
              paddingRight: paddingSideMockTop,
              paddingBottom: paddingBottomMockTop
            }}
          >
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
          </div>

          <div
            className={b('backroundMockBottom')}
            style={{
              paddingLeft: paddingSideMockBottom,
              paddingRight: paddingSideMockBottom,
              paddingBottom: paddingBottomMockBottom
            }}
          >
            <img
              alt=""
              className={b('backroundMockBottomImage')}
              src="/images/iphone-mockup-bottom.png"
            />
          </div>
        </>
      )}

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
    </>
  );
};
