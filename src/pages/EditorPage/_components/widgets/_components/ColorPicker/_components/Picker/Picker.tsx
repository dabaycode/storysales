import React from 'react';
import block from 'bem-cn';
import { Alpha, Hue, Saturation, EditableInput } from 'react-color/lib/components/common';
import { ColorChangeHandler, CustomPicker } from 'react-color';
import './Picker.scss';

const b = block('Picker');

const modes = ['hex', 'rgb', 'hsl'];

interface State {
  mode: string;
  index: number;
}

const hueStyles = {
  slider: {
    border: '1px solid rgba(0, 0, 0, 0.1)',
    width: '214px'
  }
};

const alphaStyles = {
  slider: {
    border: '1px solid #E0E0E0',
    width: '214px'
  }
};

const inputStylesSignle = {
  input: {
    display: 'flex',
    padding: '10px 2px',
    border: 'none',
    background: 'none',
    fontSize: '12px',
    lineHeight: '15px',
    color: 'white'
  }
};

const inputStylesRgb = {
  input: {
    ...inputStylesSignle.input,
    width: '45px'
  }
};

const inputStylesHSL = {
  input: {
    ...inputStylesSignle.input,
    width: '55px'
  }
};

const CustomPointerSaturation = () => <div className={b('pointer', { saturation: true })} />;
const CustomPointer = () => <div className={b('pointer', { slider: true })} />;

export const Picker = CustomPicker((props) => {
  const [state, setState] = React.useState<State>({
    mode: 'hex',
    index: 0
  });

  const handleChange: ColorChangeHandler = (color) => {
    props.onChange && props.onChange(color);
  };

  const handleToggleMode = () => {
    const newIndex = modes.length === state.index + 1 ? 0 : state.index + 1;

    setState({ ...state, mode: modes[newIndex], index: newIndex });
  };

  return (
    <div className={b()}>
      <div className={b('saturation')}>
        <Saturation {...props} pointer={CustomPointerSaturation} onChange={handleChange} />
      </div>
      <div className={b('hue')}>
        <Hue {...props} pointer={CustomPointer} styles={hueStyles} onChange={handleChange} />
      </div>
      <div className={b('alpha')}>
        <Alpha {...props} pointer={CustomPointer} styles={alphaStyles} onChange={handleChange} />
      </div>
      <div className={b('input')}>
        <button className={b('mode')} onClick={handleToggleMode}>
          {state.mode.toUpperCase()}
        </button>
        {state.mode === 'hex' && (
          <EditableInput style={inputStylesSignle} value={props.hex} onChange={handleChange} />
        )}
        {state.mode === 'rgb' && (
          <>
            <EditableInput style={inputStylesRgb} value={props.rgb?.r} onChange={handleChange} />
            <EditableInput style={inputStylesRgb} value={props.rgb?.g} onChange={handleChange} />
            <EditableInput style={inputStylesRgb} value={props.rgb?.b} onChange={handleChange} />
            <EditableInput style={inputStylesRgb} value={props.rgb?.a} onChange={handleChange} />
          </>
        )}
        {state.mode === 'hsl' && (
          <>
            <EditableInput style={inputStylesHSL} value={props.hsl?.h} onChange={handleChange} />
            <EditableInput style={inputStylesHSL} value={props.hsl?.s} onChange={handleChange} />
            <EditableInput style={inputStylesHSL} value={props.hsl?.l} onChange={handleChange} />
          </>
        )}
      </div>
    </div>
  );
});
