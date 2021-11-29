import React, { useEffect } from 'react';
import block from 'bem-cn';
import './GradientPicker.scss';
import { Picker } from '../Picker/Picker';

const b = block('GradientPicker');

interface Props {
  gradient: string[];
  onChange(gradient: string[]): void;
}

const GradientPicker: React.FunctionComponent<Props> = (props) => {
  const { gradient, onChange } = props;
  const [currentColor, setCurrentColor] = React.useState<'first' | 'second'>('first');
  const [gradientState, setGradient] = React.useState({
    first: gradient[0],
    second: gradient[1],
    changed: false
  });

  const handleChangeColor = React.useCallback(
    (colorParams) => {
      setGradient({
        ...gradientState,
        [currentColor]: `rgba(${colorParams.rgb.r}, ${colorParams.rgb.g}, ${colorParams.rgb.b}, ${colorParams.rgb.a})`,
        changed: true
      });
    },
    [gradientState, currentColor]
  );

  const handleChangeTwoColors = React.useCallback((colorParams: Array<string>) => {
    setGradient({
      first: colorParams[0],
      second: colorParams[1],
      changed: true
    });
  }, []);

  useEffect(() => {
    if (gradientState.changed) {
      onChange([gradientState.first, gradientState.second]);
    }
    /* eslint-disable-next-line react-hooks/exhaustive-deps */
  }, [gradientState]);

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
      <Picker
        color={gradientState[currentColor]}
        type="gradient"
        onChange={handleChangeColor}
        onChangeGradient={handleChangeTwoColors}
      />
    </div>
  );
};

export default GradientPicker;
