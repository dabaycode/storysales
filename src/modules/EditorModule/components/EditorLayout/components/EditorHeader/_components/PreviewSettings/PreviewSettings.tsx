import React from 'react';
import block from 'bem-cn';
import { SettingsBox } from '@modules';
import { useTranslation } from 'react-i18next';
import { IconPreviewSettings, SwitchGroup } from '@components';
import { Drop } from '@custom';
import './PreviewSettings.scss';

interface PreviewSettingsProps {
  isShowMockup: boolean;
  onToggleMockup: (isShowMockup: boolean) => void;
}

const b = block('PreviewSettings');

export const PreviewSettings: React.FC<PreviewSettingsProps> = ({
  isShowMockup,
  onToggleMockup
}) => {
  const { t } = useTranslation();

  return (
    <div className={b()}>
      <Drop control={<IconPreviewSettings />} isRight>
        <div className={b('menu')}>
          <SettingsBox.Group noPadding title={t('editor.previewSettings')}>
            <SwitchGroup
              isChecked={isShowMockup}
              label={t('editor.showPhone')}
              labelClassName={b('switchLabel')}
              onToggle={() => onToggleMockup(!isShowMockup)}
            />
          </SettingsBox.Group>
        </div>
      </Drop>
    </div>
  );
};
