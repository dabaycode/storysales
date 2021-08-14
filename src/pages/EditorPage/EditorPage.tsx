import React from 'react';
import { useLocation } from 'react-router-dom';
import StoriesGroup from '../../features/editorFeature/containers/StoriesGroup/StoriesGroup';
import { EditorLayout } from './_components';

export const EditorPage = () => {
  const location = useLocation();

  console.log(new URLSearchParams(location.search).get('storyId'));

  return (
    <EditorLayout>
      <StoriesGroup />
    </EditorLayout>
  );
};
