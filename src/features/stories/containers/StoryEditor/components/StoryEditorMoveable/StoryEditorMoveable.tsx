import React, { useCallback, useEffect, useState } from 'react';
import block from 'bem-cn';
import { SCALE_INDEX, STORY_CENTER } from '@features/consts';
import { GroupPositionType, WidgetType } from '@features';
import { getWidgetPositionLimits } from '@features/stories/consts';
import Moveable, {
  OnDrag,
  OnDragGroup,
  OnDragGroupEnd,
  OnDragGroupStart,
  OnDragStart,
  OnResize,
  OnResizeStart,
  OnRotate
} from 'react-moveable';
import './StoryEditorMoveable.scss';

const b = block('StoryEditorMoveable');

interface StoryEditorMoveableProps {
  widgets: WidgetType[];
  groupPosition: GroupPositionType | null;
  isAltPressed?: boolean;
  scaleIndex?: number;
  onChange(payload: WidgetType, isFirst?: boolean): void;
  onMove(isMoving: boolean): void;
}

// eslint-disable-next-line no-shadow
enum CenterInside {
  HORIZONTAL = 'horizontal',
  VERTICAL = 'vertical'
}

const RENDER_DIRECTIONS = ['nw', 'n', 'ne', 'w', 'e', 'sw', 's', 'se'];
const CENTER_AREA_GAP = 50;

const horizontalCenterArea = [STORY_CENTER.y - CENTER_AREA_GAP, STORY_CENTER.y + CENTER_AREA_GAP];
const verticalCenterArea = [STORY_CENTER.x - CENTER_AREA_GAP, STORY_CENTER.x + CENTER_AREA_GAP];

const getInCenterArea = (position: WidgetType['position']) => {
  const result = [];

  if (position.center.x > verticalCenterArea[0] && position.center.x < verticalCenterArea[1]) {
    result.push(CenterInside.VERTICAL);
  }

  if (position.center.y > horizontalCenterArea[0] && position.center.y < horizontalCenterArea[1]) {
    result.push(CenterInside.HORIZONTAL);
  }

  return result;
};

