import React, { useCallback, useEffect, useState } from 'react';
import block from 'bem-cn';
import { SCALE_INDEX, STORY_CENTER, STORY_HEIGHT, STORY_WIDTH } from '@features/consts';
import { GroupPositionType, storiesSlice, WidgetType } from '@features';
import { getWidgetPositionLimits } from '@features/stories/consts';
import Moveable, {
  OnClickGroup,
  OnDrag,
  OnDragEnd,
  OnDragGroup,
  OnDragGroupEnd,
  OnDragGroupStart,
  OnDragStart,
  OnResize,
  OnResizeEnd,
  OnResizeStart,
  OnRotate,
  OnRotateEnd
} from 'react-moveable';
import './StoryEditorMoveable.scss';
import { useAppDispatch } from '@store';

const b = block('StoryEditorMoveable');

interface StoryEditorMoveableProps {
  widgets: WidgetType[];
  groupPosition: GroupPositionType | null;
  isAltPressed?: boolean;
  scaleIndex?: number;
  container: HTMLDivElement | null;
  onChangeGroup(payload: GroupPositionType): void;
  onChangeWidget(payload: WidgetType, isFirst?: boolean): void;
  onMove(isMoving: boolean): void;
}

const RENDER_DIRECTIONS = ['nw', 'n', 'ne', 'w', 'e', 'sw', 's', 'se'];
const CENTER_AREA_GAP = 50;

