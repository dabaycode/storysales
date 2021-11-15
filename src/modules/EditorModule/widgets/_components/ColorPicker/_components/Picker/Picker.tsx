import React from 'react';
import block from 'bem-cn';
import { Alpha, Hue, Saturation, EditableInput } from 'react-color/lib/components/common';
import { ColorChangeHandler, ColorResult, CustomPicker } from 'react-color';
import { roundToPercent } from '@modules/EditorModule/utils';
import SimpleBar from 'simplebar-react';
import { Icon } from '@components';
import { ColorExample } from '../ColorExample/ColorExample';
import 'simplebar-react/dist/simplebar.min.css';
import './Picker.scss';

const b = block('Picker');

const modes = ['hex', 'rgb', 'hsl'];
const colorExamples = [
  'rgba(241, 120, 205, 1)',
  'rgba(26, 107, 232, 1)',
  'rgba(0, 159, 232, 1)',
  'rgba(3, 202, 107, 1)',
  'rgba(150, 45, 119, 1)',
  'rgba(96, 96, 96, 0.7)',
  'rgba(97, 97, 97, 1)',
  'rgba(255, 255, 255, 1)',
  'rgba(215, 81, 175, 1)',
  'rgba(208, 208, 208, 1)',
  'rgba(67, 165, 210, 1)',
  'rgba(138, 138, 138, 1)',
  'rgba(112, 255, 152, 0.7)',
  'rgba(208, 208, 208, 1)',
  'rgba(67, 165, 210, 1)',
  'rgba(138, 138, 138, 1)',
  'rgba(138, 138, 138, 1)',
  'rgba(112, 255, 152, 0.7)',
  'rgba(208, 208, 208, 1)',
  'rgba(67, 165, 210, 1)',
  'rgba(138, 138, 138, 1)'
];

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

const CustomPointerSaturation = () => <div className={b('pointer', { saturation: true })} />;
const CustomPointer = () => <div className={b('pointer', { slider: true })} />;

export const Picker = CustomPicker((props) => {
  const [state, setState] = React.useState<State>({
    mode: 'hex',
    index: 0
  });

  const handleChange = (color: any) => {
    if (props.onChange) {
      props.onChange(color);
    }
  };

  // const handleChangeEdit = (e: any, type: string) => {
  //   const value = e.target.value as string;

  //   if (props.onChange) {
  //     switch (type) {
  //       case 'hex':
  //         break;
  //       case 'rgb':
  //         break;
  //       case 'hsl':
  //         break;
  //     }
  //   }
  // };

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
          <span className={b('modeVal')}>{state.mode.toUpperCase()}</span>
          <Icon className={b('modeValIcon').toString()} name="chevron-down" variant="editor" />
        </button>
        {state.mode === 'hex' && (
          <input
            className={b('inputItem')}
            readOnly
            type="text"
            value={props.hex?.toUpperCase()}
            // onChange={(e) => handleChangeEdit(e, 'hex')}
          />
        )}
        {state.mode === 'rgb' && (
          <>
            <input className={b('inputItem')} readOnly type="text" value={props.rgb?.r} />
            <input className={b('inputItem')} readOnly type="text" value={props.rgb?.g} />
            <input className={b('inputItem')} readOnly type="text" value={props.rgb?.b} />
            <input
              className={b('inputItem', { wide: true })}
              readOnly
              type="text"
              value={`${roundToPercent(props.rgb?.a)}%`}
            />
          </>
        )}
        {state.mode === 'hsl' && (
          <>
            <input
              className={b('inputItem')}
              readOnly
              type="text"
              value={props.hsl?.h ? Math.round(props.hsl?.h) : 0}
            />
            <input
              className={b('inputItem')}
              readOnly
              type="text"
              value={roundToPercent(props.hsl?.s)}
            />
            <input
              className={b('inputItem')}
              readOnly
              type="text"
              value={roundToPercent(props.hsl?.l)}
            />
            <input
              className={b('inputItem', { wide: true })}
              readOnly
              type="text"
              value={`${roundToPercent(props.hsl?.a)}%`}
            />
          </>
        )}
      </div>

      <div className={b('colors')}>
        <p className={b('colorsTitle')}>Colors</p>
        <div className={b('colorsWrapper')}>
          <SimpleBar
            classNames={{
              scrollContent: b('colorsContainer')
            }}
            style={{ maxHeight: 47 }}
          >
            {colorExamples.map((color, index) => (
              <ColorExample
                color={color}
                index={index}
                key={`color-exp-${index}`}
                onClick={(value) => handleChange(value)}
              />
            ))}
          </SimpleBar>
        </div>
      </div>
    </div>
  );
});
