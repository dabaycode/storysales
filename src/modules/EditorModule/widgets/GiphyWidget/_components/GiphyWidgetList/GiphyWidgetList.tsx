import React from 'react';
import block from 'bem-cn';
import { Grid, SearchBar, SearchContextManager, SearchContext } from '@giphy/react-components';
import { IGif } from '@giphy/js-types';
import './GiphyWidgetList.scss';
import { RootState, useAppDispatch } from '@store';
import { DEFAULT_WIDGET_PARAMS, getScalableValue, storiesSlice, StoryObjectType } from '@features';
import { nanoid } from 'nanoid';
import { useTranslation } from 'react-i18next';
import { getWidgetPositionLimits } from '@features/stories/consts';
import { useSelector } from 'react-redux';
import { DEFAULT_WIDGET_ZINDEX } from '@modules/EditorModule/_components/EditorLayout/_components/EditorSidebar/_components/consts';

const b = block('GiphyWidgetList');

const GiphyWidgetListComponent: React.FC = () => {
  const dispatch = useAppDispatch();
  const { fetchGifs, searchKey } = React.useContext(SearchContext);

  const selectedStoryId = useSelector(
    (store: RootState) => store.stories.editor.selectedStoryId ?? ''
  );
  const selectedStoryWidgets = useSelector(
    (store: RootState) => store.stories.stories[selectedStoryId]?.widgets
  );

  const lastZIndex = +selectedStoryWidgets?.reduce(
    (previousValue, currentValue) => {
      if (previousValue.position.zIndex > currentValue.position.zIndex) {
        return previousValue;
      }

      return currentValue;
    },
    {
      position: {
        zIndex: DEFAULT_WIDGET_ZINDEX
      }
    }
  ).position.zIndex;
  const { t } = useTranslation();

  const handleGifClick = (gif: IGif) => {
    dispatch(
      storiesSlice.actions.addStoryWidget({
        id: `WG${nanoid()}`,
        position: {
          zIndex: lastZIndex + 1,
          rotate: 0,
          x: getScalableValue(DEFAULT_WIDGET_PARAMS.x),
          y: getScalableValue(DEFAULT_WIDGET_PARAMS.y),
          width: getScalableValue(DEFAULT_WIDGET_PARAMS.width),
          height: getScalableValue(DEFAULT_WIDGET_PARAMS.height),
          realWidth: getScalableValue(DEFAULT_WIDGET_PARAMS.width),
          realHeight: getScalableValue(DEFAULT_WIDGET_PARAMS.height),
          origin: {
            x: getScalableValue(DEFAULT_WIDGET_PARAMS.x),
            y: getScalableValue(DEFAULT_WIDGET_PARAMS.y),
            width: getScalableValue(DEFAULT_WIDGET_PARAMS.width),
            height: getScalableValue(DEFAULT_WIDGET_PARAMS.height)
          }
        },
        positionLimits: getWidgetPositionLimits(StoryObjectType.GIPHY),
        content: {
          type: StoryObjectType.GIPHY,
          params: {
            gif: gif.images.original.webp,
            widgetOpacity: 100,
            borderRadius: 0
          }
        }
      })
    );
  };

  return (
    <div className={b()}>
      <SearchBar className={b('search')} placeholder={t('editor.searchGiphy')} />
      <div className={b('grid')}>
        <Grid
          columns={2}
          fetchGifs={fetchGifs}
          gutter={8}
          hideAttribution
          key={searchKey}
          noLink
          width={200}
          onGifClick={handleGifClick}
        />
      </div>
    </div>
  );
};

export const GiphyWidgetList = () => (
  <SearchContextManager apiKey="Oy86PFXScJZ4XlmDyfUBFuhITBlXZdJN">
    <GiphyWidgetListComponent />
  </SearchContextManager>
);
