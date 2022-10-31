import React, { useCallback, useEffect, useState } from 'react';
import block from 'bem-cn';
import './StoryEditor.scss';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import { renderBackgroundStyles } from '@modules/EditorModule/utils';
import { StoryVideoBackground } from '@features/stories/components';
import { Story, STORY_CENTER, WidgetType } from '@features';
import { useCardScale, useDebounce } from '@hooks';
import StoryObjectComponent from '../WidgetFactory/WidgetFactory';
import { storiesSlice } from '../../storiesSlice';
import { StoryEditorLines } from './components/StoryEditorLines';

const b = block('StoryEditor');

interface StoryEditorProps {
  isAltPressed?: boolean;
}

const ARROW_BUTTONS = ['ArrowUp', 'ArrowDown', 'ArrowRight', 'ArrowLeft'];

const StoryEditor: React.FC<StoryEditorProps> = ({ isAltPressed }) => {
  const selectedStoryId =
    useSelector(({ stories }: RootState) => stories.editor.selectedStoryId) ?? '';
  const selectedWidgetId = useSelector(({ stories }: RootState) => stories.editor.selectedWidgetId);
  const selectedStory = useSelector(({ stories }: RootState) => stories.stories[selectedStoryId]);
  const hoveredWidgetId = useSelector((store: RootState) => store.stories.editor.hoveredWidgetId);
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

  const handleWidgetChange = (payload: WidgetType, isFirst?: boolean) => {
    if (!isChanged && !isFirst) {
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

  const hoveredWidgets = storyState?.widgets.filter((widget) => widget.id === hoveredWidgetId);
  const hoveredWidget = hoveredWidgets?.length ? hoveredWidgets[0] : undefined;

  const selectedWidgets = storyState?.widgets.filter((widget) => widget.id === selectedWidgetId);
  const selectedWidget = selectedWidgets?.length ? selectedWidgets[0] : undefined;

  const [showLine, setShowLine] = useState({
    horizontal: false,
    vertical: false
  });

  const [isWidgetMoving, setIsWidgetMoving] = useState(false);

  const handleDrag = (isMoving: boolean) => {
    setIsWidgetMoving(isMoving);
  };

  useEffect(() => {
    if (selectedWidget && isWidgetMoving) {
      const centerX = selectedWidget.position.center.x;
      const centerY = selectedWidget.position.center.y;

      if (centerX === STORY_CENTER.x) {
        setShowLine((prevState) => ({ ...prevState, vertical: true }));
      } else {
        setShowLine((prevState) => ({ ...prevState, vertical: false }));
      }

      if (centerY === STORY_CENTER.y) {
        setShowLine((prevState) => ({ ...prevState, horizontal: true }));
      } else {
        setShowLine((prevState) => ({ ...prevState, horizontal: false }));
      }
    }
  }, [selectedWidget, isWidgetMoving]);

  const storyChanged = useDebounce(storyState, 300);

  useEffect(() => {
    setStoryState(selectedStory);
  }, [selectedStory]);

  useEffect(() => {
    if (storyChanged && isChanged && JSON.stringify(storyState) !== JSON.stringify(selectedStory)) {
      dispatch(storiesSlice.actions.updateStory(storyChanged));
    }
  }, [storyChanged, isChanged]);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      const isNotInput =
        // @ts-ignore
        event.target?.localName !== 'input' && event.target?.localName !== 'textarea';

      if (selectedWidget && isNotInput && ARROW_BUTTONS.includes(event.key)) {
        let selectedWidgetPosition = selectedWidget.position;
        event.preventDefault();
        switch (event.key) {
          case 'ArrowUp':
            selectedWidgetPosition = {
              ...selectedWidgetPosition,
              y: selectedWidgetPosition.y - 1,
              center: {
                ...selectedWidgetPosition.center,
                y: selectedWidgetPosition.center.y - 1
              }
            };
            setIsWidgetMoving(true);
            break;
          case 'ArrowDown':
            selectedWidgetPosition = {
              ...selectedWidgetPosition,
              y: selectedWidgetPosition.y + 1,
              center: {
                ...selectedWidgetPosition.center,
                y: selectedWidgetPosition.center.y + 1
              }
            };
            setIsWidgetMoving(true);
            break;
          case 'ArrowLeft':
            selectedWidgetPosition = {
              ...selectedWidgetPosition,
              x: selectedWidgetPosition.x - 1,
              center: {
                ...selectedWidgetPosition.center,
                x: selectedWidgetPosition.center.x - 1
              }
            };
            setIsWidgetMoving(true);
            break;
          case 'ArrowRight':
            selectedWidgetPosition = {
              ...selectedWidgetPosition,
              x: selectedWidgetPosition.x + 1,
              center: {
                ...selectedWidgetPosition.center,
                x: selectedWidgetPosition.center.x + 1
              }
            };
            setIsWidgetMoving(true);
            break;
        }

        const newWidget = {
          ...selectedWidget,
          position: selectedWidgetPosition
        };

        const newStory = {
          ...selectedStory,
          widgets: selectedStory.widgets.map((item) => {
            if (item.id === newWidget.id) {
              return newWidget;
            }

            return item;
          })
        };

        dispatch(storiesSlice.actions.updateStory(newStory));
      }
    },
    [selectedWidget]
  );

  const handleKeyUp = useCallback((event: KeyboardEvent) => {
    if (ARROW_BUTTONS.includes(event.key)) {
      setIsWidgetMoving(false);
    }
  }, []);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);

  useEffect(() => {
    document.addEventListener('keyup', handleKeyUp);
    return () => {
      document.removeEventListener('keyup', handleKeyUp);
    };
  }, [handleKeyUp]);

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
        const hasSelected = !!selectedWidgetId;
        const isSelected = widget.id === selectedWidgetId;
        const isHovered = widget.id === hoveredWidgetId;

        return (
          <StoryObjectComponent
            hasSelected={hasSelected}
            hoveredWidget={hoveredWidget}
            isAltPressed={isAltPressed}
            isHovered={isHovered}
            isSelected={isSelected}
            key={widget.id}
            widget={widget}
            zIndex={index + 3}
            onChange={handleWidgetChange}
            onDrag={handleDrag}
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

      {isWidgetMoving && (
        <StoryEditorLines showHorizontal={showLine.horizontal} showVertical={showLine.vertical} />
      )}
    </div>
  );
};

export default StoryEditor;
