import React from 'react';
import block from 'bem-cn';
import { Alpha, Hue, Saturation } from 'react-color/lib/components/common';
import { ColorChangeHandler, CustomPicker } from 'react-color';
import './Picker.scss';

const b = block('Picker');

const MODES = {
  HEX: 'hex',
  RGB: 'rgb',
  HSL: 'hsl'
};

interface State {
  mode: string;
}

const saturationStyles = {
  circle: {
    width: '10px',
    borderRadius: '50%',
    height: '10px',
    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.5)',
    background: '#FFFFFF',
    marginTop: '1px',
    transform: 'translate(-4px, -4px)'
  }
};

const hueStyles = {};

const alphaStyles = {
  slider: {
    borderRadius: '2px',
    border: '2px solid #FFF',
    height: '8px',
    boxShadow: '0 1px 2px rgba(0, 0, 0, .5)',
    background: '#FFFFFF',
    marginTop: '0px',
    width: '164px'
  }
};

export const Picker = CustomPicker((props) => {
  const [state, setState] = React.useState<State>({
    mode: MODES.HEX
  });

  const handleChange: ColorChangeHandler = (color) => {
    props.onChange && props.onChange(color);
  };

  return (
    <div className={b()}>
      <div className={b('saturation')}>
        <Saturation {...props} styles={saturationStyles} onChange={handleChange} />
      </div>
      <div className={b('hue')}>
        <Hue {...props} direction="horizontal" styles={hueStyles} onChange={handleChange} />
      </div>
      <div className={b('alpha')}>
        <Alpha {...props} styles={alphaStyles} onChange={handleChange} />
      </div>
    </div>
  );
});
