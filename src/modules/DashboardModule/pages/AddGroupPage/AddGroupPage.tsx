import React, { useState } from 'react';
import { CreateGroupContainer, CreateOnboardingContainer, CropProps } from '@features';
import block from 'bem-cn';
import { useTranslation } from 'react-i18next';
import './AddGroupPage.scss';
import { IconStartOnboarding, IconStartStories } from '@components';

const b = block('AddGroupPage');

interface AddGroupPageProps {
  currentAppId: string;
  onGroupCreated: (groupId: string) => void;
}

export const AddGroupPage: React.FC<AddGroupPageProps> = ({ currentAppId, onGroupCreated }) => {
  const { t } = useTranslation();

  const initialCroppedState = {
    dataUrl: null,
    blob: null
  };

  const [croppedImage, setCroppedImage] = useState<CropProps>(initialCroppedState);
  const [activeTab, setActiveTab] = useState<'group' | 'onboarding'>('group');

  return (
    <div className={b()}>
      <div className={b('tabs')}>
        <button
          className={b('tab', { active: activeTab === 'group' })}
          type="button"
          onClick={() => setActiveTab('group')}
        >
          <IconStartStories
            className={b('icon', {
              stroked: true,
              active: activeTab === 'group',
              stories: true
            }).toString()}
          />
          {t('dashboard.sideMenu.stories')}
        </button>
        <button
          className={b('tab', { active: activeTab === 'onboarding' })}
          type="button"
          onClick={() => setActiveTab('onboarding')}
        >
          <IconStartOnboarding
            className={b('icon', {
              filled: true,
              active: activeTab === 'onboarding'
            }).toString()}
          />
          {t('dashboard.sideMenu.onboarding')}
        </button>
      </div>
      {activeTab === 'group' ? (
        <CreateGroupContainer
          className={b('container')}
          clearCurrentImage={() => setCroppedImage(croppedImage)}
          currentAppId={currentAppId}
          currentImage={croppedImage}
          defaultName={t('dashboard.start.firstGroup')}
          onClose={onGroupCreated}
          onImageLoaded={setCroppedImage}
        />
      ) : (
        <CreateOnboardingContainer
          className={b('container').toString()}
          clearCurrentImage={() => setCroppedImage(croppedImage)}
          currentAppId={currentAppId}
          currentImage={croppedImage}
          defaultName={t('dashboard.start.firstOnboarding')}
          onClose={onGroupCreated}
        />
      )}
    </div>
  );
};
