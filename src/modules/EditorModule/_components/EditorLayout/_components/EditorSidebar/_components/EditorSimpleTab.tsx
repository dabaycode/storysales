import React from 'react';
import { EllipseIcon, ImageIcon, ReadOnlyWidgetControl, RectangleIcon, TextIcon } from '@modules';
import { useAppDispatch } from '@store';
import {
  BackgroundBlob,
  fetchUpdateStoryWidgetBackground,
  informSlice,
  storiesSlice,
  StoryObjectType
} from '@features';
import { useTranslation } from 'react-i18next';
import { ImageLoaderWrapper } from '@modules/EditorModule/widgets';
import { nanoid } from 'nanoid';
import { onUploadProgress } from '@features/inform/utils';
import StoryWidgetFactory from '../../../../../../../features/stories/utils/StoryWidgetFactory';
import { WidgetItem, WidgetList } from './WidgetList/WidgetList';

const storyWidgetFactory = new StoryWidgetFactory();

export const EditorSimpleTab = () => {
  const dispatch = useAppDispatch();

  const { t } = useTranslation();

  const createObject = (type: StoryObjectType) => (e: React.MouseEvent<HTMLButtonElement>) => {
    dispatch(storiesSlice.actions.addStoryWidget(storyWidgetFactory.make(type)));
    e.currentTarget.blur();
  };

  const createText = (e: React.MouseEvent<HTMLButtonElement>) => {
    dispatch(
      storiesSlice.actions.addStoryWidget(
        storyWidgetFactory.makeWithPosition(StoryObjectType.TEXT, {
          x: 140,
          y: 85,
          width: 90,
          height: 27,
          center: {
            x: 185,
            y: 98.5
          },
          realWidth: 90,
          realHeight: 27,
          rotate: 0
        })
      )
    );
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
