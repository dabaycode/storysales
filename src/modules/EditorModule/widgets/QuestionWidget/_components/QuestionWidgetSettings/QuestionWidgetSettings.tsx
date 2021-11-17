import React, { memo, useCallback } from 'react';
import block from 'bem-cn';
import cn from 'classnames';
import { SettingsTextarea, SettingsInputText } from '@features/stories/editorSettings/components';
import { Input } from '@components';
import { SettingsBox } from '../../../_components';
import { QuestionWidgetChangeParamsType, QuestionWidgetParamsType } from '../../_types';
import './QuestionWidgetSettings.scss';

const b = block('QuestionWidgetSettings');

type PropsType = {
  onChange: QuestionWidgetChangeParamsType;
  params: QuestionWidgetParamsType;
};

export const QuestionWidgetSettings = memo(
  ({ params, params: { question, confirm, decline }, onChange }: PropsType) => {
    const handleChange = useCallback(
      (fieldName, value) => {
        onChange({ ...params, [fieldName]: value });
      },
      [params, onChange]
    );

    const handleChangeText = (value: string) => {
      onChange({ ...params, question: value });
    };

    return (
      <>
        <SettingsBox.Group title="Question">
          <SettingsTextarea value={question} onChange={handleChangeText} />
        </SettingsBox.Group>

        <SettingsBox.Group title="Answer">
          <SettingsInputText
            className={b('input')}
            name="confirm"
            value={confirm}
            onChange={handleChange}
          />
          <SettingsInputText
            className={b('input')}
            name="decline"
            value={decline}
            onChange={handleChange}
          />
        </SettingsBox.Group>
      </>
    );
  }
);

QuestionWidgetSettings.displayName = 'QuestionWidgetSettings';
