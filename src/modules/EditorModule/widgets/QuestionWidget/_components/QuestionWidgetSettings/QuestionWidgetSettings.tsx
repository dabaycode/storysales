import React, { memo, useCallback } from 'react';
import cn from 'classnames';
import { Input } from '@components';
import { SettingsBox } from '../../../_components';
import { QuestionWidgetChangeParamsType, QuestionWidgetParamsType } from '../../_types';
import './QuestionWidgetSettings.scss';

const CLASS_NAME = 'QuestionWidgetSettings';

type PropsType = {
  onChange: QuestionWidgetChangeParamsType;
  params: QuestionWidgetParamsType;
};

export const QuestionWidgetSettings = memo(
  ({ params, params: { question, confirm, decline }, onChange }: PropsType) => {
    const handleChange = useCallback(
      ({ fieldName, value }) => {
        onChange({ ...params, [fieldName]: value });
      },
      [params, onChange]
    );

    return (
      <>
        <SettingsBox.Group title="Question">
          <div className={cn(`${CLASS_NAME}__line`)}>
            <Input
              className={cn(`${CLASS_NAME}__inputContainer`, 'box-textarea')}
              color="black"
              fieldName="question"
              inputClassNameInner={cn(`${CLASS_NAME}__input`)}
              rows={2}
              type="textarea"
              value={question}
              onChange={handleChange}
            />
          </div>
        </SettingsBox.Group>

        <SettingsBox.Group title="Answer">
          <div className={cn(`${CLASS_NAME}__line`)}>
            <Input
              className={cn(`${CLASS_NAME}__inputContainer`)}
              fieldName="confirm"
              inputClassNameInner={cn(`${CLASS_NAME}__input`)}
              type="text"
              value={confirm}
              onChange={handleChange}
            />
            <Input
              className={cn(`${CLASS_NAME}__inputContainer`)}
              fieldName="decline"
              inputClassNameInner={cn(`${CLASS_NAME}__input`)}
              type="text"
              value={decline}
              onChange={handleChange}
            />
          </div>
        </SettingsBox.Group>
      </>
    );
  }
);

QuestionWidgetSettings.displayName = 'QuestionWidgetSettings';
