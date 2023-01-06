import React from 'react';
import { EllipseIcon, ImageIcon, ReadOnlyWidgetControl, RectangleIcon, TextIcon } from '@modules';
import { RootState, useAppDispatch } from '@store';
import {
  BackgroundBlob,
  fetchUpdateStoryWidgetBackground,
  getScalableValue,
  informSlice,
  storiesSlice,
  StoryObjectType
} from '@features';
import { useTranslation } from 'react-i18next';
import { ImageLoaderWrapper } from '@modules/EditorModule/widgets';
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

  const createObject = (type: StoryObjectType) => (e: React.MouseEvent<HTMLButtonElement>) => {
    const content = appSettings?.defaultWidgetsContent
      ? appSettings.defaultWidgetsContent[type]
      : undefined;

    dispatch(storiesSlice.actions.addStoryWidget(storyWidgetFactory.make(type, content)));
    e.currentTarget.blur();
  };

  const createText = (e: React.MouseEvent<HTMLButtonElement>) => {
    const content = appSettings?.defaultWidgetsContent
      ? appSettings.defaultWidgetsContent[StoryObjectType.TEXT]
      : undefined;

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
      content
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
    </WidgetList>
  );
};
