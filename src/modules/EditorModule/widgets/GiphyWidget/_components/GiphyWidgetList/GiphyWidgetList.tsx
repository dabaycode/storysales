import React from 'react';
import block from 'bem-cn';
import { Grid, SearchBar, SearchContextManager, SearchContext } from '@giphy/react-components';
import { IGif } from '@giphy/js-types';
import './GiphyWidgetList.scss';
import { useAppDispatch } from '@store';
import { DEFAULT_WIDGET_PARAMS, GroupsType, getScalableValue, storiesSlice } from '@features';
import { nanoid } from 'nanoid';
import { useTranslation } from 'react-i18next';
import { getWidgetPositionLimits } from '@features/stories/consts';
import { WidgetsTypes } from '@storysdk/react';
import { useParams } from 'react-router-dom';
import { useCurrentStoriesSlice } from '@features/stories/hooks';
import { StoryEditorAction, useStoryEditorDispatch } from '@modules';

const b = block('GiphyWidgetList');

const GiphyWidgetListComponent: React.FC = () => {
  const dispatch = useAppDispatch();
  const { fetchGifs, searchKey } = React.useContext(SearchContext);

  const { type } = useParams<{
    type: GroupsType;
  }>();

  const { t } = useTranslation();

  const currentStoriesSlice = useCurrentStoriesSlice(type);
  const storyEditorDispatch = useStoryEditorDispatch();

  const handleGifClick = (gif: IGif) => {
    storyEditorDispatch &&
      storyEditorDispatch({
        type: StoryEditorAction.ADD_STORY_WIDGET,
        payload: {
          id: `WG${nanoid()}`,
          position: {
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
          positionLimits: getWidgetPositionLimits(WidgetsTypes.GIPHY),
          content: {
            type: WidgetsTypes.GIPHY,
            params: {
              gif: gif.images.original.webp,
              widgetOpacity: 100,
              borderRadius: 0
            }
          }
        }
      });
  };

  // const handleGifClick = (gif: IGif) => {
  //   dispatch(
  //     currentStoriesSlice.actions.addStoryWidget({
  //       id: `WG${nanoid()}`,
  //       position: {
  //         rotate: 0,
  //         x: getScalableValue(DEFAULT_WIDGET_PARAMS.x),
  //         y: getScalableValue(DEFAULT_WIDGET_PARAMS.y),
  //         width: getScalableValue(DEFAULT_WIDGET_PARAMS.width),
  //         height: getScalableValue(DEFAULT_WIDGET_PARAMS.height),
  //         realWidth: getScalableValue(DEFAULT_WIDGET_PARAMS.width),
  //         realHeight: getScalableValue(DEFAULT_WIDGET_PARAMS.height),
  //         origin: {
  //           x: getScalableValue(DEFAULT_WIDGET_PARAMS.x),
  //           y: getScalableValue(DEFAULT_WIDGET_PARAMS.y),
  //           width: getScalableValue(DEFAULT_WIDGET_PARAMS.width),
  //           height: getScalableValue(DEFAULT_WIDGET_PARAMS.height)
  //         }
  //       },
  //       positionLimits: getWidgetPositionLimits(WidgetsTypes.GIPHY),
  //       content: {
  //         type: WidgetsTypes.GIPHY,
  //         params: {
  //           gif: gif.images.original.webp,
  //           widgetOpacity: 100,
  //           borderRadius: 0
  //         }
  //       }
  //     })
  //   );
  // };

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
