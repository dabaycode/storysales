import React from 'react';
import block from 'bem-cn';
import { useTranslation } from 'react-i18next';
import { StoriesTemplateCard, Story } from '@features';
import { Link } from 'react-router-dom';
import './StoriesTemplatesCatalogContainer.scss';
import { FreshButton } from '@components/_fresh';
import { IconCart, IconDashboardOnboarding, IconDashboardStories } from '@components';
import { useIsAdmin } from '@hooks';

const b = block('StoriesTemplatesCatalogContainer');

const template = {
  id: '124',
  title: 'testTitle',
  description: 'testDescription',
  stories: [
    {
      id: '6467a6a6a171a4727d541057',
      createdAt: '2023-05-19T16:41:10.306Z',
      widgets: [],
      background: {
        type: 'gradient',
        value: ['#CE9FFCFF', '#7367F0FF'],
        isFilled: true
      },
      type: 'exist',
      position: 1,
      layerData: {
        layersGroupId: 'q5q80Rty_AY2y5g--123',
        positionInGroup: 1,
        score: {
          letter: 'A',
          points: 0
        },
        isDefaultLayer: true
      }
    },
    {
      id: '6467a6a6a171a4727d541058',
      createdAt: '2023-05-19T16:41:10.306Z',
      widgets: [],
      background: {
        type: 'gradient',
        value: ['#CE9FFCFF', '#7367F0FF'],
        isFilled: true
      },
      type: 'exist',
      position: 2,
      layerData: {
        layersGroupId: 'q5q80Rty_AY2y5g--nyZA',
        positionInGroup: 1,
        score: {
          letter: 'A',
          points: 0
        },
        isDefaultLayer: true
      }
    },
    {
      id: '6467a6a6a171a4727d541059',
      createdAt: '2023-05-19T16:41:10.306Z',
      widgets: [],
      background: {
        type: 'gradient',
        value: ['#CE9FFCFF', '#7367F0FF'],
        isFilled: true
      },
      type: 'exist',
      position: 3,
      layerData: {
        layersGroupId: 'q5q80Rty_AY2y5g--ny23',
        positionInGroup: 1,
        score: {
          letter: 'A',
          points: 0
        },
        isDefaultLayer: true
      }
    }
  ]
};

interface StoriesTemplatesCatalogContainerProps {
  tab?: 'stories' | 'onboarding';
  choosenTemplateId?: string;
  onSelectTemplate?: (templateId: string) => void;
  onChooseTemplate?: (templateId: string, stories: Story[]) => void;
}

export const StoriesTemplatesCatalogContainer: React.FC<StoriesTemplatesCatalogContainerProps> = ({
  choosenTemplateId,
  tab,
  onSelectTemplate,
  onChooseTemplate
}) => {
  const { t } = useTranslation();

  const isAdmin = useIsAdmin();

  return (
    <div className={b()}>
      <div className={b('header')}>
        <h1 className={b('title')}>{t('dashboard.templates.title')}</h1>

        <div className={b('nav')}>
          <Link
            className={b('navItem', { active: tab === 'stories' })}
            to="/dashboard/templates/stories"
          >
            <IconDashboardStories className={b('navItemIcon').toString()} />
            {t('dashboard.sideMenu.stories')}
          </Link>
          <Link
            className={b('navItem', { active: tab === 'onboarding' })}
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
        {Array.from({ length: 10 }).map((_, index) => {
          const id = index.toString();

          return (
            <StoriesTemplateCard
              isChoosen={choosenTemplateId === id}
              template={{ ...(template as any), id }}
              onChooseTemplate={onChooseTemplate}
              onSelectTemplate={onSelectTemplate}
            />
          );
        })}
      </div>
    </div>
  );
};
