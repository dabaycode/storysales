import React from 'react';
import { EllipseWidget, RectangleWidget, TextWidget } from '../../../../widgets';
import { useAppDispatch } from '../../../../../../../redux/store';
import editorSlice from '../../../../../../../redux/features/editorFeature/editorSlice';

type PropsType = {
  className?: string;
};

export const EditorSimpleTab = ({ className = '' }: PropsType) => {
  const dispatch = useAppDispatch();

  const createRectangle = () =>
    dispatch(
      editorSlice.actions.pushObject({
        position: {
          left: '50%',
          top: '50%',
          width: '200px',
          height: '200px',
          rotation: '0deg'
        },
        size: {
          width: 150,
          height: 100
        },
        rotate: 0
      })
    );

  return (
    <>
      <div className={className}>
        <TextWidget isReadOnly readOnlyTitle="Text" />
      </div>
      <button className={className} onClick={createRectangle}>
        <RectangleWidget isReadOnly readOnlyTitle="Rectangle" />
      </button>
      <div className={className}>
        <EllipseWidget isReadOnly readOnlyTitle="Ellipse" />
      </div>
    </>
  );
};
