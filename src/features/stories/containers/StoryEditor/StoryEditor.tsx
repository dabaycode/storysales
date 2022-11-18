import React, { useCallback, useEffect, useRef, useState } from 'react';
import block from 'bem-cn';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import { renderBackgroundStyles } from '@modules/EditorModule/utils';
import { StoryVideoBackground } from '@features/stories/components';
import {
  checkIsNotInput,
  chekIsStoryObject,
  getStoryObject,
  Story,
  STORY_CENTER,
  WidgetType
} from '@features';
import _ from 'lodash';
import { useCardScale, useDebounce } from '@hooks';
import StoryObjectComponent from '../WidgetFactory/WidgetFactory';
import { storiesSlice } from '../../storiesSlice';
import { StoryEditorLines } from './components/StoryEditorLines';
import { StoryEditorMoveable } from './components/StoryEditorMoveable';
import './StoryEditor.scss';
import { StoryEditorSelect } from './components/StoryEditorSelect';
import { WidgetContextMenu } from './components/WidgetContextMenu';

const b = block('StoryEditor');
interface StoryEditorProps {
  isAltPressed?: boolean;
}

const RIGHT_MOUSE_BUTTON_CODE = 2;
const ARROW_BUTTONS = ['ArrowUp', 'ArrowDown', 'ArrowRight', 'ArrowLeft'];

