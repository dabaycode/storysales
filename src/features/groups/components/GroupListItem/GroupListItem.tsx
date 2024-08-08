import React from 'react';
import { GroupsType, StoriesGroup } from '@features/groups/types';
import block from 'bem-cn';
import { getGroupImage } from '@features/stories';
import { useAppDispatch } from '@store';
import { AppGroupStyle, groupsSlice } from '@features';
import { GroupItem as GroupSdkItem } from '@storysdk/react';
import './GroupListItem.scss';
import { IconPencil } from '@components';
import { useIsMobile } from '@hooks';

interface GroupListItemProps {
  group: StoriesGroup;
  groupView?: AppGroupStyle;
  groupId?: string;
  hoveringGroup: string | null;
  isActive?: boolean;
  onSelect?: (groupId: string) => void;
  setHoveringGroup?: (groupId: string | null) => void;
}

const b = block('GroupListItem');

export const GroupListItem: React.FC<GroupListItemProps> = ({
  group,
  groupId,
  hoveringGroup,
  groupView = 'circle',
  isActive,
  onSelect,
  setHoveringGroup
}) => {
  const dispatch = useAppDispatch();
  const isMobile = useIsMobile();

  return (
    <div
      className={b()}
      onMouseEnter={() => setHoveringGroup && setHoveringGroup(group.id)}
      onMouseLeave={() => setHoveringGroup && setHoveringGroup(null)}
    >
      <GroupSdkItem
        groupClassName={b('groupItem').toString()}
        groupImageHeight={isMobile ? 48 : undefined}
        groupImageWidth={isMobile ? 48 : undefined}
        groupTitleSize={isMobile ? 10 : 12}
        imageUrl={getGroupImage(
          group,
          group.type,
          group.image,
          groupId ?? '',
          hoveringGroup ?? undefined
        )}
        index={0}
        isChosen={isActive}
        title={group.title}
        type={group.type as any}
        view={
          group.type === GroupsType.ONBOARDING ? AppGroupStyle.SQUARE : (groupView as AppGroupStyle)
        }
        onClick={() => onSelect && onSelect(group.id)}
      />
      <div
        className={b('editIcon', { visible: hoveringGroup === group.id, view: groupView })}
        onClick={() => {
          dispatch(groupsSlice.actions.setEditGroup(group));
        }}
        onMouseEnter={() => setHoveringGroup && setHoveringGroup(group.id)}
        onMouseLeave={() => setHoveringGroup && setHoveringGroup(null)}
      >
        <IconPencil />
      </div>
    </div>
  );
};
