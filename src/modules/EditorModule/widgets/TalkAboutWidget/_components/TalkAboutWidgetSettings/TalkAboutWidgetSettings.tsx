import React, { useCallback } from 'react';
import block from 'bem-cn';
import cn from 'classnames';
import { Drop } from '@custom';
import { Input } from '@components';
import { BoxContainerWidgetSettings, WidgetThemes, WidgetThemesColor } from '../../../_components';
import './TalkAboutWidgetSettings.scss';
import { TalkAboutWidgetParamsType } from '../../_types';

const b = block('TalkAboutWidgetSettings');

interface Props {
  params: TalkAboutWidgetParamsType;
  onChange(params: TalkAboutWidgetParamsType): void;
}

export const TalkAboutWidgetSettings: React.FunctionComponent<Props> = (props) => {
  const { params, onChange } = props;

  const handleChangeColor = useCallback(
    (newColor) => {
      onChange({ ...params, color: newColor });
    },
    [params, onChange]
  );

  const handleChangeText = ({ value }: any) => {
    onChange({ ...params, text: value });
  };

  return (
    <BoxContainerWidgetSettings>
      <div className={b()}>
        <div className={b('col')}>
          <Input
            className={cn('box-textarea', b('textWrapper').toString())}
            color="black"
            inputClassName={b('input').toString()}
            resize="none"
            rows={4}
            type="textarea"
            value={params.text}
            onChange={handleChangeText}
          />
        </div>
        <div className={b('col')}>
          <div className={b('line')}>
            <Drop control={<WidgetThemesColor color={params.color} hasDarkBackground />}>
              <WidgetThemes selectedColor={params.color} onChange={handleChangeColor} />
            </Drop>
          </div>
        </div>
      </div>
    </BoxContainerWidgetSettings>
  );
};
