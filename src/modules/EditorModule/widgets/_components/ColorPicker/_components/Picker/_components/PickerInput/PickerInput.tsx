import React, { useEffect } from 'react';
import { ColorResult } from 'react-color';
import { SettingsInput } from '@features';
import block from 'bem-cn';
import { roundToPercent } from '@modules/EditorModule/utils';
import { ColorTranslator } from 'colortranslator';
import { Icon } from '@components';
import { checkIsValidHex } from '@utils';
import '../../Picker.scss';

type ColorState = {
  hex?: ColorResult['hex'];
  hsl?: ColorResult['hsl'];
  rgb?: ColorResult['rgb'];
};

interface PickerInputProps {
  mode: string;
  colorHex: string;
  handleToggleMode(): void;
  handleChangeEdit(value: string, mode: string): void;
  handleChangeOpacity(value: number): void;
  applyColor(mode: string): void;
}
const b = block('Picker');

export const PickerInput: React.FC<PickerInputProps> = ({
  mode,
  colorHex,
  handleToggleMode,
  handleChangeEdit,
  handleChangeOpacity,
  applyColor
}) => {
  const [colorsState, setColorsState] = React.useState<ColorState>({});

  const setNewColorState = (hex: string) => {
    const colorTranslator = new ColorTranslator(hex);
    setColorsState({
      hex: colorTranslator.HEXA,
      hsl: {
        a: colorTranslator.HSLObject.A,
        h: Math.round(colorTranslator.HSLObject.H),
        l: Math.round(colorTranslator.HSLObject.L),
        s: Math.round(colorTranslator.HSLObject.S)
      },
      rgb: {
        a: colorTranslator.RGBObject.A,
        b: colorTranslator.RGBObject.B,
        g: colorTranslator.RGBObject.G,
        r: colorTranslator.RGBObject.R
      }
    });
  };

  useEffect(() => {
    setNewColorState(colorHex);
  }, [colorHex]);

  // const handleChange = (e: React.ChangeEvent<HTMLInputElement>, type: string) => {
  //   const value = e.target.value;

  //   // console.log('value', value);

  //   switch (type) {
  //     case 'hex':
  //       // if (checkIsValidHex(value) && colorHex !== value.slice(1, 7)) {
  //       //   handleChangeEdit(e, 'hex');
  //       // }
  //       // setColorsState({
  //       //   ...colorsState,
  //       //   hex: value
  //       // });

  //       setHexValue(value);
  //       break;
  //   }
  // };

  // useEffect(() => {
  //   if (colorsState.hex?.slice(1, 7) !== hexValue) {
  //     setColorState(hexValue);
  //   }
  // }, [hexValue]);

  // useEffect(() => {
  //   if (colorsState.hex) {
  //     handleChangeEdit(colorsState.hex, 'hex');
  //   }
  // }, [colorsState]);

  return (
    <div className={b('input')}>
      <button className={b('mode')} onClick={handleToggleMode}>
        <span className={b('modeVal')}>{mode.toUpperCase()}</span>
        <Icon className={b('modeValIcon').toString()} name="chevron-down" variant="editor" />
      </button>
      {mode === 'hex' && (
        <>
          <input
            className={b('inputItem')}
            readOnly
            type="text"
            value={colorsState.hex?.slice(1, 7)}
          // onBlur={() => applyColor('hex')}
          // onChange={(e) => handleChange(e, 'hex')}
          // onKeyDown={(e) => {
          //   if (e.key === 'Enter') {
          //     applyColor('hex');
          //   }
          // }}
          />

          <SettingsInput
            className={b('inputItemPercent')}
            postfix="%"
            type="number"
            value={roundToPercent(colorsState.rgb?.a ?? 1)}
          // onChange={(value) => handleChangeOpacity(+value)}
          />
        </>
      )}
      {mode === 'rgb' && (
        <>
          <div className={b('inputItemContainer')}>
            <input className={b('inputItem')} readOnly type="text" value={colorsState.rgb?.r} />
            <input className={b('inputItem')} readOnly type="text" value={colorsState.rgb?.g} />
            <input className={b('inputItem')} readOnly type="text" value={colorsState.rgb?.b} />
          </div>

          <SettingsInput
            className={b('inputItemPercent')}
            postfix="%"
            type="number"
            value={roundToPercent(colorsState.rgb?.a ?? 1)}
          // onChange={(value) => handleChangeOpacity(+value)}
          />
        </>
      )}
      {mode === 'hsl' && (
        <>
          <div className={b('inputItemContainer')}>
            <input className={b('inputItem')} readOnly type="text" value={colorsState.hsl?.h} />
            <input className={b('inputItem')} readOnly type="text" value={colorsState.hsl?.s} />
            <input className={b('inputItem')} readOnly type="text" value={colorsState.hsl?.l} />
          </div>

          <SettingsInput
            className={b('inputItemPercent')}
            postfix="%"
            type="number"
            value={roundToPercent(colorsState.rgb?.a ?? 1)}
          // onChange={(value) => handleChangeOpacity(+value)}
          />
        </>
      )}
    </div>
  );
};
