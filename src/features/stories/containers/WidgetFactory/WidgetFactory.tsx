import React, { useEffect, useState } from 'react';
import cn from 'classnames';
import Moveable from 'react-moveable';
import './WidgetFactory.scss';
import { useAppDispatch } from '@store';
import { WidgetType } from '@features';
import { getArrayOfNumbers } from '@utils';
import { storiesSlice } from '../../storiesSlice';
import { renderWidgetControl } from '../../utils';
import { StoryObjectType } from '../../types';

interface Props extends WidgetType {
  zIndex: number;
  isSelected: boolean;
}

const PADDING = { left: 6, top: 6, right: 6, bottom: 6 };
const RENDER_DIRECTIONS = ['nw', 'n', 'ne', 'w', 'e', 'sw', 's', 'se'];

const WidgetFactory = (props: Props) => {
  const dispatch = useAppDispatch();

  const targetRef = React.useRef(null);
  const moveableRef = React.useRef<Moveable>(null);

  const { position, id, positionLimits, isSelected, zIndex, content } = props;

  const updateState = (newPosition: WidgetType['position']) => {
    dispatch(
      storiesSlice.actions.updateStoryWidget({
        widgetId: id,
        widget: { position: newPosition }
      })
    );
  };

  const handleSelectObject = (e: any) => {
    e.stopPropagation();
    dispatch(storiesSlice.actions.selectStoryWidget(id));
  };

  const handleDrag = (e: any) => {
    updateState({
      ...position,
      x: e.beforeTranslate[0],
      y: e.beforeTranslate[1]
    });
  };

  const handleDragEnd = () => {
    dispatch(storiesSlice.actions.viewWidgetSettings(true));
  };

  const handleDragStart = (e: any) => {
    e.set([position.x, position.y]);
    dispatch(storiesSlice.actions.viewWidgetSettings(false));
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
      x: e.drag.beforeTranslate[0],
      y: e.drag.beforeTranslate[1],
      width: positionLimits.isResizableX ? width : position.width,
      height: positionLimits.isResizableY ? height : position.height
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
        {renderWidgetControl(props.content, position, positionLimits)}
      </div>
      <Moveable
        className={cn('storyObjectComponent__moveable', {
          storyObjectComponent__moveable_isSelected: isSelected
        })}
        draggable
        keepRatio={positionLimits.keepRatio}
        origin={false}
        padding={PADDING}
        ref={moveableRef}
        renderDirections={RENDER_DIRECTIONS}
        resizable
        rotatable={positionLimits.isRotatable}
        rotationPosition="top"
        target={targetRef}
        throttleResize={5}
        warpable
        zoom={1}
        onDrag={handleDrag}
        onDragEnd={handleDragEnd}
        // onDragOrigin={handleDragOrigin}
        // onDragOriginStart={handleDragOriginStart}
        onDragStart={handleDragStart}
        // onRender={handleRender}
        onResize={handleResize}
        onResizeStart={handleResizeStart}
        onRotate={handleRotate}
        // onRotateStart={handleRotateStart}
      />
    </>
  );
};

export default WidgetFactory;