export const StoryEditorMoveable: React.FC<StoryEditorMoveableProps> = (props) => {
  const { widgets, isAltPressed, container, onChangeWidget, onChangeGroup, onMove } = props;

  const { position, content } = widgets[0];

  const positionLimits = getWidgetPositionLimits(content.type);
  const moveableRef = React.useRef<Moveable>(null);

  const [isResizing, setIsResizing] = useState(false);
  const dispatch = useAppDispatch();

  const updateState = (widgetId: string, newPosition: WidgetType['position']) => {
    const changedWidgets = widgets.filter((item) => item.id === widgetId);

    if (changedWidgets.length) {
      onChangeWidget({ ...changedWidgets[0], position: newPosition }, false);
    }
  };

  const getWidgetWidth = useCallback(
    (width?: number): any => {
      if (width && positionLimits.isResizableX) {
        return width;
      }

      return position.width;
    },
    [position.width, positionLimits.isResizableX]
  );

  const getWidgetHeight = useCallback(
    (height?: number): any => {
      if (height && positionLimits.isResizableY) {
        return height;
      }

      return position.height;
    },
    [position.height, positionLimits.isResizableY]
  );

  const handleDrag = (e: OnDrag) => {
    e.target.style.left = `${e.left}px`;
    e.target.style.top = `${e.top}px`;
  };

  const handleDragGroup = (e: OnDragGroup) => {
    const events = e.events;

    events.forEach((event) => {
      handleDrag(event);
    });
  };

  const handleDragStart = () => {
    onMove(true);
  };

  const handleDragGroupStart = () => {
    onMove(true);
  };

  const handleDragEnd = (e: OnDragEnd) => {
    const currentWidget = widgets.find((item) => item.id === e.target.id);

    if (!currentWidget) {
      return;
    }

    if (e.lastEvent) {
      const rect = e.moveable.getRect();

      updateState(e.target.id, {
        ...currentWidget.position,
        x: Math.ceil(e.lastEvent.left),
        y: Math.ceil(e.lastEvent.top),
        origin: {
          width: Math.floor(rect.width),
          height: Math.floor(rect.height),
          x: Math.floor(rect.left),
          y: Math.floor(rect.top)
        }
      });
    }

    onMove(false);
  };

  const handleDragGroupEnd = (e: OnDragGroupEnd) => {
    onChangeGroup({
      x: Math.ceil(e.moveable.state.left),
      y: Math.ceil(e.moveable.state.top),
      width: Math.ceil(e.moveable.state.width),
      height: Math.ceil(e.moveable.state.height),
      rotate: 0,
      center: {
        x: 0,
        y: 0
      }
    });

    e.events.forEach((widgetEvent: OnDragEnd) => {
      handleDragEnd(widgetEvent);
    });

    onMove(false);
  };

  const handleResize = (e: OnResize) => {
    const currentWidget = widgets.find((item) => item.id === e.target.id);

    if (!currentWidget) {
      return;
    }

    let width = e.width;
    let height = e.height;

    if (positionLimits.isResizableX && positionLimits.minWidth && width < positionLimits.minWidth) {
      width = positionLimits.minWidth;
    }

    if (
      positionLimits.isResizableY &&
      positionLimits.minHeight &&
      height < positionLimits.minHeight
    ) {
      height = positionLimits.minHeight;
    }

    if (positionLimits.isResizableX && positionLimits.maxWidth && width > positionLimits.maxWidth) {
      width = positionLimits.maxWidth;
    }

    if (
      positionLimits.isResizableY &&
      positionLimits.maxHeight &&
      height > positionLimits.maxHeight
    ) {
      height = positionLimits.maxHeight;
    }

    if (positionLimits.keepRatio && positionLimits.ratioIndex) {
      height = Math.round(width / positionLimits.ratioIndex);
    }

    updateState(e.target.id, {
      ...currentWidget.position,
      x: Math.ceil(e.drag.left),
      y: Math.ceil(e.drag.top),
      width: getWidgetWidth(width),
      height: getWidgetHeight(height)
    });
  };

  const handleResizeStart = (e: OnResizeStart) => {
    setIsResizing(true);
    onMove(true);
  };

  const handleResizeEnd = (e: OnResizeEnd) => {
    setIsResizing(false);
    onMove(false);

    const currentWidget = widgets.find((item) => item.id === e.target.id);

    if (!currentWidget) {
      return;
    }

    const rect = e.moveable.getRect();

    updateState(e.target.id, {
      ...currentWidget.position,
      origin: {
        width: Math.floor(rect.width),
        height: Math.floor(rect.height),
        x: Math.floor(rect.left),
        y: Math.floor(rect.top)
      }
    });
  };

  const handleRotateStart = () => {
    onMove(true);
  };

  const handleRotateEnd = (e: OnRotateEnd) => {
    const currentWidget = widgets.find((item) => item.id === e.target.id);

    if (!currentWidget) {
      return;
    }

    if (e.lastEvent) {
      const rect = e.moveable.getRect();

      updateState(e.target.id, {
        ...currentWidget.position,
        rotate: e.lastEvent.rotate,
        origin: {
          width: Math.floor(rect.width),
          height: Math.floor(rect.height),
          x: Math.floor(rect.left),
          y: Math.floor(rect.top)
        }
      });
    }

    onMove(false);
  };

  const handleClickGroup = (e: OnClickGroup) => {
    if (e.moveableTarget) {
      dispatch(storiesSlice.actions.setSelectedStoryWidgetIds([e.moveableTarget.id]));
    } else {
      dispatch(storiesSlice.actions.setSelectedStoryWidgetIds([]));
    }
  };

  const handleRotate = (e: OnRotate) => {
    e.target.style.transform = e.transform;
  };

  useEffect(() => {
    if (moveableRef.current) {
      moveableRef.current.moveable.updateTarget();
    }
  }, [position, content.params]);

  const [targets, setTargets] = useState<any>([]);

  const isGroupMode = targets.length > 1;

  useEffect(() => {
    if (moveableRef.current && isGroupMode) {
      const rect = moveableRef.current.moveable.getRect();

      onChangeGroup({
        x: Math.ceil(rect.left),
        y: Math.ceil(rect.top),
        width: Math.ceil(rect.width),
        height: Math.ceil(rect.height),
        rotate: 0,
        center: {
          x: 0,
          y: 0
        }
      });
    }
  }, [isGroupMode]);

  useEffect(() => {
    setTargets(document.querySelectorAll(widgets.map((item) => `#${item.id}`).join(', ')));
  }, [widgets]);

  return (
    <Moveable
      className={b()}
      draggable
      horizontalGuidelines={[STORY_HEIGHT / 2]}
      isDisplaySnapDigit
      keepRatio={positionLimits.keepRatio}
      origin={false}
      padding={undefined}
      ref={moveableRef}
      renderDirections={!isGroupMode ? RENDER_DIRECTIONS : false}
      resizable={!isGroupMode}
      rotatable={!isGroupMode && positionLimits.isRotatable}
      rotationPosition="top"
      snapContainer={container}
      snapDigit={0}
      snapDirections={{
        middle: true,
        center: true
      }}
      snapGap
      snapThreshold={CENTER_AREA_GAP}
      snappable={!isResizing}
      target={targets}
      verticalGuidelines={[STORY_WIDTH / 2]}
      zoom={SCALE_INDEX}
      onClickGroup={handleClickGroup}
      onDrag={handleDrag}
      onDragEnd={handleDragEnd}
      onDragGroup={handleDragGroup}
      onDragGroupEnd={handleDragGroupEnd}
      onDragGroupStart={handleDragGroupStart}
      onDragStart={handleDragStart}
      onResize={handleResize}
      onResizeEnd={handleResizeEnd}
      onResizeStart={handleResizeStart}
      onRotate={handleRotate}
      onRotateEnd={handleRotateEnd}
      onRotateStart={handleRotateStart}
    />
  );
};
