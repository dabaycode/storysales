import React, { useState } from 'react';
import block from 'bem-cn';
import { useTranslation } from 'react-i18next';
import {
  CreateTemplateModal,
  StoriesTemplateCard,
  Story,
  Templates,
  fetchChangeTemplatePublishStatus,
  fetchDeleteTemplate
} from '@features';
import { Link } from 'react-router-dom';
import './StoriesTemplatesCatalogContainer.scss';
import { RootState, useAppDispatch } from '@store';
import { useSelector } from 'react-redux';
import { FreshButton } from '@components/_fresh';
import { IconCart, IconDashboardOnboarding, IconDashboardStories } from '@components';
import { useIsAdmin } from '@hooks';

const b = block('StoriesTemplatesCatalogContainer');
interface StoriesTemplatesCatalogContainerProps {
  category: Templates.Category;
  choosenTemplateId?: string;
  onSelectTemplate?: (templateId: string) => void;
  onChooseTemplate?: (templateId: string, stories: Story[]) => void;
}

export const StoriesTemplatesCatalogContainer: React.FC<StoriesTemplatesCatalogContainerProps> = ({
  choosenTemplateId,
  category,
  onSelectTemplate,
  onChooseTemplate
}) => {
  const dispatch = useAppDispatch();

  const { t } = useTranslation();
  const isAdmin = useIsAdmin();

  const [isCreateTemplateModalOpen, setIsCreateTemplateModalOpen] = useState<boolean>(false);

  const templates = useSelector((state: RootState) => state.templates);
  const templatesStatus = useSelector((state: RootState) => state.templates.status);

  const handlePublishTemplate = (id: string) => {
    dispatch(fetchChangeTemplatePublishStatus({ templateId: id, active: true }));
  };

  const handleUnpublishTemplate = (id: string) => {
    dispatch(fetchChangeTemplatePublishStatus({ templateId: id, active: false }));
  };

  const handleRemoveTemplate = (id: string) => {
    dispatch(fetchDeleteTemplate({ templateId: id }));
  };

  return (
    <>
      <div className={b()}>
        <div className={b('header')}>
          <h1 className={b('title')}>{t('dashboard.templates.title')}</h1>

          <div className={b('nav')}>
            <Link
              className={b('navItem', {
                active: category === Templates.Category.STORIES,
                disabled: templatesStatus === 'pending'
              })}
              to="/dashboard/templates/stories"
            >
              <IconDashboardStories className={b('navItemIcon').toString()} />
              {t('dashboard.sideMenu.stories')}
            </Link>
            <Link
              className={b('navItem', {
                active: category === Templates.Category.ONBOARDING,
                disabled: templatesStatus === 'pending'
              })}
              to="/dashboard/templates/onboarding"
            >
              <IconDashboardOnboarding
                className={b('navItemIcon', {
                  filled: true
                }).toString()}
              />
              {t('dashboard.sideMenu.onboarding')}
            </Link>
          </div>

          <div className={b('btnsContainer')}>
            {isAdmin && (
              <FreshButton
                className={b('btn').toString()}
                color="transparent-grey"
                size="md"
                text={t('dashboard.templates.createTemplate')}
                onClick={() => setIsCreateTemplateModalOpen(true)}
              />
            )}

            <FreshButton
              className={b('btn').toString()}
              leftIcon={<IconCart className={b('btnIcon').toString()} />}
              size="md"
              text={t('dashboard.templates.continue')}
            />
          </div>
        </div>

        <div className={b('container')}>
          {templates.status === 'pending' || templates.status === 'idle' ? (
            <>
              {Array.from({ length: 6 }).map((_, index) => (
                <StoriesTemplateCard isLoading />
              ))}
            </>
          ) : (
            <>
              {templates.templates
                .filter((template: any) => template.category === category)
                .map((template) => (
                  <StoriesTemplateCard
                    isAdmin={isAdmin}
                    isChoosen={choosenTemplateId === template.id}
                    template={template}
                    onChooseTemplate={onChooseTemplate}
                    onPublish={handlePublishTemplate}
                    onRemove={handleRemoveTemplate}
                    onSelectTemplate={onSelectTemplate}
                    onUnpublish={handleUnpublishTemplate}
                  />
                ))}
            </>
          )}
        </div>
      </div>

      <CreateTemplateModal
        isOpen={isCreateTemplateModalOpen}
        onClose={() => setIsCreateTemplateModalOpen(false)}
      />
    </>
  );
};