const StoryEditor: React.FC<StoryEditorProps> = ({ isAltPressed }) => {
  const dispatch = useAppDispatch();
  const selectedStoryId =
    useSelector(({ stories }: RootState) => stories.editor.selectedStoryId) ?? '';
  const selectedWidgetIds = useSelector(
    ({ stories }: RootState) => stories.editor.selectedWidgetIds
  );
  const widgetsGroupPosition = useSelector(({ stories }: RootState) => stories.editor.group);
  const selectedStory = useSelector(({ stories }: RootState) => stories.stories[selectedStoryId]);
  const [hoveredWidgetId, setHoveredWidgetId] = useState<string | null>(null);
  const [isVideoLoading, setVideoLoading] = useState(false);
  const [storyState, setStoryState] = useState<Story | null>(selectedStory);
  const [isChanged, setIsChanged] = useState(false);
  const [isWidgetMoving, setIsWidgetMoving] = useState(false);
<<<<<<< HEAD
  const [contexWidgetIds, setContextWidgetIds] = useState<string[]>([]);
=======
  const [contexWidgetId, setContextWidgetId] = useState<string | null>(null);
>>>>>>> a040e5417ff7b0498ce678df3299cb8774d53e72

  const storyEditorRef = useRef<HTMLDivElement>(null);
  const contextMenuRef = useRef<any>(null);

  const handleWidgetMove = (isMoving: boolean) => {
    setIsWidgetMoving(isMoving);
  };

  const scale = useCardScale();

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

<<<<<<< HEAD
  const contextWidgets = storyState?.widgets.filter((widget) =>
    contexWidgetIds.includes(widget.id)
  );
=======
  const contextWidgets = storyState?.widgets.filter((widget) => widget.id === contexWidgetId);
  const contextWidget = contextWidgets?.length ? contextWidgets[0] : undefined;
>>>>>>> a040e5417ff7b0498ce678df3299cb8774d53e72

  const selectedWidgets = storyState?.widgets.filter((widget) =>
    selectedWidgetIds.includes(widget.id)
  );

  const selectedWidget = selectedWidgets?.length === 1 ? selectedWidgets[0] : undefined;

  const [showLine, setShowLine] = useState({
    horizontal: false,
    vertical: false
  });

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

  // START SET GROUP POSITION
  useEffect(() => {
    const widgetsInGroup = storyState?.widgets.filter((widget) =>
      selectedWidgetIds.includes(widget.id)
    );

    if (!widgetsInGroup || widgetsInGroup.length < 2) {
      dispatch(storiesSlice.actions.setSelectedGroup(null));
      return;
    }

    const groupPosition = {
      x1: widgetsInGroup[0].position.x,
      y1: widgetsInGroup[0].position.y,
      x2: widgetsInGroup[0].position.x + widgetsInGroup[0].position.realWidth,
      y2: widgetsInGroup[0].position.y + widgetsInGroup[0].position.realHeight,
      width: 0,
      height: 0,
      rotate: 0,
      center: {
        x: 0,
        y: 0
      }
    };

    widgetsInGroup.forEach((widget) => {
      const widgetPosition = widget.position;
      const widgetPositionWidth = widgetPosition.x + widgetPosition.realWidth;
      const widgetPositionHeight = widgetPosition.y + widgetPosition.realHeight;
      const groupPositionWidth = groupPosition.x1 + groupPosition.x2;
      const groupPositionHeight = groupPosition.y1 + groupPosition.y2;

      if (widgetPosition.x < groupPosition.x1) {
        groupPosition.x1 = widgetPosition.x;
      }

      if (widgetPosition.y < groupPosition.y1) {
        groupPosition.y1 = widgetPosition.y;
      }

      if (groupPositionWidth < widgetPositionWidth) {
        groupPosition.x2 = widgetPositionWidth;
      }

      if (groupPositionHeight < widgetPositionHeight) {
        groupPosition.y2 = widgetPositionHeight;
      }
    });

    groupPosition.width = groupPosition.x2 - groupPosition.x1;
    groupPosition.height = groupPosition.y2 - groupPosition.y1;

    groupPosition.center = {
      x: Math.ceil(groupPosition.x2 - groupPosition.width / 2),
      y: Math.ceil(groupPosition.y2 - groupPosition.height / 2)
    };

    dispatch(
      storiesSlice.actions.setSelectedGroup({
        x: groupPosition.x1,
        y: groupPosition.y1,
        width: groupPosition.width,
        height: groupPosition.height,
        rotate: groupPosition.rotate,
        center: groupPosition.center
      })
    );
  }, [selectedWidgetIds, storyState]);
  // END SET GROUP POSITION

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
    dispatch(storiesSlice.actions.addSelectedStoryWidgetId(id));
  };

  const removeSelectedWidgetsId = (id: string) => {
    dispatch(storiesSlice.actions.deleteSelectedStoryWidgetId(id));
  };

  const handleMouseDown = (e: any) => {
    const storyObject = getStoryObject(e.target);

    if (e.button === RIGHT_MOUSE_BUTTON_CODE) {
      if (storyObject) {
        dispatch(storiesSlice.actions.setSelectedStoryWidgetIds([storyObject.id]));
        setContextWidgetIds([storyObject.id]);
      } else if (e.target?.className.includes('moveable-area')) {
        setContextWidgetIds(selectedWidgetIds);
      }
    } else if (e.target !== contextMenuRef.current) {
      if (storyObject) {
        dispatch(storiesSlice.actions.setSelectedStoryWidgetIds([storyObject.id]));
      }

      setContextWidgetIds([]);
    }

    if (e.target !== contextMenuRef.current) {
      setContextWidgetId(null);
    }
  };

  const handleMouseUp = (e: any) => {
    if (
<<<<<<< HEAD
      e.button !== RIGHT_MOUSE_BUTTON_CODE &&
=======
>>>>>>> a040e5417ff7b0498ce678df3299cb8774d53e72
      !chekIsStoryObject(e.target) &&
      !e.target.className.includes('moveable-area') &&
      e.target !== contextMenuRef.current
    ) {
      dispatch(storiesSlice.actions.setSelectedStoryWidgetIds([]));
      setIsWidgetMoving(false);
    }
  };

  const handleAdd = (item: any) => {
    addSelectedWidgetsId(item.id);
  };

  const handleDelete = (item: any) => {
    removeSelectedWidgetsId(item.id);
  };

  const toggleContextMenu = (widgetId: string | null) => {
    setContextWidgetIds(widgetId ? [widgetId] : []);
  };

  const handleContextMenuRender = (menuElement: HTMLDivElement) => {
    contextMenuRef.current = menuElement;
  };

  return (
    <>
      <div
        className={b()}
        ref={storyEditorRef}
        style={{
          background: renderBackgroundStyles(storyState?.background),
          transform: `scale(${scale})`
        }}
        onContextMenu={(e: React.MouseEvent) => {
          e.preventDefault();
        }}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
      >
        <div className={b('selectionContainer')}>
          {storyState?.widgets.map((widget, index) => {
            const hasSelected = !!selectedWidgetIds.length;
            const isSelected = selectedWidgetIds.length === 1 && selectedWidgetIds[0] === widget.id;
            const isHovered = widget.id === hoveredWidgetId;
            const isGroupMode = selectedWidgetIds.length > 1;

            return (
              <StoryObjectComponent
                hasSelected={hasSelected}
                hoveredWidget={hoveredWidget}
                isAltPressed={isAltPressed}
                isGroupMode={isGroupMode}
                isHovered={isHovered}
                isSelected={isSelected}
                key={widget.id}
                widget={widget}
                onHover={setHoveredWidgetId}
                onRightClick={toggleContextMenu}
              />
            );
          })}

          {!!selectedWidgets?.length && (
            <StoryEditorMoveable
              isAltPressed={isAltPressed}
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
          selectable=".storyObjectComponent"
          selectedStory={selectedStory}
          onAdd={handleAdd}
          onDelete={handleDelete}
        />
      )}

      {contextWidgets?.length && selectedWidgetIds.length > 0 && (
        <WidgetContextMenu
          allWidgets={selectedStory?.widgets}
          scaleIndex={scale}
          selectedWidgets={contextWidgets}
          widgetGroupPosition={widgetsGroupPosition ?? undefined}
          onClose={() => setContextWidgetIds([])}
          onRender={handleContextMenuRender}
        />
      )}
    </>
  );
};

export default StoryEditor;
