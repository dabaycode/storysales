import React from 'react';
import {
  EllipseIcon,
  ImageIcon,
  ReadOnlyWidgetControl,
  RectangleIcon,
  StoryEditorAction,
  TextIcon,
  useStoryEditorDispatch
} from '@modules';
import { RootState, useAppDispatch } from '@store';
import {
  BackgroundBlob,
  GroupsType,
  MessageTypes,
  createObjectWithPosition,
  fetchUpdateStoryWidgetBackground,
  fetchUpdateTemplateStoryWidgetBackground,
  informSlice
} from '@features';
import { useTranslation } from 'react-i18next';
import {
  ButtonIcon,
  ImageLoaderWrapper,
  SwipeUpCircleIcon,
  VideoIcon
} from '@modules/EditorModule/widgets';
import { nanoid } from 'nanoid';
import { onUploadProgress } from '@features/inform/utils';
import { useSelector } from 'react-redux';
import StoryWidgetFactory from '@features/stories/utils/StoryWidgetFactory';
import {
  ClickMeState,
  MediaType,
  TextState,
  TextWidgetParamsType,
  WidgetObjectType,
  WidgetsTypes
} from '@storysdk/react';
import { useCurrentStoriesSlice, useCurrentStoriesType } from '@features/stories/hooks';
import { useParams } from 'react-router-dom';
import { WidgetItem, WidgetList } from './WidgetList/WidgetList';
import { WIDGET_PARAMS } from './consts';