export const StoryEditorMoveable: React.FC<StoryEditorMoveableProps> = (props) => {
  const { widgets, isAltPressed, groupPosition, onChange, onMove } = props;

  const { position, content } = widgets[0];

  const positionLimits = getWidgetPositionLimits(content.type);

  const moveableRef = React.useRef<Moveable>(null);

  const updateState = (
    widgetId: string,
    newPosition: WidgetType['position'],
    setCenter?: boolean
  ) => {
    const centerPositions = getInCenterArea(newPosition);

    let changedPosition = newPosition;

    const isInsideVerticalCenterArea = centerPositions.includes(CenterInside.VERTICAL);
    const isInsideHorizontalCenterArea = centerPositions.includes(CenterInside.HORIZONTAL);

    if (
      setCenter &&
      isInsideVerticalCenterArea &&
      changedPosition.origin &&
      changedPosition.realWidth
    ) {
      changedPosition = {
        ...changedPosition,
        x: Math.ceil(
          changedPosition.x +
          (STORY_CENTER.x - (changedPosition.x + changedPosition.realWidth)) +
          changedPosition.realWidth / 2
        ),
        center: {
          ...changedPosition.center,
          x: STORY_CENTER.x
        },
        origin: {
          ...changedPosition.origin,
          x: Math.ceil(
            changedPosition.origin.x +
            (STORY_CENTER.x - (changedPosition.origin.x + changedPosition.origin.width)) +
            changedPosition.origin.width / 2
          )
        }
      };
    }

    if (
      setCenter &&
      isInsideHorizontalCenterArea &&
      changedPosition.origin &&
      changedPosition.realHeight
    ) {
      changedPosition = {
        ...changedPosition,
        y: Math.ceil(
          changedPosition.y +
          (STORY_CENTER.y - (changedPosition.y + changedPosition.realHeight)) +
          changedPosition.realHeight / 2
        ),
        center: {
          ...changedPosition.center,
          y: STORY_CENTER.y
        },
        origin: {
          ...changedPosition.origin,
          y: Math.ceil(
            changedPosition.origin.y +
            (STORY_CENTER.y - (changedPosition.origin.y + changedPosition.origin.height)) +
            changedPosition.origin.height / 2
          )
        }
      };
    }

    const changedWidgets = widgets.filter((item) => item.id === widgetId);

    if (changedWidgets.length) {
      onChange({ ...changedWidgets[0], position: changedPosition });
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
    updateState(
      e.target.id,
      {
        ...position,
        x: Math.ceil(e.left),
        y: Math.ceil(e.top),
        center: {
          x: Math.ceil(e.left + (position.realWidth as number) / 2),
          y: Math.ceil(e.top + (position.realHeight as number) / 2)
        }
      },
      true
    );
  };

  const handleDragGroupItem = (e: OnDrag) => {
    const changedWidgets = widgets.filter((item) => item.id === e.target.id);

    if (changedWidgets.length) {
      updateState(e.target.id, {
        ...changedWidgets[0].position,
        x: Math.ceil(e.left),
        y: Math.ceil(e.top),
        center: {
          x: Math.ceil(e.left + (position.realWidth as number) / 2),
          y: Math.ceil(e.top + (position.realHeight as number) / 2)
        }
      });
    }
  };

  const handleDragGroup = (e: OnDragGroup) => {
    const events = e.events;

    events.forEach((event) => {
      handleDragGroupItem(event);
    });
  };

  const handleDragStart = (e: OnDragStart) => {
    e.set([position.x, position.y]);
    onMove(true);
  };

  const handleDragGroupStart = (e: OnDragGroupStart) => {
    if (groupPosition) {
      e.set([groupPosition.x, groupPosition.y]);
    }

    const events = e.events;

    events.forEach((event) => {
      const changedWidgets = widgets.filter((item) => item.id === event.target.id);

      if (changedWidgets.length) {
        const widgetPosition = changedWidgets[0].position;
        event.set([widgetPosition.x, widgetPosition.y]);
      }
    });

    onMove(true);
  };

  const handleDragGroupEnd = (e: OnDragGroupEnd) => {
    onMove(false);
  };

  const handleDragEnd = () => {
    onMove(false);
  };

  const handleResize = (e: OnResize) => {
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
      ...position,
      x: Math.ceil(e.drag.left),
      y: Math.ceil(e.drag.top),
      center: {
        x: Math.ceil(e.drag.left) + (position.realWidth as number) / 2,
        y: Math.ceil(e.drag.top) + (position.realHeight as number) / 2
      },
      width: getWidgetWidth(width),
      height: getWidgetHeight(height)
    });
  };

  const handleResizeStart = (e: OnResizeStart) => {
    onMove(true);
    e.setOrigin(['%', '%']);
    e.dragStart && e.dragStart.set([position.x, position.y]);
  };

  const handleResizeEnd = () => {
    onMove(false);
  };

  const handleRotateStart = () => {
    onMove(true);
  };

  const handleRotateEnd = () => {
    onMove(false);
  };

  const handleRotate = (e: OnRotate) => {
    updateState(e.target.id, {
      ...position,
      rotate: e.rotate
    });
  };

  useEffect(() => {
    if (moveableRef.current) {
      moveableRef.current.moveable.updateTarget();
    }
  }, [position, content.params]);

  const [targets, setTargets] = useState<any>([]);

  const isGroupMode = targets.length > 1;

  useEffect(() => {
    if (
      moveableRef.current &&
      !isGroupMode &&
      // @ts-ignore
      moveableRef.current.refTargets[0]?.id === widgets[0].id
    ) {
      const rect = moveableRef.current.moveable.getRect();

      const newPosition = {
        ...position,
        origin: {
          width: Math.floor(rect.width),
          height: Math.floor(rect.height),
          x: Math.floor(rect.left),
          y: Math.floor(rect.top)
        }
      };

      onChange({ ...widgets[0], position: newPosition }, true);
    }
  }, [
    isGroupMode,
    isAltPressed,
    position.x,
    position.y,
    position.width,
    position.height,
    position.rotate
  ]);

  useEffect(() => {
    setTargets(document.querySelectorAll(widgets.map((item) => `#${item.id}`).join(', ')));
  }, [widgets]);

  return (
    <Moveable
      className={b()}
      draggable
      keepRatio={positionLimits.keepRatio}
      origin={false}
      padding={undefined}
      ref={moveableRef}
      renderDirections={!isGroupMode ? RENDER_DIRECTIONS : false}
      resizable={!isGroupMode}
      rotatable={!isGroupMode && positionLimits.isRotatable}
      rotationPosition="top"
      target={targets}
      zoom={SCALE_INDEX}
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
