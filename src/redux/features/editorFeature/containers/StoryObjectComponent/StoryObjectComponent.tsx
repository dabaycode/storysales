import React, { FunctionComponent } from 'react';
import cn from 'classnames';
import { Positionable, Position } from 're-position';
import Moveable from 'react-moveable';
import './StoryObjectComponent.scss';
import {
  EllipseWidget,
  RectangleWidget,
  TextWidget,
  ShapeWidgetChangeParamsType,
  ShapeWidgetParamsType
} from '@pages';
import { getArrayOfNumbers } from '@utils';
import editorSlice, { StoryObject, StoryObjectType } from '../../editorSlice';
import { useAppDispatch } from '../../../../store';

interface Props extends StoryObject {
  isSelected: boolean;
}

const fontSizes = [8, 10, 12, 14, 16, 18, 24, 30, 36, 48, 60, 72].map((i) => ({ id: i, label: i }));
const fontFamilies = ['Roboto', 'Arial', 'Calibry', 'Imact', 'Lobster'].map((i) => ({
  id: i,
  label: i
}));
const opacities: Array<string> = getArrayOfNumbers({
  length: 101,
  isStrings: true,
  postfix: '%'
});

const renderWidget = (props: Props) => {
  switch (props.content.type) {
    case StoryObjectType.RECTANGLE:
      return <RectangleWidget opacities={opacities} params={props.content.style} />;
    case StoryObjectType.ELLIPSE:
      return <EllipseWidget opacities={opacities} params={props.content.style} />;
    case StoryObjectType.TEXT:
      return <TextWidget opacities={opacities} params={props.content.style} />;
    default:
      return <RectangleWidget isEditor />;
  }
};

const StoryObjectComponent = (props: Props) => {
  const dispatch = useAppDispatch();

  const [frame, setFrame] = React.useState({
    rotate: 0,
    translate: [0, 0]
  });

  const targetRef = React.useRef(null);

  const { position, id, isSelected } = props;

  React.useEffect(() => {
    console.log(frame);
  }, [frame]);

  const handleClick = () => {
    dispatch(editorSlice.actions.selectObject(id));
  };

  return (
    <>
      {/* eslint-disable-next-line jsx-a11y/no-static-element-interactions */}
      <div
        className={cn('storyObjectComponent', { storyObjectComponent_isSelected: isSelected })}
        ref={targetRef}
        style={{
          width: `${position.width}px`,
          height: `${position.height}px`
        }}
        onMouseDown={handleClick}
      >
        <div className="storyObjectComponent__handle">{renderWidget(props)}</div>
      </div>
      {isSelected && (
        <Moveable
          draggable
          origin={false}
          padding={{ left: 0, top: 0, right: 0, bottom: 0 }}
          renderDirections={['nw', 'n', 'ne', 'w', 'e', 'sw', 's', 'se']}
          resizable
          rotatable
          rotationPosition="top"
          target={targetRef}
          zoom={1}
          onDrag={(e) => {
            frame.translate = e.beforeTranslate;
            dispatch(
              editorSlice.actions.updateObject({
                id,
                position: {
                  ...position,
                  width: e.width,
                  height: e.height,
                  left: e.beforeTranslate[0],
                  top: e.beforeTranslate[1]
                }
              })
            );
          }}
          onDragEnd={() => {
            dispatch(editorSlice.actions.setViewWidgetSettings(true));
          }}
          onDragOrigin={(e) => {
            frame.translate = e.drag.beforeTranslate;
          }}
          onDragOriginStart={(e) => {
            e.dragStart && e.dragStart.set(frame.translate);
          }}
          onDragStart={(e) => {
            e.set(frame.translate);
            dispatch(editorSlice.actions.setViewWidgetSettings(false));
          }}
          onRender={(e) => {
            const { translate, rotate } = frame;
            e.target.style.transform = `translate(${translate[0]}px, ${translate[1]}px) rotate(${rotate}deg)`;
          }}
          onResize={(e) => {
            const beforeTranslate = e.drag.beforeTranslate;

            frame.translate = beforeTranslate;
            e.target.style.width = `${e.width}px`;
            e.target.style.height = `${e.height}px`;
            e.target.style.transform = `translate(${beforeTranslate[0]}px, ${beforeTranslate[1]}px)`;
            dispatch(
              editorSlice.actions.updateObject({
                id,
                position: {
                  ...position,
                  width: e.width,
                  height: e.height,
                  left: beforeTranslate[0],
                  top: beforeTranslate[1]
                }
              })
            );
          }}
          onResizeStart={(e) => {
            e.setOrigin(['%', '%']);
            e.dragStart && e.dragStart.set(frame.translate);
          }}
          onRotate={(e) => {
            frame.rotate = e.beforeRotate;
            e.target.style.transform = `rotate(${e.beforeRotate}deg)`;
          }}
          onRotateStart={(e) => {
            e.set(frame.rotate);
          }}
        />
      )}
    </>
  );
};

export default StoryObjectComponent;
