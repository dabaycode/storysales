import React from 'react';
import cn from 'classnames';
import { EditorHeader, EditorSidebar } from './_components';
import './EditorLayout.scss';

const CLASS_NAME = 'EditorLayout';

type PropsType = {
  children?: Array<React.ReactNode> | React.ReactNode;
  className?: string;
};

export const EditorLayout = ({ className = '', children }: PropsType) => (
  <div className={cn(CLASS_NAME, className)}>
    <div className={cn(`${CLASS_NAME}__header`)}>
      <EditorHeader />
    </div>
    <main className={cn(`${CLASS_NAME}__main`)}>
      <div className={cn(`${CLASS_NAME}__sidebar`)}>
        <EditorSidebar />
      </div>
      <div className={cn(`${CLASS_NAME}__content`)}>{children}</div>
    </main>
  </div>
);
