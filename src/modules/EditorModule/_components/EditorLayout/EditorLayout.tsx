import React, { useEffect } from 'react';
import block from 'bem-cn';
import { useSelector } from 'react-redux';
import { RootState } from '@store';
import SimpleBar from 'simplebar-react';
import WidgetSettingsFactory from '../../../../features/stories/containers/SettingsPanel/WidgetSettingsFactory';
import { EditorHeader, EditorSidebar } from './_components';

import 'simplebar-react/dist/simplebar.min.css';
import './EditorLayout.scss';

const b = block('EditorLayout');

export const EditorLayout: React.FC = ({ children }) => {
  const isPickerOpen = useSelector((store: RootState) => store.stories.editor.isPickerOpen);
  const stories = useSelector((store: RootState) => store.stories.stories);

  return (
    <div className={b()}>
      <div className={b('header')}>
        <EditorHeader />
      </div>
      <main className={b('main', { noStories: !Object.keys(stories).length })}>
        <div className={b('sidebar', { noStories: !Object.keys(stories).length })}>
          <EditorSidebar />
        </div>

        <div className={b('content')}>{children}</div>

        <SimpleBar
          className={b('settingsContainer', {
            pickerOpen: isPickerOpen,
            noStories: !Object.keys(stories).length
          })}
          scrollableNodeProps={{ className: b('settingsContentWrapper') }}
        >
          <div className={b('settings')}>
            <WidgetSettingsFactory />
          </div>
        </SimpleBar>
      </main>
    </div>
  );
};
