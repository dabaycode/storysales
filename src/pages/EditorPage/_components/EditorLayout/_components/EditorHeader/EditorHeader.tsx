import React from 'react';
import cn from 'classnames';
import { HeaderButton } from '@components';
import './EditorHeader.scss';

const CLASS_NAME = 'EditorHeader';

export const EditorHeader = () => (
  <div className={cn(CLASS_NAME)}>
    <div className="header-actions">
      <HeaderButton href="/dashboard" iconName="chevron-left" tag="a" text="Back" />
      <HeaderButton iconName="ru" iconVariant="flag" text="Russian" />
    </div>
    <div className="header-actions">
      <HeaderButton avatar="http://placehold.it/24x24" text="Group 1" />
    </div>
    <div className="header-actions">
      <HeaderButton text="Cancel" />
      <HeaderButton color="primary" iconName="save" text="Save" />
    </div>
  </div>
);
