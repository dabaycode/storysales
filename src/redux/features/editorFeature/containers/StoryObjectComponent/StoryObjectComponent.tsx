import React, { FunctionComponent } from 'react';
import cn from 'classnames';
import Draggable, { DraggableEventHandler, DraggableCore } from 'react-draggable';
import { Resizable, ResizeCallbackData } from 'react-resizable';
import { Positionable, Position } from 're-position';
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

  const handleUpdate = (positionT: Position) => {
    dispatch(
      editorSlice.actions.updateObject({
        id,
        position: positionT
      })
    );
  };

  return (
    <Positionable
      movable
      position={position}
      render={({ renderedPosition, refHandlers }) => (
        <div
          className={cn('storyObjectComponent', { storyObjectComponent_isSelected: isSelected })}
          ref={refHandlers.container}
          style={{
            height: `${renderedPosition.height}`,
            left: `${renderedPosition.left}`,
            position: 'absolute',
            top: `${renderedPosition.top}`,
            width: `${renderedPosition.width}`,
            transform: `rotate(${renderedPosition.rotation})`
          }}
        >
          <span
            className="storyObjectComponent__rotateControl storyObjectComponent__rotateControl_lt"
            ref={refHandlers.nwRotate}
          />
          <span
            className="storyObjectComponent__rotateControl storyObjectComponent__rotateControl_rt"
            ref={refHandlers.neRotate}
          />
          <span
            className="storyObjectComponent__rotateControl storyObjectComponent__rotateControl_rb"
            ref={refHandlers.seRotate}
          />
          <span
            className="storyObjectComponent__rotateControl storyObjectComponent__rotateControl_lb"
            ref={refHandlers.swRotate}
          />
          <span
            className="storyObjectComponent__resizeControl storyObjectComponent__resizeControl_lt"
            ref={refHandlers.nwResize}
          />
          <span
            className="storyObjectComponent__resizeControl storyObjectComponent__resizeControl_rt"
            ref={refHandlers.neResize}
          />
          <span
            className="storyObjectComponent__resizeControl storyObjectComponent__resizeControl_rb"
            ref={refHandlers.seResize}
          />
          <span
            className="storyObjectComponent__resizeControl storyObjectComponent__resizeControl_lb"
            ref={refHandlers.swResize}
          />
          <div className="storyObjectComponent__handle">{id}</div>
        </div>
      )}
      resizable
      rotatable
      onClick={handleClick}
      onUpdate={handleUpdate}
    />
  );
};

export default StoryObjectComponent;
