import React, { FC } from 'react';
import block from 'bem-cn';
import { GroupViewItem } from '..';

import './GroupViewContainer.scss';

const b = block('GroupViewContainer');

type GroupViewContainerProps = {
  isActive?: boolean;
  className?: string;
  type: 'circle' | 'square' | 'bigSquare' | 'rectangle' | string;
  handleSelect: () => void;
  items?: {
    image: string;
    title: string;
  }[];
};

export const GroupViewContainer: FC<GroupViewContainerProps> = ({
  type,
  isActive,
  className,
  handleSelect,
  items
}) => {
  const itemsToRender = items || [
    {
      image: '/images/group1.jpg',
      title: 'New York'
    }
  ];

  return (
    <div
      className={`${b({ active: isActive })} ${className || ''}`}
      role="button"
      tabIndex={0}
      onClick={handleSelect}
      onKeyDown={handleSelect}
    >
      {itemsToRender.map((item, index) => (
        <GroupViewItem
          image={item.image}
          isActive
          key={`group-item-${index}`}
          title={item.title}
          type={type}
        />
      ))}
    </div>
  );
};
