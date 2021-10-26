import React from 'react';
import block from 'bem-cn';
import cn from 'classnames';
import { EditorHeader, EditorSidebar } from './_components';
import './EditorLayout.scss';
import { EditorSettings } from './_components/EditorSettings/EditorSettings';

const b = block('EditorLayout');

const CLASS_NAME = 'EditorLayout';

export const EditorLayout: React.FC = ({ children }) => (
  <div className={b()}>
    <div className={b('header')}>
      <EditorHeader />
    </div>
    <main className={b('main')}>
      <div className={b('sidebar')}>
        <EditorSidebar />
      </div>
      <div className={b('content')}>{children}</div>
      <div className={b('settings')}>
        <EditorSettings />
      </div>
    </main>
  </div>
);
