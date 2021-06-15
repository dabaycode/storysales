import React from 'react';
import cn from 'classnames';
import Draggable, { DraggableEventHandler, DraggableCore } from 'react-draggable';
import { Resizable, ResizeCallbackData } from 'react-resizable';
import './StoryObjectComponent.scss';
import editorSlice, { StoryObject } from '../../editorSlice';
import { useAppDispatch } from '../../../../store';

interface Props extends StoryObject {
  isSelected: boolean;
}

const StoryObjectComponent = (props: Props) => {
  const dispatch = useAppDispatch();

  const { position, size, id, isSelected } = props;

  const handleStart: DraggableEventHandler = (e, data) => {};

  const handleDrag: DraggableEventHandler = (e, data) => {
    dispatch(
      editorSlice.actions.updateObject({
        id,
        position: {
          x: data.x,
          y: data.y
        }
      })
    );
  };

  const handleStop: DraggableEventHandler = (e, data) => {};

  const handleClick = () => {
    dispatch(editorSlice.actions.selectObject(id));
  };

  const handleResize = (e: any, data: ResizeCallbackData) => {
    dispatch(
      editorSlice.actions.updateObject({
        id,
        size: {
          width: data.size.width,
          height: data.size.height
        }
      })
    );
  };

  return (
    <Resizable
      draggableOpts={{
        onDrag: handleDrag,
        onMouseDown: handleClick,
        onStart: handleStart,
        onStop: handleStop
      }}
      height={size.height}
      width={size.width}
      onResize={handleResize}
    >
      <div
        className={cn('storyObjectComponent', { storyObjectComponent_isSelected: isSelected })}
        style={{
          width: `${size.width}px`,
          height: `${size.height}px`,
          left: `${position.x}px`,
          top: `${position.y}px`
        }}
      >
        {id}
      </div>
    </Resizable>
  );
};

export default StoryObjectComponent;
