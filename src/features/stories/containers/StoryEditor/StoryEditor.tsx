import React, { useEffect, useMemo, useRef, useState } from 'react';
import block from 'bem-cn';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import { renderBackgroundStyles } from '@modules/EditorModule/utils';
import { StoryVideoBackground } from '@features/stories/components';
import { getStoryObject, GroupPositionType, sortByString, Story, Widget } from '@features';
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
  isShiftPressed?: boolean;
}
const StoryEditor: React.FC<StoryEditorProps> = ({ isAltPressed, isShiftPressed }) => {
  const dispatch = useAppDispatch();
  const selectedStoryId =
    useSelector(({ stories }: RootState) => stories.editor.selectedStoryId) ?? '';
  const selectedWidgetIds = useSelector(
    ({ stories }: RootState) => stories.editor.selectedWidgetIds
  );
  const keepRatio = useSelector(({ stories }: RootState) => stories.editor.keepRatio);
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

  const handleWidgetChange = (payload: Widget, isFirst?: boolean) => {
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

  const storyChanged = useDebounce(storyState, 100);
  const groupChanged = useDebounce(groupState, 100);

  useEffect(() => {
    setStoryState(selectedStory);
  }, [selectedStory]);

  useEffect(() => {
    if (storyChanged && isChanged && JSON.stringify(storyState) !== JSON.stringify(selectedStory)) {
      dispatch(storiesSlice.actions.updateStory(storyChanged));
    }
  }, [storyChanged, isChanged]);

  useEffect(() => {
    dispatch(storiesSlice.actions.setSelectedGroup(groupChanged));
  }, [groupChanged]);

  useEffect(() => {
    if (isShiftPressed !== undefined) {
      dispatch(storiesSlice.actions.setKeepRatio(isShiftPressed));
    }
  }, [isShiftPressed]);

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
      const groupPositionWidth = groupPosition.x1 + (groupPosition.x2 - groupPosition.x1);
      const groupPositionHeight = groupPosition.y1 + (groupPosition.y2 - groupPosition.y1);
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

    setGroupState({
      x: groupPosition.x1,
      y: groupPosition.y1,
      width: groupPosition.width,
      height: groupPosition.height,
      rotate: groupPosition.rotate,
      lastAlign: widgetsGroupPosition?.lastAlign
    });
  }, [selectedWidgetIds, storyState?.widgets]);
  // END SET GROUP POSITION

  const handleMouseDown = (e: any) => {
    const storyObject = getStoryObject(e.target);

    if (storyObject) {
      setIsLayerMoving(true);
      if (isShiftPressed) {
        dispatch(storiesSlice.actions.addSelectedStoryWidgetId(storyObject.id));
      } else {
        dispatch(storiesSlice.actions.setSelectedStoryWidgetIds([storyObject.id]));
      }
    } else if (e.target?.className.includes('moveable-area')) {
      setIsLayerMoving(true);
    } else {
      dispatch(storiesSlice.actions.setSelectedStoryWidgetIds([]));
    }

    if (e.target !== contextMenuRef.current) {
      setContextWidgetIds([]);
    }
  };

  const handleOpenContextMenu = (e: any) => {
    e.preventDefault();
    const storyObject = getStoryObject(e.target);

    if (storyObject) {
      setContextWidgetIds([storyObject.id]);
    } else if (e.target?.className.includes('moveable-area')) {
      setContextWidgetIds(selectedWidgetIds);
    }
  };

  const handleMouseUp = (e: any) => {
    setIsLayerMoving(false);
  };

  const handleSelectChange = (ids: string[]) => {
    dispatch(storiesSlice.actions.setSelectedStoryWidgetIds(ids));
  };

  const handleContextMenuRender = (menuElement: HTMLDivElement) => {
    contextMenuRef.current = menuElement;
  };

  const handleLayerDown = (widgetIds: string[]) => {
    const newWidgets = [...storyState!.widgets];

    storyState!.widgets.forEach((widget, index) => {
      if (widgetIds.includes(widget.id)) {
        const prevWidget = newWidgets[index - 1];
        const currentWidget = newWidgets[index];

        if (prevWidget && !widgetIds.includes(prevWidget.id)) {
          newWidgets.splice(index, 1);
          newWidgets.splice(index - 1, 0, currentWidget);
        }
      }
    });

    setStoryState((prevState) => {
      if (prevState) {
        return {
          ...prevState,
          widgets: newWidgets
        };
      }
      return null;
    });
  };

  const handleLayerUp = (widgetIds: string[]) => {
    const newWidgets = [...storyState!.widgets];

    storyState!.widgets.forEach((widget, index) => {
      if (widgetIds.includes(widget.id)) {
        const nextWidget = newWidgets[index + 1];
        const currentWidget = newWidgets[index];

        if (nextWidget && !widgetIds.includes(nextWidget.id)) {
          newWidgets.splice(index, 1);
          newWidgets.splice(index + 1, 0, currentWidget);
        }
      }
    });

    setStoryState((prevState) => {
      if (prevState) {
        return {
          ...prevState,
          widgets: newWidgets
        };
      }
      return null;
    });
  };

  const contextWidgetsIdsSorted = useMemo(() => sortByString([...contexWidgetIds]).join(','), [
    contexWidgetIds
  ]);
  const firstWidgetsIds = useMemo(
    () =>
      sortByString(
        storyState!.widgets.map((widget) => widget.id).slice(0, contexWidgetIds.length)
      ).join(','),
    [contexWidgetIds, storyState]
  );
  const lastWidgetsIds = useMemo(
    () =>
      sortByString(
        storyState!.widgets.map((widget) => widget.id).slice(-contexWidgetIds.length)
      ).join(','),
    [contexWidgetIds, storyState]
  );

  return (
    <>
      <div
        className={b()}
        ref={storyEditorRef}
        style={{
          background: renderBackgroundStyles(storyState?.background),
          transform: `scale(${scale})`
        }}
        onContextMenu={handleOpenContextMenu}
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
              groupPosition={widgetsGroupPosition}
              isAltPressed={isAltPressed}
              isShiftPressed={isShiftPressed}
              keepRatio={keepRatio}
              scaleIndex={scale}
              widgetIds={selectedWidgetIds}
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
          onChange={handleSelectChange}
        />
      )}

      {contextWidgets?.length && (
        <WidgetContextMenu
          isFirstLayer={contextWidgetsIdsSorted === firstWidgetsIds}
          isLastLayer={contextWidgetsIdsSorted === lastWidgetsIds}
          scaleIndex={scale}
          selectedWidgets={contextWidgets}
          widgetGroupPosition={widgetsGroupPosition ?? undefined}
          onClose={() => setContextWidgetIds([])}
          onLayerDown={handleLayerDown}
          onLayerUp={handleLayerUp}
          onRender={handleContextMenuRender}
        />
      )}
    </>
  );
};

export default StoryEditor;
