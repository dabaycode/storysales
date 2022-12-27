import React from 'react';
import Skeleton from 'react-loading-skeleton';
import block from 'bem-cn';

import '../GroupsLine.scss';

const b = block('GroupsLine');

interface GroupsLineLoadItemProps {
  isSquared?: boolean;
}

export const GroupsLineLoadItem: React.FC<GroupsLineLoadItemProps> = ({ isSquared = false }) => (
  <div className={b('groupItem', { noHover: true })}>
    <span className={b('addGroup', { noBackground: true })}>
      <Skeleton height={64} style={{ borderRadius: isSquared ? 12 : '50%' }} width={64} />
    </span>
    <div className={b('groupTitle')}>
      <Skeleton height={18} width={82} />
    </div>
  </div>
);
