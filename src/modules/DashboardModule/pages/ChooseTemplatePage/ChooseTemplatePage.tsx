import React from 'react';
import {
  GroupItem,
  StoriesGroup,
  StoriesTemplatesContainer,
  StoriesTemplatesItemContainer
} from '@features';
import block from 'bem-cn';
import './ChooseTemplatePage.scss';

const b = block('ChooseTemplatePage');

interface ChooseTemplatePageProps {
  currentGroup: StoriesGroup;
  templateId?: string;
  onSelectTemplate: (templateId: string) => void;
}

export const ChooseTemplatePage: React.FC<ChooseTemplatePageProps> = ({
  currentGroup,
  templateId,
  onSelectTemplate
}) => (
  <div className={b()}>
    <div className={b('header')}>
      <GroupItem group={currentGroup} hoveringGroup={null} isActive isDisabled />
    </div>
    <div className={b('container')}>
      {!templateId ? (
        <StoriesTemplatesContainer onSelectTemplate={onSelectTemplate} />
      ) : (
        <StoriesTemplatesItemContainer />
      )}
    </div>
  </div>
);
