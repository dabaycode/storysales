import React, { useEffect } from 'react';
import block from 'bem-cn';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import SimpleBar from 'simplebar-react';
import { FontsContainer } from '@features/fonts';
import { useParams } from 'react-router-dom';
import { appsManagerSlice, fetchGetApps, fetchGetLocales } from '@features';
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
  const dispatch = useAppDispatch();
  const { appId } = useParams<{ appId: string }>();

  const appsState = useSelector((store: RootState) => store.appManager);

  useEffect(() => {
    if (appsState.status === 'idle') {
      dispatch(fetchGetLocales()).then(() => {
        dispatch(fetchGetApps());
      });
    }
  }, [dispatch, appsState.status]);

  useEffect(() => {
    if (!appsState.name && appsState.status === 'loaded') {
      dispatch(
        appsManagerSlice.actions.selectApp({
          id: appId,
          name: appsState.appsList.find((app) => app.id === appId)?.name,
          sdkToken: appsState.appsList.find((app) => app.id === appId)?.sdkToken,
          iosAppId: appsState.appsList.find((app) => app.id === appId)?.iosAppId as string,
          androidAppId: appsState.appsList.find((app) => app.id === appId)?.androidAppId as string,
          settings: appsState.appsList.find((app) => app.id === appId)?.settings,
          settingAndroid: appsState.appsList.find((app) => app.id === appId)?.settingAndroid,
          settingIos: appsState.appsList.find((app) => app.id === appId)?.settingIos,
          share: appsState.appsList.find((app) => app.id === appId)?.share,
          appLocalization: appsState.appsList.find((app) => app.id === appId)?.appLocalization
        })
      );
    }
  }, [appsState, dispatch, appId]);

  return (
    <div className={b()}>
      <FontsContainer />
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
