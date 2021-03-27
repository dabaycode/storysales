import React from 'react';
import { Stories, StoriesCard } from '@components';
import { EditorLayout } from './_components';

const StoriesCardText = () => <StoriesCard editor="editor" variant="text" />;

const storiesItems = [
  { id: '1', component: StoriesCard },
  { id: '3', component: StoriesCardText }
];

export const EditorPage = () => (
  <EditorLayout>
    <Stories editor items={storiesItems} view="tale" />
  </EditorLayout>
);
