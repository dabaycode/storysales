import React from 'react';
import { Route, Switch } from 'react-router-dom';
import StoriesGroup from '../../features/editorFeature/containers/StoriesGroup/StoriesGroup';
import { EditorLayout } from './_components';

export const EditorModule: React.FC = () => (
  <Switch>
    <Route exact path="/editor/:appId/:groupId/:storyId">
      <EditorLayout>
        <StoriesGroup />
      </EditorLayout>
    </Route>
  </Switch>
);
