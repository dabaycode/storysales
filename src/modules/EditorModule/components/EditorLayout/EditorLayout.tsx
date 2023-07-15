import React from 'react';
import block from 'bem-cn';
import { useSelector } from 'react-redux';
import { RootState } from '@store';
import SimpleBar from 'simplebar-react';
import { useParams } from 'react-router-dom';
import { useFetchApps, useSelectApp, SettingsFactory, GroupsType, Templates } from '@features';
import { useFetchGroups } from '@features/groups/hooks';
import { useCurrentStoriesType } from '@features/stories/hooks';
import { useAuth } from '@hooks';
import { StoryEditorProvider } from './StoryEditorContext';
import { EditorHeader, EditorSidebar } from './components';
import 'simplebar-react/dist/simplebar.min.css';
import './EditorLayout.scss';

const b = block('EditorLayout');

export const EditorLayout: React.FC = ({ children }) => {
  const { appId, type, category } = useParams<{
    appId?: string;
    type?: GroupsType;
    category?: Templates.Category;
  }>();

  const currentStoriesType = useCurrentStoriesType(type ?? GroupsType.GROUP);

  const isPickerOpen = useSelector(
    (store: RootState) => store[currentStoriesType].editor.isPickerOpen
  );

  const storyId = useSelector(
    (store: RootState) => store[currentStoriesType].editor.selectedLayersGroupId
  );

  useAuth();
  useFetchApps();
  useSelectApp(appId);
  useFetchGroups({
    appId,
    type,
    templateCategory: category
  });

  return (
    <StoryEditorProvider>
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
                <SettingsFactory />
              </div>
            </SimpleBar>
          )}
        </main>
      </div>
    </StoryEditorProvider>
  );
};
