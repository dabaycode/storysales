import React, { useCallback, useEffect, useRef, useState } from 'react';
import block from 'bem-cn';
import { SCALE_INDEX, STORY_HEIGHT, STORY_HEIGHT_LARGE, STORY_WIDTH } from '@features/consts';
import {
  BondsType,
  checkIsInRange,
  checkIsNotInput,
  GroupPositionType,
  storiesSlice
} from '@features';
import { getWidgetPositionLimits } from '@features/stories/consts';
import Moveable, {
  OnChangeTargets,
  OnClickGroup,
  OnDrag,
  OnDragEnd,
  OnDragGroup,
  OnDragGroupEnd,
  OnResize,
  OnResizeEnd,
  OnResizeStart,
  OnRotate,
  OnRotateEnd,
  OnSnap
} from 'react-moveable';
import { useAppDispatch } from '@store';
import './StoryEditorMoveable.scss';
import { WidgetObjectType, WidgetsTypes } from '@storysdk/react';

const b = block('StoryEditorMoveable');

interface StoryEditorMoveableProps {
  widgetIds: string[];
  widgets: WidgetObjectType[];
  groupPosition: GroupPositionType | null;
  isAltPressed?: boolean;
  isShiftPressed?: boolean;
  scaleIndex?: number;
  keepRatio?: boolean;
  container: HTMLDivElement | null;
  isLarge?: boolean;
  onBoundsChange?(payload: BondsType): void;
  onSnap?(e: OnSnap): void;
  onChangeGroup(payload: GroupPositionType): void;
  onChangeWidget(payload: WidgetObjectType, isFirst?: boolean): void;
  onChangeWidgetGlobal(payload: WidgetObjectType, isFirst?: boolean): void;
  onMove(isMoving: boolean): void;
}

const RENDER_DIRECTIONS = ['nw', 'n', 'ne', 'w', 'e', 'sw', 's', 'se'];
const CENTER_AREA_GAP = 50;
const ARROW_BUTTONS = ['ArrowUp', 'ArrowDown', 'ArrowRight', 'ArrowLeft'];
const NOT_KEEP_RATIO_WIDGETS = [WidgetsTypes.TEXT, WidgetsTypes.SWIPE_UP];

