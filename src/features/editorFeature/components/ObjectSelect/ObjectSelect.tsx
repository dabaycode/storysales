import React, { FunctionComponent } from 'react';
import Draggable, { DraggableEventHandler, DraggableCore } from 'react-draggable';
import './ObjectSelect.scss';

interface Props {
  onDrag(): void;
  onResize(): void;
  onRotate(): void;
}

const ObjectSelect: FunctionComponent<Props> = (props) => {
  const { onDrag, children } = props;

  return (
    <DraggableCore onDrag={onDrag}>
      <div className="objectSelect">
        <div className="objectSelect__controls">
          <div className="objectSelect__control" />
          <div className="objectSelect__control" />
          <div className="objectSelect__control" />
          <div className="objectSelect__control" />
        </div>
        {children}
      </div>
    </DraggableCore>
  );
};

export default ObjectSelect;
