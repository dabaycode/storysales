import React, { memo, useCallback } from 'react';
import cn from 'classnames';
import { Input } from '@components';
import { BoxContainerWidgetSettings, ColorPicker } from '../../../_components';
import { RectangleWidgetChangeParamsType, RectangleWidgetParamsType } from '../../_types';
import './RectangleWidgetDropdown.scss';

const CLASS_NAME = 'RectangleWidgetDropdown';

type PropsType = {
  onChange: RectangleWidgetChangeParamsType;
  params: RectangleWidgetParamsType;
};

export const RectangleWidgetDropdown = memo(
  ({
    params,
    params: { fillColor, fillOpacity, strokeColor, strokeOpacity },
    onChange
  }: PropsType) => {
    const handleChange = useCallback(
      ({ fieldName, value }) => {
        onChange({ ...params, [fieldName]: value });
      },
      [params, onChange]
    );

    return (
      <BoxContainerWidgetSettings className="box-question">
        <div className={cn(`${CLASS_NAME}__line`)}>
          <ColorPicker color={fillColor} fieldName="color" onChange={handleChange} />

          {/* <Input
            className={cn(`${CLASS_NAME}__input`, 'box-textarea')}
            color="black"
            fieldName="question"
            rows={2}
            type="textarea"
            value={question}
            onChange={handleChange}
          /> */}
        </div>
        <div className={cn(`${CLASS_NAME}__line`)}>
          <ColorPicker color={strokeColor} fieldName="color" onChange={handleChange} />
        </div>
      </BoxContainerWidgetSettings>
    );
  }
);

RectangleWidgetDropdown.displayName = 'RectangleWidgetDropdown';