export const EditorSimpleTab = () => {
  const { type } = useParams<{
    type: GroupsType;
  }>();

  const { t } = useTranslation();

  const dispatch = useAppDispatch();

  const currentStoriesType = useCurrentStoriesType(type);
  const currentStoriesSlice = useCurrentStoriesSlice(type);

  const storyEditorDispatch = useStoryEditorDispatch();

  const appSettings = useSelector((store: RootState) => store.appManager.current?.settings);
  const recentFont = useSelector((store: RootState) => store.fonts.recentFont);
  const stories = useSelector((store: RootState) => store[currentStoriesType].stories);
  const selectedLayersGroupId = useSelector(
    (store: RootState) => store[currentStoriesType].editor.selectedLayersGroupId
  );
  const selectedStoryId = selectedLayersGroupId
    ? stories[selectedLayersGroupId].activeLayerId
    : null;
  const storiesArr = Object.values(stories).sort((storyA, storyB) =>
    storyA.position < storyB.position ? -1 : 1
  );

  const getNextStoryId = () => {
    if (!selectedStoryId) return undefined;

    const selectedStoryPosition = storiesArr.map((story) => story.id).indexOf(selectedStoryId);

    if (selectedStoryPosition !== storiesArr.length - 1) {
      return storiesArr[selectedStoryPosition + 1].activeLayerId;
    }

    return undefined;
  };

  const nextStoryId = getNextStoryId();

  const getContent = (type: WidgetsTypes) => {
    let content = appSettings?.defaultWidgetsContent?.[type];

    if (content && type === WidgetsTypes.CLICK_ME) {
      content = {
        ...content,
        params: {
          ...content.params,
          actionType: 'story',
          storyId: nextStoryId ?? ''
        }
      } as ClickMeState;
    } else if (content && type === WidgetsTypes.TEXT) {
      content = {
        ...content,
        params: {
          ...content.params,
          lineHeight: (content.params as TextWidgetParamsType)?.lineHeight || 100,
          text: (content.params as TextWidgetParamsType)?.text || t('editor.widgets.yourText')
        }
      } as TextState;
    }

    return content;
  };

  const createObject = (type: WidgetsTypes) => (e: React.MouseEvent<HTMLButtonElement>) => {
    storyEditorDispatch?.({
      type: StoryEditorAction.ADD_STORY_WIDGET,
      payload: StoryWidgetFactory.make(type, getContent(type))
    });
    e.currentTarget.blur();
  };

  const createText = (e: React.MouseEvent<HTMLButtonElement>) => {
    const textParams = StoryWidgetFactory.makeWithPosition({
      type: WidgetsTypes.TEXT,
      position: {
        x: WIDGET_PARAMS[WidgetsTypes.TEXT].x,
        y: WIDGET_PARAMS[WidgetsTypes.TEXT].y,
        width: WIDGET_PARAMS[WidgetsTypes.TEXT].width,
        height: WIDGET_PARAMS[WidgetsTypes.TEXT].height,
        realWidth: WIDGET_PARAMS[WidgetsTypes.TEXT].width,
        realHeight: WIDGET_PARAMS[WidgetsTypes.TEXT].height,
        isHeightLocked: true,
        rotate: 0,
        origin: {
          x: WIDGET_PARAMS[WidgetsTypes.TEXT].x,
          y: WIDGET_PARAMS[WidgetsTypes.TEXT].y,
          width: WIDGET_PARAMS[WidgetsTypes.TEXT].width,
          height: WIDGET_PARAMS[WidgetsTypes.TEXT].height
        }
      },
      font: recentFont,
      content: getContent(WidgetsTypes.TEXT)
    });

    storyEditorDispatch?.({
      type: StoryEditorAction.ADD_STORY_WIDGET,
      payload: textParams
    });

    storyEditorDispatch?.({
      type: StoryEditorAction.SET_SELECTED_WIDGETS_IDS,
      payload: [textParams.id]
    });

    e.currentTarget.blur();
  };

  const handleLoadMedia = async (contentType: MediaType, file: Blob, metadata?: any) => {
    const newModalId = nanoid(6);

    dispatch(
      informSlice.actions.addMessage({
        id: newModalId,
        type: MessageTypes.PROGRESS,
        // @ts-ignoresss
        text: file.name
      })
    );

    let newWidget;

    if (contentType === MediaType.IMAGE) {
      const widget = StoryWidgetFactory.makeWithPosition({
        type: WidgetsTypes.IMAGE,
        position: {
          x: WIDGET_PARAMS[WidgetsTypes.IMAGE].x,
          y: WIDGET_PARAMS[WidgetsTypes.IMAGE].y,
          width: WIDGET_PARAMS[WidgetsTypes.IMAGE].width,
          height: WIDGET_PARAMS[WidgetsTypes.IMAGE].height,
          realWidth: WIDGET_PARAMS[WidgetsTypes.IMAGE].width,
          realHeight: WIDGET_PARAMS[WidgetsTypes.IMAGE].height,
          isHeightLocked: true,
          rotate: 0,
          origin: {
            x: WIDGET_PARAMS[WidgetsTypes.IMAGE].x,
            y: WIDGET_PARAMS[WidgetsTypes.IMAGE].y,
            width: WIDGET_PARAMS[WidgetsTypes.IMAGE].width,
            height: WIDGET_PARAMS[WidgetsTypes.IMAGE].height
          }
        }
      });

      newWidget = {
        ...widget,
        content: {
          ...widget.content,
          params: {
            ...widget.content.params,
            imageUrl: URL.createObjectURL(file)
          }
        }
      } as WidgetObjectType;
    } else if (contentType === MediaType.VIDEO) {
      const widget = StoryWidgetFactory.makeWithPosition({
        type: WidgetsTypes.VIDEO,
        position: {
          x: WIDGET_PARAMS[WidgetsTypes.VIDEO].x,
          y: WIDGET_PARAMS[WidgetsTypes.VIDEO].y,
          width: WIDGET_PARAMS[WidgetsTypes.VIDEO].width,
          height: WIDGET_PARAMS[WidgetsTypes.VIDEO].height,
          realWidth: WIDGET_PARAMS[WidgetsTypes.VIDEO].width,
          realHeight: WIDGET_PARAMS[WidgetsTypes.VIDEO].height,
          isHeightLocked: true,
          rotate: 0,
          origin: {
            x: WIDGET_PARAMS[WidgetsTypes.VIDEO].x,
            y: WIDGET_PARAMS[WidgetsTypes.VIDEO].y,
            width: WIDGET_PARAMS[WidgetsTypes.VIDEO].width,
            height: WIDGET_PARAMS[WidgetsTypes.VIDEO].height
          }
        }
      });

      newWidget = {
        ...widget,
        content: {
          ...widget.content,
          params: {
            ...widget.content.params,
            videoUrl: URL.createObjectURL(file),
            metadata
          }
        }
      } as WidgetObjectType;
    } else {
      newWidget = StoryWidgetFactory.make(WidgetsTypes.RECTANGLE);
    }

    dispatch(currentStoriesSlice.actions.addStoryWidget({ widget: newWidget, preventSave: true }));

    const params = {
      widgetId: newWidget.id,
      widgetType: newWidget.content.type,
      background: { type: contentType, value: file, metadata } as BackgroundBlob,
      onUploadProgress: onUploadProgress(dispatch),
      modalProgressId: newModalId,
      mediaType: contentType
    };

    if (type === GroupsType.TEMPLATE) {
      dispatch(fetchUpdateTemplateStoryWidgetBackground(params));
    } else {
      dispatch(fetchUpdateStoryWidgetBackground(params));
    }
  };

  return (
    <WidgetList>
      <WidgetItem onClick={createText}>
        <ReadOnlyWidgetControl icon={TextIcon} justifyStart text={t('editor.widgets.text')} />
      </WidgetItem>
      <WidgetItem onClick={createObject(WidgetsTypes.RECTANGLE)}>
        <ReadOnlyWidgetControl
          icon={RectangleIcon}
          justifyStart
          text={t('editor.widgets.rectangle')}
        />
      </WidgetItem>
      <WidgetItem onClick={createObject(WidgetsTypes.ELLIPSE)}>
        <ReadOnlyWidgetControl icon={EllipseIcon} justifyStart text={t('editor.widgets.ellipse')} />
      </WidgetItem>
      <WidgetItem>
        <ImageLoaderWrapper onLoad={handleLoadMedia}>
          <ReadOnlyWidgetControl icon={ImageIcon} justifyStart text={t('editor.widgets.image')} />
        </ImageLoaderWrapper>
      </WidgetItem>
      <WidgetItem>
        <ImageLoaderWrapper onlyVideo onLoad={handleLoadMedia}>
          <ReadOnlyWidgetControl icon={VideoIcon} justifyStart text={t('editor.widgets.video')} />
        </ImageLoaderWrapper>
      </WidgetItem>
      <WidgetItem
        onClick={createObjectWithPosition({
          dispatch: storyEditorDispatch,
          type: WidgetsTypes.CLICK_ME,
          position: {
            x: WIDGET_PARAMS[WidgetsTypes.CLICK_ME].x,
            y: WIDGET_PARAMS[WidgetsTypes.CLICK_ME].y,
            width: WIDGET_PARAMS[WidgetsTypes.CLICK_ME].width,
            height: WIDGET_PARAMS[WidgetsTypes.CLICK_ME].height,
            realWidth: WIDGET_PARAMS[WidgetsTypes.CLICK_ME].width,
            realHeight: WIDGET_PARAMS[WidgetsTypes.CLICK_ME].height,
            isHeightLocked: false
          },
          originPosition: {
            width: WIDGET_PARAMS[WidgetsTypes.CLICK_ME].width,
            height: WIDGET_PARAMS[WidgetsTypes.CLICK_ME].height
          },
          recentFont,
          content: getContent(WidgetsTypes.CLICK_ME),
          nextStoryId
        })}
      >
        <ReadOnlyWidgetControl icon={ButtonIcon} justifyStart text={t('editor.widgets.button')} />
      </WidgetItem>
      <WidgetItem
        onClick={createObjectWithPosition({
          dispatch: storyEditorDispatch,
          type: WidgetsTypes.SWIPE_UP,
          position: {
            width: WIDGET_PARAMS[WidgetsTypes.SWIPE_UP].width,
            height: WIDGET_PARAMS[WidgetsTypes.SWIPE_UP].height,
            realWidth: WIDGET_PARAMS[WidgetsTypes.SWIPE_UP].width,
            realHeight: WIDGET_PARAMS[WidgetsTypes.SWIPE_UP].height,
            isHeightLocked: false
          },
          originPosition: {
            width: WIDGET_PARAMS[WidgetsTypes.SWIPE_UP].width,
            height: WIDGET_PARAMS[WidgetsTypes.SWIPE_UP].height
          },
          recentFont
        })}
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
