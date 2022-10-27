import React, { useCallback, useEffect } from 'react';
import cn from 'classnames';
import Moveable, { OnDrag, OnResize, OnRotate } from 'react-moveable';
import './WidgetFactory.scss';
import { useAppDispatch } from '@store';
import { SCALE_INDEX, WidgetType } from '@features';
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
  onChange(payload: WidgetType): void;
}

const RENDER_DIRECTIONS = ['nw', 'n', 'ne', 'w', 'e', 'sw', 's', 'se'];

const WidgetFactory: React.FC<Props> = (props) => {
  const {
    widget,
    hoveredWidget,
    isSelected,
    isHovered,
    hasSelected,
    zIndex,
    isAltPressed,
    onChange
  } = props;
  const { id, position, content } = widget;

  const positionLimits = getWidgetPositionLimits(widget.content.type);

  const dispatch = useAppDispatch();

  const targetRef = React.useRef(null);
  const moveableRef = React.useRef<Moveable>(null);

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

  const updateState = (newPosition: WidgetType['position']) => {
    onChange({ ...widget, position: newPosition });
  };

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
    const rect = e.moveable.getRect();

    updateState({
      ...position,
      x: Math.round(e.beforeTranslate[0]),
      y: Math.round(e.beforeTranslate[1]),
      origin: {
        width: Math.round(rect.width),
        height: Math.round(rect.height),
        x: Math.round(rect.left),
        y: Math.round(rect.top)
      },
      center: {
        x: Math.round(e.beforeTranslate[0] + (position.realWidth as number) / 2),
        y: Math.round(e.beforeTranslate[1] + (position.realHeight as number) / 2)
      }
    });
  };

  const handleDragStart = (e: any) => {
    e.set([position.x, position.y]);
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

    const rect = e.moveable.getRect();

    updateState({
      ...position,
      x: Math.round(e.drag.beforeTranslate[0]),
      y: Math.round(e.drag.beforeTranslate[1]),
      origin: {
        width: Math.round(rect.width),
        height: Math.round(rect.height),
        x: Math.round(rect.left),
        y: Math.round(rect.top)
      },
      center: {
        x: Math.round(e.drag.beforeTranslate[0] + (position.realWidth as number) / 2),
        y: Math.round(e.drag.beforeTranslate[1] + (position.realHeight as number) / 2)
      },
      width: getWidgetWidth(width),
      height: getWidgetHeight(height)
    });
  };

  const handleResizeStart = (e: any) => {
    e.setOrigin(['%', '%']);
    e.dragStart && e.dragStart.set([position.x, position.y]);
  };

  const handleRotate = (e: OnRotate) => {
    const rect = e.moveable.getRect();

    updateState({
      ...position,
      origin: {
        width: Math.round(rect.width),
        height: Math.round(rect.height),
        x: Math.round(rect.left),
        y: Math.round(rect.top)
      },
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

  return (
    <>
      {/* eslint-disable-next-line jsx-a11y/no-static-element-interactions,jsx-a11y/click-events-have-key-events */}
      <div
        className={cn('storyObjectComponent', {
          storyObjectComponent_isSelected: isSelected
        })}
        id={id}
        ref={targetRef}
        style={{
          zIndex,
          width: positionLimits.isAutoWidth ? 'auto' : `${position.width}px`,
          minWidth: positionLimits.minWidth ? `${positionLimits.minWidth}px` : 0,
          height: positionLimits.isAutoHeight ? 'auto' : `${position.height}px`,
          left: `${position.x}px`,
          top: `${position.y}px`,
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
          storyObjectComponent__moveable_isSelected: isSelected
        })}
        draggable
        keepRatio={positionLimits.keepRatio}
        origin={false}
        padding={undefined}
        ref={moveableRef}
        renderDirections={RENDER_DIRECTIONS}
        resizable
        rotatable={positionLimits.isRotatable}
        rotationPosition="top"
        target={targetRef}
        throttleResize={5}
        warpable
        zoom={SCALE_INDEX}
        onDrag={handleDrag}
        // onDragEnd={handleDragEnd}
        // onDragOrigin={handleDragOrigin}
        // onDragOriginStart={handleDragOriginStart}
        onDragStart={handleDragStart}
        // onRender={handleRender}
        onResize={handleResize}
        onResizeStart={handleResizeStart}
        onRotate={handleRotate}
      />
    </>
  );
};

export default WidgetFactory;
