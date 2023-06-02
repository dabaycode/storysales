import React from 'react';
import block from 'bem-cn';
import { useTranslation } from 'react-i18next';
import { StoriesTemplateCard, Story } from '@features';
import { nanoid } from 'nanoid';
import './StoriesTemplatesContainer.scss';

const b = block('StoriesTemplatesContainer');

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

interface StoriesTemplatesContainerProps {
  choosenTemplateId?: string;
  onSelectTemplate?: (templateId: string) => void;
  onChooseTemplate?: (templateId: string, stories: Story[]) => void;
}

export const StoriesTemplatesContainer: React.FC<StoriesTemplatesContainerProps> = ({
  choosenTemplateId,
  onSelectTemplate,
  onChooseTemplate
}) => {
  const { t } = useTranslation();

  return (
    <div className={b()}>
      <h1 className={b('title')}>{t('dashboard.templates.newTitle')}</h1>
      <div className={b('container')}>
        {Array.from({ length: 10 }).map((_, index) => {
          const id = index.toString();

          return (
            <StoriesTemplateCard
              isChoosen={choosenTemplateId === id}
              isPreviewAvailable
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
