import React from 'react';
import { ColorResult } from 'react-color';
import { SettingsInput } from '@features';
import block from 'bem-cn';
import { roundToPercent } from '@modules/EditorModule/utils';
import { Icon } from '@components';
import '../../Picker.scss';

type ColorState = {
  hex?: ColorResult['hex'];
  hsl?: ColorResult['hsl'];
  rgb?: ColorResult['rgb'];
};

interface PickerInputProps {
  mode: string;
  colorsState: ColorState;
  handleToggleMode(): void;
  handleChangeEdit(e: React.ChangeEvent<HTMLInputElement>, mode: string): void;
  handleChangeOpacity(value: number): void;
  applyColor(mode: string): void;
}
const b = block('Picker');

export const PickerInput: React.FC<PickerInputProps> = ({
  mode,
  colorsState,
  handleToggleMode,
  handleChangeEdit,
  handleChangeOpacity,
  applyColor
}) => (
  <div className={b('input')}>
    <button className={b('mode')} onClick={handleToggleMode}>
      <span className={b('modeVal')}>{mode.toUpperCase()}</span>
      <Icon className={b('modeValIcon').toString()} name="chevron-down" variant="editor" />
    </button>
    {mode === 'hex' && (
      <>
        <input
          className={b('inputItem')}
          type="text"
          value={colorsState.hex?.toUpperCase().replace('#', '')}
          onBlur={() => applyColor('hex')}
          onChange={(e) => handleChangeEdit(e, 'hex')}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              applyColor('hex');
            }
          }}
        />

        <SettingsInput
          className={b('inputItemPercent')}
          postfix="%"
          type="number"
          value={roundToPercent(colorsState.rgb?.a)}
          onChange={(value) => handleChangeOpacity(+value)}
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
          value={roundToPercent(colorsState.rgb?.a)}
          onChange={(value) => handleChangeOpacity(+value)}
        />
      </>
    )}
    {mode === 'hsl' && (
      <>
        <div className={b('inputItemContainer')}>
          <input
            className={b('inputItem')}
            readOnly
            type="text"
            value={colorsState.hsl?.h ? Math.round(colorsState.hsl?.h) : 0}
          />
          <input
            className={b('inputItem')}
            readOnly
            type="text"
            value={roundToPercent(colorsState.hsl?.s)}
          />
          <input
            className={b('inputItem')}
            readOnly
            type="text"
            value={roundToPercent(colorsState.hsl?.l)}
          />
        </div>

        <SettingsInput
          className={b('inputItemPercent')}
          postfix="%"
          type="number"
          value={roundToPercent(colorsState.rgb?.a)}
          onChange={(value) => handleChangeOpacity(+value)}
        />
      </>
    )}
  </div>
);
