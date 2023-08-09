import { Story } from '@features';
import { RootState } from '@store';
import { useSelector } from 'react-redux';

export const useGetStory = (storyId?: string): Story | null => {
  const stories = useSelector((store: RootState) => store.stories.stories);
  const selectedLayersGroupId = useSelector(
    (store: RootState) => store.stories.editor.selectedLayersGroupId
  );

  if (!storyId) return null;

  const selectedLayer = selectedLayersGroupId
    ? stories[selectedLayersGroupId].layers[storyId]
    : null;

  return selectedLayer;
};
