import React from 'react';
import { Route, Switch } from 'react-router-dom';
import { EditorStories } from '@features';
import { EditorLayout } from './components';

export const EditorModule: React.FC = () => (
  <Switch>
    <Route exact path="/templateEditor/:type/:category/:templateId">
      <EditorLayout>
        <EditorStories />
      </EditorLayout>
    </Route>
    <Route exact path="/editor/:appId/highlights/:parentGroupId/:groupId">
      <EditorLayout>
        <EditorStories />
      </EditorLayout>
    </Route>
    <Route exact path="/editor/:appId/carousel/:groupId">
      <EditorLayout>
        <EditorStories />
      </EditorLayout>
    </Route>
    <Route exact path="/editor/:appId/popvideo/:groupId">
      <EditorLayout>
        <EditorStories />
      </EditorLayout>
    </Route>
    <Route exact path="/editor/:appId/highlights/:parentGroupId">
      <EditorLayout>
        <EditorStories />
      </EditorLayout>
    </Route>
    <Route exact path="/editor/:appId/onboarding/:groupId">
      <EditorLayout>
        <EditorStories />
      </EditorLayout>
    </Route>
    {/* Fallback route for legacy URLs */}
    <Route exact path="/editor/:appId/:type/:groupId">
      <EditorLayout>
        <EditorStories />
      </EditorLayout>
    </Route>
  </Switch>
);
