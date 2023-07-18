import React from 'react';
import block from 'bem-cn';
import './StorySizeToogle.scss';
import { useTranslation } from 'react-i18next';
import { StorySize } from '@features';
import { IconIphoneLarge, IconIphoneSmall } from '@components';

const b = block('StorySizeToogle');

interface StorySizeToogleProps {
  size: StorySize;
  isDisabled?: boolean;
  onChange(size: StorySize): void;
}

export const StorySizeToogle: React.FC<StorySizeToogleProps> = ({ size, isDisabled, onChange }) => {
  const { t } = useTranslation();

  return (
    <div className={b()}>
      <button
        className={b('btn', { active: size === StorySize.LARGE, disabled: isDisabled })}
        disabled={isDisabled}
        onClick={() => onChange(StorySize.LARGE)}
      >
        <IconIphoneLarge className={b('icon', { white: size === StorySize.LARGE }).toString()} />
        {t('editor.large')}
      </button>
      <button
        className={b('btn', { active: size === StorySize.SMALL, disabled: isDisabled })}
        disabled={isDisabled}
        onClick={() => onChange(StorySize.SMALL)}
      >
        <IconIphoneSmall className={b('icon', { white: size === StorySize.SMALL }).toString()} />
        {t('editor.small')}
      </button>
      <div className={b('background', { right: size === StorySize.SMALL })} />
    </div>
  );
};
