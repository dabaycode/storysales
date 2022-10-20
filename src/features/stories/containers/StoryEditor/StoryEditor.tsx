import React, { useEffect, useState } from 'react';
import block from 'bem-cn';
import './StoryEditor.scss';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import { renderBackgroundStyles } from '@modules/EditorModule/utils';
import { StoryVideoBackground } from '@features/stories/components';
import { Story, WidgetType } from '@features';
import { useCardScale, useDebounce } from '@hooks';
import StoryObjectComponent from '../WidgetFactory/WidgetFactory';
import { storiesSlice } from '../../storiesSlice';

const b = block('StoryEditor');

const StoryEditor: React.FC = () => {
  const selectedStoryId =
    useSelector(({ stories }: RootState) => stories.editor.selectedStoryId) ?? '';
  const selectedWidgetId = useSelector(({ stories }: RootState) => stories.editor.selectedWidgetId);
  const selectedStory = useSelector(({ stories }: RootState) => stories.stories[selectedStoryId]);
  const dispatch = useAppDispatch();
  const [isVideoLoading, setVideoLoading] = useState(false);
  const [storyState, setStoryState] = useState<Story | null>(selectedStory);
  const [isChanged, setIsChanged] = useState(false);

  const scale = useCardScale();

  const handleDiscardSelect = () => {
    dispatch(storiesSlice.actions.setSelectedStoryWidgetId(null));
  };

  useEffect(() => {
    if (selectedStory?.background.type === 'video') {
      setVideoLoading(true);
    }
  }, [selectedStory?.background.type]);

  const handleWidgetChange = (payload: WidgetType) => {
    if (!isChanged) {
      setIsChanged(true);
    }

    setStoryState((prevState) => {
      if (prevState) {
        return {
          ...prevState,
          widgets: prevState.widgets.map((widget) => {
            if (widget.id === payload.id) {
              return {
                ...widget,
                ...payload
              };
            }
            return widget;
          })
        };
      }
      return null;
    });
  };

  const storyChanged = useDebounce(storyState, 300);
  const selectedStoryChanged = useDebounce(selectedStory, 10);

  useEffect(() => {
    setStoryState(selectedStoryChanged);
  }, [selectedStoryChanged]);

  useEffect(() => {
    if (
      storyChanged &&
      isChanged &&
      JSON.stringify(storyState) !== JSON.stringify(selectedStoryChanged)
    ) {
      dispatch(storiesSlice.actions.updateStory(storyChanged));
    }
  }, [storyChanged, isChanged]);

  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events,jsx-a11y/no-static-element-interactions
    <div
      className={b()}
      style={{
        background: renderBackgroundStyles(storyState?.background),
        transform: `scale(${scale})`
      }}
      onClick={handleDiscardSelect}
    >
      {storyState?.widgets.map((widget, index) => {
        const isSelected = widget.id === selectedWidgetId;

        return (
          <StoryObjectComponent
            isSelected={isSelected}
            key={widget.id}
            widget={widget}
            zIndex={index + 3}
            onChange={handleWidgetChange}
          />
        );
      })}

      {storyState?.background.type === 'video' && (
        <StoryVideoBackground
          autoplay
          isLoading={isVideoLoading}
          src={storyState.background.value}
          onLoadEnd={() => {
            setVideoLoading(false);
          }}
        />
      )}
    </div>
  );
};

export default StoryEditor;
