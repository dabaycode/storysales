import React, { useCallback } from 'react';
import block from 'bem-cn';
import { API } from '@services';
import { SettingsUploadImage, SettingsTextarea } from '@features/stories/editorSettings/components';
import { Drop } from '@custom';
import { SettingsBox, WidgetThemes, WidgetThemesColor } from '../../../_components';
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

  const handleChangeText = (value: string) => {
    onChange({ ...params, text: value });
  };

  const handleFileChange = (files: FileList) => {
    API.storage.create({ file: files[0] }).then(({ data }) => {
      onChange({ ...params, image: data.data.file_url });
    });
  };

  return (
    <>
      <SettingsBox.Group title="Title">
        <SettingsTextarea value={params.text} onChange={handleChangeText} />
      </SettingsBox.Group>

      <SettingsBox.Group title="Image">
        <SettingsUploadImage image={params.image} onChange={handleFileChange} />
      </SettingsBox.Group>
      <SettingsBox.Group title="THEMES">
        <Drop control={<WidgetThemesColor color={params.color} hasDarkBackground />}>
          <WidgetThemes selectedColor={params.color} onChange={handleChangeColor} />
        </Drop>
      </SettingsBox.Group>
    </>
  );
};
