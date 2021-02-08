import React, { memo, useCallback } from 'react';
import cn from 'classnames';
import { Select } from 'components';
import { Button, SwitchButton } from 'components/button';
import { BoxContainerWidgetSettings } from '../../../_components/BoxContainerWidgetSettings';
import { BoxLineWidgetSettings } from '../../../_components/BoxLineWidgetSettings';
import './TextWidgetDropdown.scss';

const CLASS_NAME = 'TextWidgetDropdown';

type PropsType = {
  params: any;
  fontSizes: any;
  fontFamilies: any;
  onChange: (params: any) => void;
};

export const TextWidgetDropdown = memo(
  ({ params, params: { fontSize, fontFamily }, fontFamilies, fontSizes, onChange }: PropsType) => {
    console.log('TextWidgetDropdown', params);

    const handleChange = useCallback(
      ({ fieldName, value }) => onChange({ ...params, [fieldName]: value }),
      [params, onChange]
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
              onlyIcon
              size="xs"
              text="Align left"
            />
            <Button
              color="black"
              iconName="align-center"
              iconVariant="editor"
              onlyIcon
              size="xs"
              text="Align center"
            />
            <Button
              color="black"
              iconName="align-right"
              iconVariant="editor"
              onlyIcon
              size="xs"
              text="Align right"
            />
          </BoxLineWidgetSettings>
          <BoxLineWidgetSettings>
            <Button color="black" iconName="color" size="xs" text="#fff" uppercase />
            <SwitchButton
              color="black"
              id="exampleCustomSwitch2"
              label="Fill"
              name="customSwitch"
              size="xs"
            />
            <Button color="black" iconName="opacity" size="xs" text="100%" />
          </BoxLineWidgetSettings>
        </BoxContainerWidgetSettings>
      </div>
    );
  }
);
