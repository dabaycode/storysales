import React from 'react';
import block from 'bem-cn';
import { useSelector } from 'react-redux';
import { RootState } from '@store';
import SimpleBar from 'simplebar-react';
import { useParams } from 'react-router-dom';
import { GroupsType, useFetchApps, useSelectApp } from '@features';
import { useAuth } from '@hooks';
import WidgetSettingsFactory from '../../../../features/stories/containers/SettingsPanel/WidgetSettingsFactory';
import { EditorHeader, EditorSidebar } from './components';

import 'simplebar-react/dist/simplebar.min.css';
import './EditorLayout.scss';

const b = block('EditorLayout');

export const EditorLayout: React.FC = ({ children }) => {
  const isPickerOpen = useSelector((store: RootState) => store.stories.editor.isPickerOpen);
  const storyId = useSelector((store: RootState) => store.stories.editor.selectedStoryId);

  const { appId } = useParams<{ appId: string }>();

  useAuth();
  useSelectApp(appId);
  useFetchApps();

  return (
    <div className={b()}>
      <div className={b('header')}>
        <EditorHeader />
      </div>
      <main className={b('main', { noStories: !storyId })}>
        <div className={b('sidebar', { noStories: !storyId })}>
          <EditorSidebar />
        </div>

        <div className={b('content')}>{children}</div>

        {storyId && (
          <SimpleBar
            className={b('settingsContainer', {
              pickerOpen: isPickerOpen,
              noStories: !storyId
            })}
            scrollableNodeProps={{ className: b('settingsContentWrapper') }}
          >
            <div className={b('settings')}>
              <WidgetSettingsFactory />
            </div>
          </SimpleBar>
        )}
      </main>
    </div>
  );
};
