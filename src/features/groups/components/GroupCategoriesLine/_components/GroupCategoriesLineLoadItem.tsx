import React from 'react';
import Skeleton from 'react-loading-skeleton';
import block from 'bem-cn';
import '../GroupCategoriesLine.scss';

const b = block('GroupCategoriesLine');

export const GroupCategoriesLineLoadItem: React.FC = () => (
  <div className={b('groupSelectButton', { skeleton: true })}>
    <Skeleton height={46} style={{ borderRadius: 12 }} width={120} />
  </div>
);
