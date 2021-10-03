import React from 'react';
import { Route, Switch } from 'react-router-dom';
import { EditorStories } from '@features';
import { EditorLayout } from './_components';

export const EditorModule: React.FC = () => (
  <Switch>
    <Route exact path="/editor/:appId/:groupId">
      <EditorLayout>
        <EditorStories />
      </EditorLayout>
    </Route>
  </Switch>
);
