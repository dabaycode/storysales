import React, { memo } from 'react';
// import cn from 'classnames';
import { Input } from '@components';
import { BoxContainerWidgetSettings } from '../../../_components';
import { QuestionWidgetParamsType } from '../../_types';

const CLASS_NAME = 'QuestionWidgetDropdown';

type PropsType = {
  onChange: (params: QuestionWidgetParamsType) => void;
  params: QuestionWidgetParamsType;
};

export const QuestionWidgetDropdown = memo(
  ({ params: { question, confirm, decline }, onChange }: PropsType) => (
    <BoxContainerWidgetSettings className="box-question">
      <div className={`${CLASS_NAME}__line`}>
        <Input className="box-textarea" color="black" rows={2} type="textarea" value={question} />
      </div>
      <div className={`${CLASS_NAME}__line`}>
        <Input className={`${CLASS_NAME}__input--half`} type="text" value={confirm} />
        <Input className={`${CLASS_NAME}__input--half`} type="text" value={decline} />
      </div>
    </BoxContainerWidgetSettings>
  )
);

QuestionWidgetDropdown.displayName = 'QuestionWidget';
