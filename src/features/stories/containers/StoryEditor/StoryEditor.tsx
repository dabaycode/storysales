import React, {
  memo,
  SyntheticEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react';
import block from 'bem-cn';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import { renderBackgroundStyles } from '@modules/EditorModule/utils';
import { StoryVideoBackground } from '@features/stories/components';
import { checkIsNotInput, Story, STORY_CENTER, WidgetType } from '@features';
import _ from 'lodash';
import { useCardScale, useDebounce, useSetState } from '@hooks';
import StoryObjectComponent from '../WidgetFactory/WidgetFactory';
import { storiesSlice } from '../../storiesSlice';
import { StoryEditorLines } from './components/StoryEditorLines';
import { StoryEditorMoveable } from './components/StoryEditorMoveable';
import './StoryEditor.scss';
import { StoryEditorSelect } from './components/StoryEditorSelect';

const b = block('StoryEditor');
interface StoryEditorProps {
  isAltPressed?: boolean;
}

const ARROW_BUTTONS = ['ArrowUp', 'ArrowDown', 'ArrowRight', 'ArrowLeft'];

const StoryEditor: React.FC<StoryEditorProps> = memo(({ isAltPressed }) => {
  const dispatch = useAppDispatch();
  const selectedStoryId =
    useSelector(({ stories }: RootState) => stories.editor.selectedStoryId) ?? '';
  // const selectedWidgetIds = useSelector(
  //   ({ stories }: RootState) => stories.editor.selectedWidgetIds
  // );
  const selectedStory = useSelector(({ stories }: RootState) => stories.stories[selectedStoryId]);
  const [hoveredWidgetId, setHoveredWidgetId] = useState<string | null>(null);
  const [isVideoLoading, setVideoLoading] = useState(false);
  const [storyState, setStoryState] = useState<Story | null>(selectedStory);
  const [isChanged, setIsChanged] = useState(false);
  const [isSelecting, setIsSelecting] = useState(false);

  const scale = useCardScale();

  const targets = useSetState([]);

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

  const selectedWidgets = storyState?.widgets.filter((widget) =>
    Array.from(targets.values())
      .map((item: any) => item.id)
      .includes(widget.id)
  );

  const selectedWidget = selectedWidgets?.length === 1 ? selectedWidgets[0] : undefined;

  const [showLine, setShowLine] = useState({
    horizontal: false,
    vertical: false
  });

  const [isWidgetMoving, setIsWidgetMoving] = useState(false);

  const handleWidgetMove = (isMoving: boolean) => {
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
      const isNotInput = checkIsNotInput(event);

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

        setIsWidgetMoving(true);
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

  const addSelectedWidgetsId = (id: string) => {
    const ids = Array.from(targets.values()).map((target: any) => target.id);

    if (!ids.includes(id)) {
      dispatch(storiesSlice.actions.setSelectedStoryWidgetIds([...ids, id]));
    } else {
      dispatch(storiesSlice.actions.setSelectedStoryWidgetIds(ids));
    }
  };

  const removeSelectedWidgetsId = (id: string) => {
    const ids = Array.from(targets.values()).map((target: any) => target.id);

    if (ids.includes(id)) {
      dispatch(storiesSlice.actions.setSelectedStoryWidgetIds(ids.filter((item) => item !== id)));
    } else {
      dispatch(storiesSlice.actions.setSelectedStoryWidgetIds(ids));
    }
  };

  const handleMouseDown = (e: any) => {
    if (e.target.offsetParent.className.includes('storyObjectComponent')) {
      const element = e.target.offsetParent;

      if (element) {
        targets.clear();
        targets.add(element);
      }
    }
  };

  const handleMouseUp = (e: any) => {
    if (!e.target.offsetParent.className.includes('storyObjectComponent')) {
      targets.clear();
    }
  };

  const targetWidgets = useMemo(() => Array.from(targets.values()) as any, [targets]);
  const targetWidgetIds = useMemo(() => targetWidgets.map((item: any) => item.id), [targetWidgets]);

  useEffect(() => {
    dispatch(storiesSlice.actions.setSelectedStoryWidgetIds(targetWidgetIds));
  }, [targetWidgetIds]);

  const handleAdd = (item: any) => {
    targets.add(item);

    // addSelectedWidgetsId(item.id);
  };

  const handleDelete = (item: any) => {
    targets.delete(item);

    // removeSelectedWidgetsId(item.id);
  };

  const storyEditorRef = useRef<HTMLDivElement>(null);

  const handleSelectMode = (isOnSelecting: boolean) => {
    setIsSelecting(isOnSelecting);
  };

  // console.log(targets.values());
  // console.log(targetWidgetIds);

  return (
    <>
      <div
        className={b()}
        ref={storyEditorRef}
        style={{
          background: renderBackgroundStyles(storyState?.background),
          transform: `scale(${scale})`
        }}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
      >
        <div className={b('selectionContainer')}>
          {storyState?.widgets.map((widget, index) => {
            const hasSelected = !!targetWidgetIds.length;
            const isSelected = targetWidgetIds.includes(widget.id);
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
                onHover={setHoveredWidgetId}
                onSelect={handleAdd}
              />
            );
          })}

          {!!selectedWidgets?.length && (
            <StoryEditorMoveable
              targetRef={targetWidgets}
              widgets={selectedWidgets}
              onChange={handleWidgetChange}
              onMove={handleWidgetMove}
            />
          )}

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
            <StoryEditorLines
              showHorizontal={showLine.horizontal}
              showVertical={showLine.vertical}
            />
          )}
        </div>
      </div>

      {!isAltPressed && !isWidgetMoving && (
        <StoryEditorSelect
          container={storyEditorRef.current}
          selectale=".storyObjectComponent"
          onAdd={handleAdd}
          onDelete={handleDelete}
        />
      )}
    </>
  );
});

export default StoryEditor;