export const StoryEditorMoveable: React.FC<StoryEditorMoveableProps> = (props) => {
  const {
    widgets,
    widgetIds,
    isShiftPressed,
    groupPosition,
    container,
    isAltPressed,
    keepRatio,
    isLarge,
    scaleIndex,
    onBoundsChange,
    onSnap,
    onChangeWidget,
    onChangeWidgetGlobal,
    onChangeGroup,
    onMove
  } = props;

  const { position, content } = widgets[0];

  const positionLimits = getWidgetPositionLimits(content.type);
  const moveableRef = useRef<Moveable>(null);

  const [isResizing, setIsResizing] = useState(false);
  const dispatch = useAppDispatch();

  const updateState = (widgetId: string, newPosition: WidgetObjectType['position']) => {
    const changedWidget = widgets.find((item) => item.id === widgetId);

    if (changedWidget) {
      onChangeWidget({ ...changedWidget, position: newPosition });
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

  const handleDrag = (e: OnDrag, isGroup?: boolean) => {
    if (!isGroup) {
      const rect = e.moveable.getRect();

      const isOnTop = checkIsInRange(rect.top);
      const isOnBottom = checkIsInRange(rect.top + rect.height, STORY_HEIGHT);

      if (onBoundsChange) {
        onBoundsChange({
          top: isOnTop,
          bottom: isOnBottom
        });
      }
    }

    e.target.style.left = `${e.left}px`;
    e.target.style.top = `${e.top}px`;
  };

  const handleDragGroup = (e: OnDragGroup) => {
    const events = e.events;
    const rect = e.moveable.getRect();
    const isOnTop = checkIsInRange(rect.top);
    const isOnBottom = checkIsInRange(rect.top + rect.height, STORY_HEIGHT);

    if (onBoundsChange) {
      onBoundsChange({
        top: isOnTop,
        bottom: isOnBottom
      });
    }
    events.forEach((event) => {
      handleDrag(event, true);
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

    if (onBoundsChange) {
      onBoundsChange({
        top: false,
        bottom: false
      });
    }

    if (e.lastEvent) {
      const rect = e.moveable.getRect();

      updateState(e.target.id, {
        ...currentWidget.position,
        x: Math.ceil(e.lastEvent.left),
        y: Math.ceil(e.lastEvent.top),
        realHeight: Math.round(rect.offsetHeight),
        realWidth: Math.round(rect.offsetWidth),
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
      lastAlign: groupPosition?.lastAlign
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
      realHeight: Math.round(rect.offsetHeight),
      realWidth: Math.round(rect.offsetWidth),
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
        realHeight: Math.round(rect.offsetHeight),
        realWidth: Math.round(rect.offsetWidth),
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

  const [targets, setTargets] = useState<any>([]);

  useEffect(() => {
    if (moveableRef.current) {
      moveableRef.current.moveable.updateRect();
    }
  }, [widgets]);

  const isGroupMode = targets.length > 1;

  // console.log(moveableRef.current);

  // useEffect(() => {
  //   if (widgets.length === 1 && moveableRef.current && !isGroupMode) {
  //     const rect = moveableRef.current?.moveable.getRect();

  //     console.log(widgetIds[0], rect);

  //     if (rect.width > 0 && rect.height > 0) {
  //       onChangeWidgetGlobal({
  //         ...widgets[0],
  //         position: {
  //           ...widgets[0].position,
  //           realHeight: Math.round(rect.offsetHeight),
  //           realWidth: Math.round(rect.offsetWidth),
  //           origin: {
  //             width: Math.floor(rect.width),
  //             height: Math.floor(rect.height),
  //             x: Math.floor(rect.left),
  //             y: Math.floor(rect.top)
  //           }
  //         }
  //       });
  //     }
  //   }
  // }, [content, isAltPressed, position.width, position.height]);

  const handleChangeTargets = (e: OnChangeTargets) => {
    if (e.targets.length === 1 && widgets[0].id === e.targets[0].id) {
      const rect = e.moveable.getRect();

      if (rect.width > 0 && rect.height > 0) {
        onChangeWidgetGlobal({
          ...widgets[0],
          position: {
            ...widgets[0].position,
            realHeight: Math.round(rect.offsetHeight),
            realWidth: Math.round(rect.offsetWidth),
            origin: {
              width: Math.floor(rect.width),
              height: Math.floor(rect.height),
              x: Math.floor(rect.left),
              y: Math.floor(rect.top)
            }
          }
        });
      }
    }
  };

  useEffect(() => {
    setTargets(document.querySelectorAll(widgetIds.map((item) => `#${item}`).join(', ')));
  }, [widgetIds]);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      const isNotInput = checkIsNotInput(event);
      const changeValue = isShiftPressed ? 10 : 1;

      if (widgets && isNotInput && ARROW_BUTTONS.includes(event.key)) {
        event.preventDefault();
        onMove(true);

        widgets.forEach((currentWidget) => {
          let selectedWidgetPosition = currentWidget.position;

          if (event.key === 'ArrowUp') {
            selectedWidgetPosition = {
              ...selectedWidgetPosition,
              y: selectedWidgetPosition.y - changeValue,
              origin: {
                ...selectedWidgetPosition.origin,
                y: selectedWidgetPosition.origin.y - changeValue
              }
            };
          } else if (event.key === 'ArrowDown') {
            selectedWidgetPosition = {
              ...selectedWidgetPosition,
              y: selectedWidgetPosition.y + changeValue,
              origin: {
                ...selectedWidgetPosition.origin,
                y: selectedWidgetPosition.origin.y + changeValue
              }
            };
          } else if (event.key === 'ArrowLeft') {
            selectedWidgetPosition = {
              ...selectedWidgetPosition,
              x: selectedWidgetPosition.x - changeValue,
              origin: {
                ...selectedWidgetPosition.origin,
                x: selectedWidgetPosition.origin.x - changeValue
              }
            };
          } else if (event.key === 'ArrowRight') {
            selectedWidgetPosition = {
              ...selectedWidgetPosition,
              x: selectedWidgetPosition.x + changeValue,
              origin: {
                ...selectedWidgetPosition.origin,
                x: selectedWidgetPosition.origin.x + changeValue
              }
            };
          }

          onChangeWidget({
            ...currentWidget,
            position: selectedWidgetPosition
          });
        });
      }
    },
    [isShiftPressed, widgets]
  );

  const handleKeyUp = useCallback((event: KeyboardEvent) => {
    if (ARROW_BUTTONS.includes(event.key)) {
      onMove(false);
    }
  }, []);

  const handleSnap = (e: OnSnap) => {
    onSnap && onSnap(e);
  };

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
    <Moveable
      bounds={{ top: 0, bottom: isLarge ? STORY_HEIGHT_LARGE : STORY_HEIGHT }}
      className={b()}
      draggable
      horizontalGuidelines={[(isLarge ? STORY_HEIGHT_LARGE : STORY_HEIGHT) / 2]}
      keepRatio={
        !NOT_KEEP_RATIO_WIDGETS.includes(content.type) && (keepRatio || positionLimits.keepRatio)
      }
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
      useResizeObserver
      verticalGuidelines={[STORY_WIDTH / 2]}
      zoom={SCALE_INDEX}
      onChangeTargets={handleChangeTargets}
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
      onSnap={handleSnap}
    />
  );
};
