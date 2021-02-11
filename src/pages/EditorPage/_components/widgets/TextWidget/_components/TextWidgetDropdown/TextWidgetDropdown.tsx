import React, { memo, useCallback, useMemo } from 'react';
import cn from 'classnames';
import { SketchPicker } from 'react-color';
import { Select } from 'components';
import { Button, SwitchButton } from 'components/button';
import { BoxContainerWidgetSettings } from '../../../_components/BoxContainerWidgetSettings';
import { BoxLineWidgetSettings } from '../../../_components/BoxLineWidgetSettings';
import './TextWidgetDropdown.scss';
import { Drop } from '../../../_components/Drop';

const CLASS_NAME = 'TextWidgetDropdown';

type PropsType = {
  params: any;
  fontSizes: any;
  fontFamilies: any;
  opacities: any;
  onChange: (params: any) => void;
};

export const TextWidgetDropdown = memo(
  ({
    params,
    params: { fontSize, fontFamily, color, withFill, opacity },
    fontFamilies,
    opacities,
    fontSizes,
    onChange
  }: PropsType) => {
    console.log('TextWidgetDropdown', params);

    const handleChange = useCallback(
      ({ fieldName, value }) => onChange({ ...params, [fieldName]: value }),
      [params, onChange]
    );

    const handleClickAlign = useCallback(
      (event) => {
        onChange({ ...params, textAlign: event.params.id });
      },
      [params, onChange]
    );

    const handleChangeFill = useCallback(() => {
      onChange({ ...params, withFill: !withFill });
    }, [params, withFill, onChange]);

    const handleChangeColor = useCallback(
      (colorParams) => onChange({ ...params, color: colorParams.hex }),
      [params, onChange]
    );

    const dropdownColor = useMemo(
      () => <SketchPicker color={color} onChangeComplete={handleChangeColor} />,
      [color, handleChangeColor]
    );

    return (
      <div className={cn(CLASS_NAME)}>
        <BoxContainerWidgetSettings>
          <BoxLineWidgetSettings>
            <Select
              fieldName="fontFamily"
              options={fontFamilies}
              selected={fontFamily}
              onChange={handleChange}
            />
            <Select
              fieldName="fontSize"
              options={fontSizes}
              selected={fontSize}
              onChange={handleChange}
            />
            <Button
              color="black"
              iconName="align-left"
              iconVariant="editor"
              id="left"
              onlyIcon
              size="xs"
              text="Align left"
              onClick={handleClickAlign}
            />
            <Button
              color="black"
              iconName="align-center"
              iconVariant="editor"
              id="center"
              onlyIcon
              size="xs"
              text="Align center"
              onClick={handleClickAlign}
            />
            <Button
              color="black"
              iconName="align-right"
              iconVariant="editor"
              id="right"
              onlyIcon
              size="xs"
              text="Align right"
              onClick={handleClickAlign}
            />
          </BoxLineWidgetSettings>
          <BoxLineWidgetSettings>
            <Drop
              control={<Button color="black" iconName="color" size="xs" text={color} uppercase />}
              dropdown={dropdownColor}
              isSubDrop
            />
            <SwitchButton
              color="black"
              id="exampleCustomSwitch2"
              label="Fill"
              name="customSwitch"
              size="xs"
              value={withFill}
              onClick={handleChangeFill}
            />
            <Select
              fieldName="opacity"
              iconName="opacity"
              options={opacities}
              selected={opacity}
              onChange={handleChange}
            />
          </BoxLineWidgetSettings>
        </BoxContainerWidgetSettings>
      </div>
    );
  }
);
