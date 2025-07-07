import React from 'react';
import { GroupsType } from '@features';
import { useParams } from 'react-router-dom';
import { GroupTypeAlias } from '@features/groups/types';
import { useGetCurrentGroupType } from '@hooks';
import { WidgetStyleTabParentGroup } from './WidgetStyleTabParentGroup';
import { WidgetStyleTabPreviewWidget } from './WidgetStyleTabPreviewWidget';
import { WidgetStyleTabCarousel } from './WidgetStyleTabCarousel';

export const WidgetStyleTabSelector: React.FC = () => {
  const { groupId, groupType, parentGroupId } = useParams<{
    appId: string;
    groupId?: string;
    groupType: GroupTypeAlias;
    parentGroupId: string;
  }>();

  const currentGroupType = useGetCurrentGroupType({
    groupType,
    groupId,
    parentGroupId
  });

  switch (currentGroupType) {
    case GroupsType.PARENT_GROUP:
      return <WidgetStyleTabParentGroup />;
    case GroupsType.PREVIEW_WIDGET:
      return <WidgetStyleTabPreviewWidget />;
    case GroupsType.CAROUSEL:
      return <WidgetStyleTabCarousel />;
    default:
      return null;
  }
};
