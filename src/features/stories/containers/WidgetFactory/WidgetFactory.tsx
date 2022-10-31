import React, { useCallback, useEffect } from 'react';
import cn from 'classnames';
import Moveable, { OnDrag, OnResize, OnResizeStart, OnRotate } from 'react-moveable';
import './WidgetFactory.scss';
import { useAppDispatch } from '@store';
import { WidgetType } from '@features';
import { SCALE_INDEX, STORY_CENTER } from '@features/consts';
import { getWidgetPositionLimits } from '@features/stories/consts';
import { storiesSlice } from '../../storiesSlice';
import { renderWidgetControl } from '../../utils';
import { WidgetLines } from './components/WidgetLines';
import { WidgetOutline } from './components/WidgetLines/WidgetOutline';

interface Props {
  widget: WidgetType;
  hoveredWidget?: WidgetType;
  zIndex: number;
  isSelected: boolean;
  isHovered: boolean;
  isAltPressed?: boolean;
  hasSelected?: boolean;
  onChange(payload: WidgetType, isFirst?: boolean): void;
  onDrag(isMoving: boolean): void;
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

const WidgetFactory: React.FC<Props> = (props) => {
  const {
    widget,
    hoveredWidget,
    isSelected,
    isHovered,
    hasSelected,
    zIndex,
    isAltPressed,
    onChange,
    onDrag
  } = props;
  const { id, position, content } = widget;

  const positionLimits = getWidgetPositionLimits(widget.content.type);

  const dispatch = useAppDispatch();

  const targetRef = React.useRef(null);
  const moveableRef = React.useRef<Moveable>(null);

  const updateState = (newPosition: WidgetType['position']) => {
    const centerPositions = getInCenterArea(newPosition);

    let changedPosition = newPosition;

    const isInsideVerticalCenterArea = centerPositions.includes(CenterInside.VERTICAL);
    const isInsideHorizontalCenterArea = centerPositions.includes(CenterInside.HORIZONTAL);

    if (isInsideVerticalCenterArea && changedPosition.origin && changedPosition.realWidth) {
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

    if (isInsideHorizontalCenterArea && changedPosition.origin && changedPosition.realHeight) {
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

    onChange({ ...widget, position: changedPosition });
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

  const handleSelectObject = useCallback(
    (e: any) => {
      e.stopPropagation();

      if (!isSelected) {
        dispatch(storiesSlice.actions.setSelectedStoryWidgetId(widget.id));
      }
    },
    [isSelected]
  );

  const handleDrag = (e: OnDrag) => {
    updateState({
      ...position,
      x: Math.ceil(e.beforeTranslate[0]),
      y: Math.ceil(e.beforeTranslate[1]),
      center: {
        x: Math.ceil(e.beforeTranslate[0] + (position.realWidth as number) / 2),
        y: Math.ceil(e.beforeTranslate[1] + (position.realHeight as number) / 2)
      }
    });
  };

  const handleDragStart = (e: any) => {
    e.set([position.x, position.y]);
    onDrag(true);
  };

  const handleDragEnd = () => {
    onDrag(false);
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

    updateState({
      ...position,
      x: Math.ceil(e.drag.beforeTranslate[0]),
      y: Math.ceil(e.drag.beforeTranslate[1]),
      center: {
        x: Math.ceil(e.drag.beforeTranslate[0] + (position.realWidth as number) / 2),
        y: Math.ceil(e.drag.beforeTranslate[1] + (position.realHeight as number) / 2)
      },
      width: getWidgetWidth(width),
      height: getWidgetHeight(height)
    });
  };

  const handleResizeStart = (e: OnResizeStart) => {
    e.setOrigin(['%', '%']);
    e.dragStart && e.dragStart.set([position.x, position.y]);
  };

  const handleRotate = (e: OnRotate) => {
    updateState({
      ...position,
      rotate: e.rotate
    });
  };

  useEffect(() => {
    if (moveableRef.current) {
      moveableRef.current.moveable.updateTarget();
    }
  }, [position, content.params]);

  const handleHoverObject = () => {
    dispatch(storiesSlice.actions.setHoveredWidgetId(widget.id));
  };

  const handleUnhoverObject = () => {
    dispatch(storiesSlice.actions.setHoveredWidgetId(null));
  };

  useEffect(() => {
    if (moveableRef.current) {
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

      onChange({ ...widget, position: newPosition }, true);
    }
  }, [isAltPressed, position.x, position.y, position.width, position.height, position.rotate]);

  return (
    <>
      {/* eslint-disable-next-line jsx-a11y/no-static-element-interactions,jsx-a11y/click-events-have-key-events */}
      <div
        className={cn('storyObjectComponent', {
          storyObjectComponent_isSelected: isSelected,
          storyObjectComponent_isSelectedTop: isSelected && isAltPressed,
          storyObjectComponent_isHoveredTop: isHovered && isAltPressed
        })}
        id={id}
        ref={targetRef}
        style={{
          zIndex,
          width: positionLimits.isAutoWidth ? 'auto' : position.width,
          minWidth: positionLimits.minWidth ? positionLimits.minWidth : 0,
          height: positionLimits.isAutoHeight ? 'auto' : position.height,
          left: position.x,
          top: position.y,
          transform: `rotate(${position.rotate}deg)`
        }}
        onClick={handleSelectObject}
        onMouseEnter={handleHoverObject}
        onMouseLeave={handleUnhoverObject}
      >
        {renderWidgetControl(content, position, positionLimits)}

        {isAltPressed && (
          <>
            {isSelected ? (
              <WidgetLines
                hoveredPosition={
                  hoveredWidget?.id !== widget.id ? hoveredWidget?.position : undefined
                }
                selectedPosition={position}
              />
            ) : (
              isHovered && hasSelected && <WidgetOutline position={widget.position} />
            )}
          </>
        )}
      </div>

      <Moveable
        className={cn('storyObjectComponent__moveable', {
          storyObjectComponent__moveable_isSelected: isSelected,
          storyObjectComponent_isSelected: isSelected
        })}
        draggable={isSelected}
        keepRatio={positionLimits.keepRatio}
        origin={false}
        padding={undefined}
        ref={moveableRef}
        renderDirections={RENDER_DIRECTIONS}
        resizable
        rotatable={positionLimits.isRotatable}
        rotationPosition="top"
        target={targetRef}
        warpable
        zoom={SCALE_INDEX}
        onDrag={handleDrag}
        onDragEnd={handleDragEnd}
        onDragStart={handleDragStart}
        onResize={handleResize}
        onResizeStart={handleResizeStart}
        onRotate={handleRotate}
      />
    </>
  );
};

export default WidgetFactory;
