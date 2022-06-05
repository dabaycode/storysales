import React from 'react';
import block from 'bem-cn';
import { useSelector } from 'react-redux';
import { RootState } from '@store';
import SimpleBar from 'simplebar-react';
import { useParams } from 'react-router-dom';
import { useFetchApps, useSelectApp } from '@features';
import { useAuth } from '@hooks';
import WidgetSettingsFactory from '../../../../features/stories/containers/SettingsPanel/WidgetSettingsFactory';
import { EditorHeader, EditorSidebar } from './_components';

import 'simplebar-react/dist/simplebar.min.css';
import './EditorLayout.scss';

const b = block('EditorLayout');

export const EditorLayout: React.FC = ({ children }) => {
  const isPickerOpen = useSelector((store: RootState) => store.stories.editor.isPickerOpen);
  const state = useSelector((store: RootState) => store.stories);
  const stories = state.stories;
  const story = state.stories[state.editor.selectedStory];
  const { appId } = useParams<{ appId: string }>();

  useAuth();
  useSelectApp(appId);
  useFetchApps();

  return (
    <div className={b()}>
      <div className={b('header')}>
        <EditorHeader />
      </div>
      <main className={b('main', { noStories: !Object.keys(stories).length || !story })}>
        <div className={b('sidebar', { noStories: !Object.keys(stories).length || !story })}>
          <EditorSidebar />
        </div>

        <div className={b('content')}>{children}</div>

        {story && (
          <SimpleBar
            className={b('settingsContainer', {
              pickerOpen: isPickerOpen,
              noStories: !Object.keys(stories).length || !story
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
