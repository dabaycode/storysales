import React from 'react';
import block from 'bem-cn';
import { SketchPicker } from 'react-color';
import { colorPickerStyles } from '../../constants/colorPickerStyles';
import './GradientPicker.scss';

const b = block('GradientPicker');

interface Props {
  gradient: string[];
  onChange(gradient: string[]): void;
}

const GradientPicker: React.FunctionComponent<Props> = (props) => {
  const { gradient, onChange } = props;
  const [currentColor, setCurrentColor] = React.useState<'first' | 'second'>('first');
  const [gradientState, setGradient] = React.useState({ first: gradient[0], second: gradient[1] });

  const handleChangeColor = React.useCallback(
    (colorParams) => {
      setGradient({ ...gradientState, [currentColor]: colorParams.hex });
      onChange([gradientState.first, gradientState.second]);
    },
    [gradientState, currentColor, onChange]
  );

  return (
    <div className={b()}>
      <div
        className={b('selector')}
        style={{
          background: `linear-gradient(90deg, ${gradientState.first} 0%, ${gradientState.second} 100%)`
        }}
      >
        <button
          className={b('color-btn', { current: currentColor === 'first' })}
          onClick={() => setCurrentColor('first')}
        >
          first
        </button>
        <button
          className={b('color-btn', { current: currentColor === 'second' })}
          onClick={() => setCurrentColor('second')}
        >
          second
        </button>
      </div>
      <SketchPicker
        color={gradientState[currentColor]}
        styles={colorPickerStyles}
        onChangeComplete={handleChangeColor}
      />
    </div>
  );
};

export default GradientPicker;
