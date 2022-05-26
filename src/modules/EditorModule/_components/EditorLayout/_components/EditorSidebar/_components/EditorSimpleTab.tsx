import React from 'react';
import { EllipseWidget, RectangleWidget, TextWidget } from '@modules';
import { useAppDispatch } from '@store';
import { storiesSlice, StoryObjectType } from '@features';
import { useTranslation } from 'react-i18next';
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
            x: 140 + 45,
            y: 85 + 27 / 2
          },
          realWidth: 90,
          realHeight: 27,
          rotate: 0
        })
      )
    );
    e.currentTarget.blur();
  };

  return (
    <WidgetList>
      <WidgetItem onClick={createText}>
        <TextWidget isReadOnly readOnlyTitle={t('editor.widgets.text')} />
      </WidgetItem>
      <WidgetItem onClick={createObject(StoryObjectType.RECTANGLE)}>
        <RectangleWidget isReadOnly readOnlyTitle={t('editor.widgets.rectangle')} />
      </WidgetItem>
      <WidgetItem onClick={createObject(StoryObjectType.ELLIPSE)}>
        <EllipseWidget isReadOnly readOnlyTitle={t('editor.widgets.ellipse')} />
      </WidgetItem>
    </WidgetList>
  );
};
