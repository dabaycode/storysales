import React from 'react';
import block from 'bem-cn';
import WidgetSettingsFactory from '../../../../features/stories/containers/WidgetSettingsFactory/WidgetSettingsFactory';
import { EditorHeader, EditorSidebar } from './_components';
import './EditorLayout.scss';

const b = block('EditorLayout');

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
        <WidgetSettingsFactory />
      </div>
    </main>
  </div>
);
