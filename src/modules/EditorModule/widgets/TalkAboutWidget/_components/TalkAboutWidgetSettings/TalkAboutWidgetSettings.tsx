import React, { useCallback } from 'react';
import block from 'bem-cn';
import cn from 'classnames';
import { API } from '@services';
import { Drop } from '@custom';
import { DropArea, Input } from '@components';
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
  const imageFiles = React.useRef<File[] | null>(null);

  const handleChangeColor = useCallback(
    (newColor) => {
      onChange({ ...params, color: newColor });
    },
    [params, onChange]
  );

  const handleChangeText = ({ value }: any) => {
    onChange({ ...params, text: value });
  };

  const handleFileChange = (files: File[]) => {
    API.storage.create({ file: files[0] }).then(({ data }) => {
      onChange({ ...params, image: data.data.file_url });
    });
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
            <DropArea
              className={`${b('dropArea')}`}
              currentImage={params.image}
              handleFileChange={handleFileChange}
              theme="dark"
            />
          </div>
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
