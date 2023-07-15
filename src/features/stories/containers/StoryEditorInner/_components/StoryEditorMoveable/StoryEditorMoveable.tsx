import React, { memo, useEffect, useState } from 'react';
import block from 'bem-cn';
import { SCALE_INDEX, STORY_HEIGHT, STORY_HEIGHT_LARGE, STORY_WIDTH } from '@features/consts';
import { BondsType, checkIsInRange, GroupPositionType } from '@features';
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
  OnRotateStart,
  OnSnap
} from 'react-moveable';
import { WidgetObjectType, WidgetPositionLimitsType } from '@storysdk/react';
import './StoryEditorMoveable.scss';
import { StoryEditorAction, useStoryEditorDispatch } from '@modules';

const b = block('StoryEditorMoveable');
interface StoryEditorMoveableProps {
  widgetIds: string[];
  groupPosition: GroupPositionType | null;
  isAltPressed?: boolean;
  isShiftPressed?: boolean;
  scaleIndex?: number;
  keepRatio?: boolean;
  container: HTMLDivElement | null;
  isLarge?: boolean;
  moveableRef?: React.MutableRefObject<Moveable | null>;
  positionLimits?: WidgetPositionLimitsType;
  onBoundsChange?(payload: BondsType): void;
  onSnap?(e: OnSnap): void;
  onChangeWidgetPosition(widgetId: string, payload: Partial<WidgetObjectType['position']>): void;
  onChangeGroup(payload: GroupPositionType): void;
  onMove(isMoving: boolean): void;
}

const RENDER_DIRECTIONS = ['nw', 'n', 'ne', 'w', 'e', 'sw', 's', 'se'];
const CENTER_AREA_GAP = 50;

export const StoryEditorMoveable: React.FC<StoryEditorMoveableProps> = memo((props) => {
  const {
    widgetIds,
    groupPosition,
    container,
    keepRatio,
    isLarge,
    moveableRef,
    positionLimits,
    onChangeWidgetPosition,
    onBoundsChange,
    onSnap,
    onChangeGroup,
    onMove
  } = props;

  const [isResizing, setIsResizing] = useState(false);

  const storyEditorDispatch = useStoryEditorDispatch();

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
    if (onBoundsChange) {
      onBoundsChange({
        top: false,
        bottom: false
      });
    }

    if (e.lastEvent) {
      const rect = e.moveable.getRect();

      onChangeWidgetPosition(e.target.id, {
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
    let width = e.width;
    let height = e.height;

    if (
      positionLimits?.isResizableX &&
      positionLimits.minWidth &&
      width < positionLimits.minWidth
    ) {
      width = positionLimits.minWidth;
    }

    if (
      positionLimits?.isResizableY &&
      positionLimits.minHeight &&
      height < positionLimits.minHeight
    ) {
      height = positionLimits.minHeight;
    }

    if (
      positionLimits?.isResizableX &&
      positionLimits.maxWidth &&
      width > positionLimits.maxWidth
    ) {
      width = positionLimits.maxWidth;
    }

    if (
      positionLimits?.isResizableY &&
      positionLimits.maxHeight &&
      height > positionLimits.maxHeight
    ) {
      height = positionLimits.maxHeight;
    }

    if (positionLimits?.keepRatio && positionLimits.ratioIndex) {
      height = Math.round(width / positionLimits.ratioIndex);
    }

    const newPosition = {
      x: Math.ceil(e.drag.left),
      y: Math.ceil(e.drag.top)
    };

    if (positionLimits?.isResizableX) {
      // @ts-ignore
      newPosition.width = width;
    }

    if (positionLimits?.isResizableY) {
      // @ts-ignore
      newPosition.height = height;
    }

    onChangeWidgetPosition(e.target.id, newPosition);
  };

  const handleResizeStart = (e: OnResizeStart) => {
    setIsResizing(true);
    onMove(true);
  };

  const handleResizeEnd = (e: OnResizeEnd) => {
    setIsResizing(false);
    onMove(false);

    const rect = e.moveable.getRect();

    onChangeWidgetPosition(e.target.id, {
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

  const handleRotateStart = (e: OnRotateStart) => {
    onMove(true);
  };

  const handleRotateEnd = (e: OnRotateEnd) => {
    if (e.lastEvent) {
      const rect = e.moveable.getRect();

      onChangeWidgetPosition(e.target.id, {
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
      storyEditorDispatch &&
        storyEditorDispatch({
          type: StoryEditorAction.SET_SELECTED_WIDGETS_IDS,
          payload: [e.moveableTarget.id]
        });
    } else {
      storyEditorDispatch &&
        storyEditorDispatch({
          type: StoryEditorAction.SET_SELECTED_WIDGETS_IDS,
          payload: []
        });
    }
  };

  const handleRotate = (e: OnRotate) => {
    e.target.style.transform = e.transform;
  };

  const [targets, setTargets] = useState<any>([]);

  const isGroupMode = targets.length > 1;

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
    if (e.targets.length === 1 && widgetIds[0] === e.targets[0].id) {
      const rect = e.moveable.getRect();

      if (rect.width > 0 && rect.height > 0) {
        onChangeWidgetPosition(e.targets[0].id, {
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
    }
  };

  useEffect(() => {
    setTargets(document.querySelectorAll(widgetIds.map((item) => `#${item}`).join(', ')));
  }, [widgetIds]);

  const handleSnap = (e: OnSnap) => {
    onSnap && onSnap(e);
  };

  return (
    <Moveable
      bounds={{ top: 0, bottom: isLarge ? STORY_HEIGHT_LARGE : STORY_HEIGHT }}
      className={b()}
      draggable
      horizontalGuidelines={[(isLarge ? STORY_HEIGHT_LARGE : STORY_HEIGHT) / 2]}
      keepRatio={keepRatio || positionLimits?.keepRatio}
      origin={false}
      padding={undefined}
      ref={moveableRef}
      renderDirections={!isGroupMode ? RENDER_DIRECTIONS : false}
      resizable={!isGroupMode}
      rotatable={!isGroupMode && positionLimits?.isRotatable}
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
});
