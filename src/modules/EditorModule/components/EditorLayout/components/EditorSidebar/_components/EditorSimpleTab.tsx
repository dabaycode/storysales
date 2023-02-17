import React from 'react';
import { EllipseIcon, ImageIcon, ReadOnlyWidgetControl, RectangleIcon, TextIcon } from '@modules';
import { RootState, useAppDispatch } from '@store';
import {
  BackgroundBlob,
  ClickMeState,
  createObjectWithPosition,
  fetchUpdateStoryWidgetBackground,
  getScalableValue,
  informSlice,
  storiesSlice,
  StoryObjectType
} from '@features';
import { useTranslation } from 'react-i18next';
import { ButtonIcon, ImageLoaderWrapper, SwipeUpCircleIcon } from '@modules/EditorModule/widgets';
import { nanoid } from 'nanoid';
import { onUploadProgress } from '@features/inform/utils';
import { useSelector } from 'react-redux';
import StoryWidgetFactory from '@features/stories/utils/StoryWidgetFactory';
import { WidgetItem, WidgetList } from './WidgetList/WidgetList';
import { WIDGET_PARAMS } from './consts';

const storyWidgetFactory = new StoryWidgetFactory();

export const EditorSimpleTab = () => {
  const dispatch = useAppDispatch();

  const { t } = useTranslation();
  const appSettings = useSelector((store: RootState) => store.appManager.settings);
  const recentFont = useSelector((store: RootState) => store.fonts.recentFont);
  const stories = useSelector((store: RootState) => store.stories.stories);
  const selectedStoryId = useSelector((store: RootState) => store.stories.editor.selectedStoryId);
  const storiesArr = Object.values(stories).sort((storyA, storyB) =>
    storyA.position < storyB.position ? -1 : 1
  );

  const getNextStoryId = () => {
    if (!selectedStoryId) return undefined;

    const selectedStoryPosition = storiesArr.map((story) => story.id).indexOf(selectedStoryId);

    if (selectedStoryPosition !== storiesArr.length - 1) {
      return storiesArr[selectedStoryPosition + 1].id;
    }

    return undefined;
  };

  const nextStoryId = getNextStoryId();

  const getContent = (type: StoryObjectType) => {
    let content = appSettings.defaultWidgetsContent?.[type];

    if (content && type === StoryObjectType.CLICK_ME) {
      content = {
        ...content,
        params: {
          ...content.params,
          actionType: 'story',
          storyId: nextStoryId ?? ''
        }
      } as ClickMeState;
    }

    return content;
  };

  const createObject = (type: StoryObjectType) => (e: React.MouseEvent<HTMLButtonElement>) => {
    dispatch(storiesSlice.actions.addStoryWidget(storyWidgetFactory.make(type, getContent(type))));
    e.currentTarget.blur();
  };

  const createText = (e: React.MouseEvent<HTMLButtonElement>) => {
    const textParams = storyWidgetFactory.makeWithPosition(
      StoryObjectType.TEXT,
      {
        x: WIDGET_PARAMS[StoryObjectType.TEXT].x,
        y: WIDGET_PARAMS[StoryObjectType.TEXT].y,
        width: WIDGET_PARAMS[StoryObjectType.TEXT].width,
        height: getScalableValue(WIDGET_PARAMS[StoryObjectType.TEXT].height),
        realWidth: WIDGET_PARAMS[StoryObjectType.TEXT].width,
        realHeight: getScalableValue(WIDGET_PARAMS[StoryObjectType.TEXT].height),
        rotate: 0,
        origin: {
          x: WIDGET_PARAMS[StoryObjectType.TEXT].x,
          y: WIDGET_PARAMS[StoryObjectType.TEXT].y,
          width: WIDGET_PARAMS[StoryObjectType.TEXT].width,
          height: getScalableValue(WIDGET_PARAMS[StoryObjectType.TEXT].height)
        }
      },
      recentFont,
      getContent(StoryObjectType.TEXT)
    );

    dispatch(storiesSlice.actions.addStoryWidget(textParams));
    e.currentTarget.blur();
  };

  const handleLoadImage = async (type: 'image' | 'video', file: Blob) => {
    const widget = storyWidgetFactory.make(StoryObjectType.RECTANGLE);
    await dispatch(storiesSlice.actions.addStoryWidget(widget));

    const newModalId = nanoid(6);

    dispatch(
      informSlice.actions.addMessage({
        id: newModalId,
        type: 'progress',
        // @ts-ignoresss
        text: file.name
      })
    );

    dispatch(
      fetchUpdateStoryWidgetBackground({
        widgetId: widget.id,
        widgetType: widget.content.type,
        background: { type, value: file } as BackgroundBlob,
        onUploadProgress: onUploadProgress(dispatch),
        modalProgressId: newModalId
      })
    );
  };

  return (
    <WidgetList>
      <WidgetItem onClick={createText}>
        <ReadOnlyWidgetControl icon={TextIcon} justifyStart text={t('editor.widgets.text')} />
      </WidgetItem>
      <WidgetItem onClick={createObject(StoryObjectType.RECTANGLE)}>
        <ReadOnlyWidgetControl
          icon={RectangleIcon}
          justifyStart
          text={t('editor.widgets.rectangle')}
        />
      </WidgetItem>
      <WidgetItem onClick={createObject(StoryObjectType.ELLIPSE)}>
        <ReadOnlyWidgetControl icon={EllipseIcon} justifyStart text={t('editor.widgets.ellipse')} />
      </WidgetItem>
      <WidgetItem>
        <ImageLoaderWrapper onLoad={handleLoadImage}>
          <ReadOnlyWidgetControl icon={ImageIcon} justifyStart text={t('editor.widgets.image')} />
        </ImageLoaderWrapper>
      </WidgetItem>
      <WidgetItem
        onClick={createObjectWithPosition(
          dispatch,
          StoryObjectType.CLICK_ME,
          {
            x: WIDGET_PARAMS[StoryObjectType.CLICK_ME].x,
            y: WIDGET_PARAMS[StoryObjectType.CLICK_ME].y,
            width: WIDGET_PARAMS[StoryObjectType.CLICK_ME].width,
            height: WIDGET_PARAMS[StoryObjectType.CLICK_ME].height,
            realWidth: WIDGET_PARAMS[StoryObjectType.CLICK_ME].width,
            realHeight: WIDGET_PARAMS[StoryObjectType.CLICK_ME].height
          },
          {
            width: WIDGET_PARAMS[StoryObjectType.CLICK_ME].width,
            height: WIDGET_PARAMS[StoryObjectType.CLICK_ME].height
          },
          recentFont,
          getContent(StoryObjectType.CLICK_ME),
          nextStoryId
        )}
      >
        <ReadOnlyWidgetControl icon={ButtonIcon} justifyStart text={t('editor.widgets.button')} />
      </WidgetItem>
      <WidgetItem
        onClick={createObjectWithPosition(
          dispatch,
          StoryObjectType.SWIPE_UP,
          {
            width: getScalableValue(WIDGET_PARAMS[StoryObjectType.SWIPE_UP].width),
            height: getScalableValue(WIDGET_PARAMS[StoryObjectType.SWIPE_UP].height),
            realWidth: getScalableValue(WIDGET_PARAMS[StoryObjectType.SWIPE_UP].width),
            realHeight: getScalableValue(WIDGET_PARAMS[StoryObjectType.SWIPE_UP].height)
          },
          {
            width: getScalableValue(WIDGET_PARAMS[StoryObjectType.SWIPE_UP].width),
            height: getScalableValue(WIDGET_PARAMS[StoryObjectType.SWIPE_UP].height)
          },
          recentFont
        )}
      >
        <ReadOnlyWidgetControl
          icon={SwipeUpCircleIcon}
          justifyStart
          text={t('editor.widgets.swipeUp')}
        />
      </WidgetItem>
    </WidgetList>
  );
};
