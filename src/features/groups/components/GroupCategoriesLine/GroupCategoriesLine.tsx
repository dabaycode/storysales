import React from 'react';
import block from 'bem-cn';
import { GroupsType, StoriesGroup } from '@features';
import { useTranslation } from 'react-i18next';
import { FreshButton } from '@components/_fresh';
import { IconCarousel, IconHighlights, IconPopVideo } from '@components';
import { GroupCategoriesLineLoadItem } from './_components/GroupCategoriesLineLoadItem';
import './GroupCategoriesLine.scss';

const b = block('GroupCategoriesLine');

interface GroupCategoriesLineProps {
  groups: StoriesGroup[];
  loadStatus: string;
  selectedGroupId?: string;
  onAddWidget?: () => void;
  onSelect: (group: StoriesGroup) => void;
}

export const GroupCategoriesLine: React.FC<GroupCategoriesLineProps> = ({
  groups,
  selectedGroupId,
  loadStatus,
  onAddWidget,
  onSelect
}) => {
  const { t } = useTranslation();

  const handleGroupSelect = (group: StoriesGroup) => {
    onSelect(group);
  };

  const getGroupIcon = (group: StoriesGroup) => {
    if (group.type === GroupsType.PARENT_GROUP) {
      return (
        <IconHighlights className={b('icon', { strokeBlack: group.id !== selectedGroupId })} />
      );
    }
    if (group.type === GroupsType.PREVIEW_WIDGET) {
      return <IconPopVideo className={b('icon', { fillWhite: group.id === selectedGroupId })} />;
    }
    return <IconCarousel className={b('icon', { fillWhite: group.id === selectedGroupId })} />;
  };

  if (loadStatus === 'pending') {
    return (
      <div className={b()}>
        <div className={b('content')}>
          {Array.from(Array(3)).map((_, index) => (
            <GroupCategoriesLineLoadItem key={`groupCategoryLoad-${index}`} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={b()}>
      <div className={b('content')}>
        {groups.map((group) => (
          <FreshButton
            className={b('groupSelectButton')}
            color={group.id === selectedGroupId ? 'pink' : 'transparent-grey-light'}
            key={group.id}
            leftIcon={getGroupIcon(group)}
            size="sm"
            text={group.title}
            onClick={() => handleGroupSelect(group)}
          />
        ))}
        {onAddWidget && (
          <FreshButton
            className={b('groupSelectButton')}
            color="transparent-grey-light"
            size="sm"
            text={t('dashboard.groups.addWidget')}
            onClick={onAddWidget}
          />
        )}
      </div>
    </div>
  );
};
