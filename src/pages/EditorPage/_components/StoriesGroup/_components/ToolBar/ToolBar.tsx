import React from 'react';
import block from 'bem-cn';
import './ToolBar.scss';
import { useSelector } from 'react-redux';
import { Icon } from '@components';
import { ColorPicker, ColorPickerChangeParamsType } from '@pages';
import { RootState, useAppDispatch } from '../../../../../../redux/store';
import editorSlice from '../../../../../../redux/features/editorFeature/editorSlice';

const b = block('ToolBar');

const ToolBar: React.FunctionComponent = () => {
  const dispatch = useAppDispatch();
  const state = useSelector((store: RootState) => store.editor);

  const handleChangeBackground = ({ value }: ColorPickerChangeParamsType): void => {
    dispatch(editorSlice.actions.changeBackground(value));
  };

  return (
    <div className={b()}>
      <div className={b('col')}>
        <button className={b('btn', { 'margin-right': true })}>
          <span className={b('btn-text')}>1</span>
          <Icon className={b('btn-chevron').toString()} name="chevron-down" variant="editor" />
        </button>
        <ColorPicker
          buttonClassName={b('btn').toString()}
          color={state.background}
          fieldName="background"
          onChange={handleChangeBackground}
        />
        {/* <button className={b('btn')}> */}
        {/*  <span className={b('btn-color-preview')} style={{ background: '#3E87F8' }} /> */}
        {/*  <span className={b('btn-text')}>#3E87F8</span> */}
        {/* </button> */}
      </div>
      <div className={b('col')}>
        <button className={b('btn', { 'margin-right': true })}>
          <Icon className={b('btn-icon').toString()} name="copy" />
          <span className={b('btn-text')}>Copy</span>
        </button>
        <button className={b('btn')}>
          <Icon className={b('btn-icon', { single: true }).toString()} name="delete" />
        </button>
      </div>
    </div>
  );
};

export default ToolBar;
