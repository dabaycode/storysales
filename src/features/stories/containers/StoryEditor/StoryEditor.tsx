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
  GroupPositionType,
  Story,
  WidgetType
} from '@features';
import _ from 'lodash';
import { useCardScale, useDebounce } from '@hooks';
import StoryObjectComponent from '../WidgetFactory/WidgetFactory';
import { storiesSlice } from '../../storiesSlice';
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
  const [groupState, setGroupState] = useState<GroupPositionType | null>(null);
  const [isChanged, setIsChanged] = useState(false);
  const [isLayerMoving, setIsLayerMoving] = useState(false);
  const [contexWidgetIds, setContextWidgetIds] = useState<string[]>([]);

  const storyEditorRef = useRef<HTMLDivElement>(null);
  const contextMenuRef = useRef<any>(null);

  const handleLayerMove = (isMoving: boolean) => {
    setIsLayerMoving(isMoving);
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

  const handleGroupChange = (payload: GroupPositionType) => {
    setGroupState(payload);
  };

  const hoveredWidgets = storyState?.widgets.filter((widget) => widget.id === hoveredWidgetId);
  const hoveredWidget = hoveredWidgets?.length ? hoveredWidgets[0] : undefined;

  const contextWidgets = storyState?.widgets.filter((widget) =>
    contexWidgetIds.includes(widget.id)
  );

  const selectedWidgets = storyState?.widgets.filter((widget) =>
    selectedWidgetIds.includes(widget.id)
  );

  const selectedWidget = selectedWidgets?.length === 1 ? selectedWidgets[0] : undefined;
  const storyChanged = useDebounce(storyState, 100);

  useEffect(() => {
    setStoryState(selectedStory);
  }, [selectedStory]);

  useEffect(() => {
    if (storyChanged && isChanged && JSON.stringify(storyState) !== JSON.stringify(selectedStory)) {
      dispatch(storiesSlice.actions.updateStory(storyChanged));
    }
  }, [storyChanged, isChanged]);

  useEffect(() => {
    dispatch(storiesSlice.actions.setSelectedGroup(groupState));
  }, [groupState]);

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

        setIsLayerMoving(true);
        dispatch(storiesSlice.actions.updateStory(newStory));
      }
    },
    [selectedWidget]
  );

  const handleKeyUp = useCallback((event: KeyboardEvent) => {
    if (ARROW_BUTTONS.includes(event.key)) {
      setIsLayerMoving(false);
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
  };

  const handleMouseUp = (e: any) => {
    if (
      e.button !== RIGHT_MOUSE_BUTTON_CODE &&
      !chekIsStoryObject(e.target) &&
      !e.target.className.includes('moveable-area') &&
      e.target !== contextMenuRef.current
    ) {
      // dispatch(storiesSlice.actions.setSelectedStoryWidgetIds([]));
      setIsLayerMoving(false);
    }
  };

  const handleAdd = (item: any) => {
    addSelectedWidgetsId(item.id);
  };

  const handleDelete = (item: any) => {
    removeSelectedWidgetsId(item.id);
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
          {storyState?.widgets.map((widget) => {
            const hasSelected = !!selectedWidgetIds.length;
            const isSelected = selectedWidgetIds.length === 1 && selectedWidgetIds[0] === widget.id;
            const isHovered = widget.id === hoveredWidgetId;
            const isGroupMode = selectedWidgetIds.length > 1;

            return (
              <StoryObjectComponent
                hasSelected={hasSelected}
                hoveredWidget={hoveredWidget}
                isAltPressed={isAltPressed && !isLayerMoving}
                isGroupMode={isGroupMode}
                isHovered={isHovered}
                isSelected={isSelected}
                key={widget.id}
                widget={widget}
                onHover={setHoveredWidgetId}
              />
            );
          })}

          {!!selectedWidgets?.length && (
            <StoryEditorMoveable
              container={storyEditorRef.current}
              groupPosition={groupState}
              isAltPressed={isAltPressed}
              scaleIndex={scale}
              widgets={selectedWidgets}
              onChangeGroup={handleGroupChange}
              onChangeWidget={handleWidgetChange}
              onMove={handleLayerMove}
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
        </div>
      </div>

      {!isAltPressed && !isLayerMoving && (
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
