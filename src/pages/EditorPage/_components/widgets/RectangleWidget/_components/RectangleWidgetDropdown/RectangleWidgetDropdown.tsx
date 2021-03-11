import React, { memo, useCallback } from 'react';
import cn from 'classnames';
import { Input } from '@components';
import { BoxContainerWidgetSettings } from '../../../_components';
import { RectangleWidgetChangeParamsType, RectangleWidgetParamsType } from '../../_types';
import './RectangleWidgetDropdown.scss';

const CLASS_NAME = 'RectangleWidgetDropdown';

type PropsType = {
  onChange: RectangleWidgetChangeParamsType;
  params: RectangleWidgetParamsType;
};

export const RectangleWidgetDropdown = memo(
  ({ params, params: { question, confirm, decline }, onChange }: PropsType) => {
    const handleChange = useCallback(
      ({ fieldName, value }) => {
        onChange({ ...params, [fieldName]: value });
      },
      [params, onChange]
    );

    return (
      <BoxContainerWidgetSettings className="box-question">
        <div className={cn(`${CLASS_NAME}__line`)}>
          <Input
            className={cn(`${CLASS_NAME}__input`, 'box-textarea')}
            color="black"
            fieldName="question"
            rows={2}
            type="textarea"
            value={question}
            onChange={handleChange}
          />
        </div>
        <div className={cn(`${CLASS_NAME}__line`)}>
          <Input
            className={cn(`${CLASS_NAME}__input--half`)}
            fieldName="confirm"
            type="text"
            value={confirm}
            onChange={handleChange}
          />
          <Input
            className={cn(`${CLASS_NAME}__input--half`)}
            fieldName="decline"
            type="text"
            value={decline}
            onChange={handleChange}
          />
        </div>
      </BoxContainerWidgetSettings>
    );
  }
);

RectangleWidgetDropdown.displayName = 'RectangleWidgetDropdown';
