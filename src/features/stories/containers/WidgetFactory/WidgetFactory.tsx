import React, { useCallback, useEffect } from 'react';
import cn from 'classnames';
import Moveable from 'react-moveable';
import './WidgetFactory.scss';
import { useAppDispatch } from '@store';
import { WidgetPositionLimitsType, WidgetType } from '@features';
import { getWidgetPositionLimits } from '@features/stories/consts';
import { storiesSlice } from '../../storiesSlice';
import { renderWidgetControl } from '../../utils';

interface Props {
  widget: WidgetType;
  zIndex: number;
  isSelected: boolean;
  onChange(payload: WidgetType): void;
}

const RENDER_DIRECTIONS = ['nw', 'n', 'ne', 'w', 'e', 'sw', 's', 'se'];

const WidgetFactory: React.FC<Props> = (props) => {
  const { widget, isSelected, zIndex, onChange } = props;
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

  const handleDrag = (e: any) => {
    updateState({
      ...position,
      x: Math.round(e.beforeTranslate[0]),
      y: Math.round(e.beforeTranslate[1]),
      center: {
        x: Math.round(e.beforeTranslate[0] + (position.realWidth as number) / 2),
        y: Math.round(e.beforeTranslate[1] + (position.realHeight as number) / 2)
      }
    });
  };

  const handleDragStart = (e: any) => {
    e.set([position.x, position.y]);
  };

  const handleResize = (e: any) => {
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
      x: Math.round(e.drag.beforeTranslate[0]),
      y: Math.round(e.drag.beforeTranslate[1]),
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

  const handleRotate = (e: any) => {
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
      >
        {renderWidgetControl(content, position, positionLimits)}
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
        zoom={2.7}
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
