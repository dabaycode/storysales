import React, { useCallback, useEffect, useMemo } from 'react';
import block from 'bem-cn';
import { useHistory, useParams } from 'react-router-dom';
import {
  StoriesTemplatesItemContainer,
  Story,
  Templates,
  templateStoriesSlice,
  useFetchTemplates
} from '@features';
import { StoriesTemplatesCatalogContainer } from '@features/storyTemplates/containers/StoriesTemplatesCatalogContainer';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import { useIsAdmin } from '@hooks';
import { getActiveStoriesFlattenedArr } from '@utils';
import './StoryTemplatesRoute.scss';

const b = block('StoryTemplatesRoute');

export const StoryTemplatesRoute: React.FC = () => {
  const { category, templateId } = useParams<{
    category: Templates.Category;
    templateId?: string;
  }>();

  const history = useHistory();
  const isAdmin = useIsAdmin();
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!category) {
      history.push(`/dashboard/templates/stories`);
    }
  }, [history, category]);

  const templateStories = useSelector((store: RootState) => store.templateStories);
  const selectedStoryLayers = templateStories.selectedStoryLayers;
  const allStoriesArr = Object.values(templateStories.stories);

  const selectedStories = useMemo(() => {
    const activeStoriesArr = getActiveStoriesFlattenedArr(templateStories.stories);

    return activeStoriesArr.filter((story) =>
      selectedStoryLayers.find((layer) => layer.id === story.layerData.layersGroupId)
    );
  }, [selectedStoryLayers, templateStories.stories]);

  const chooseStory = useCallback(
    (story: Story) => {
      if (selectedStoryLayers.find((layer) => layer.id === story.layerData.layersGroupId)) {
        dispatch(templateStoriesSlice.actions.removeSelectedStory(story.layerData.layersGroupId));
      } else {
        const selectedLayer = templateStories.stories[story.layerData.layersGroupId];

        dispatch(templateStoriesSlice.actions.addSelectedStory({ layer: selectedLayer, category }));
      }
    },
    [category, dispatch, selectedStoryLayers, templateStories.stories]
  );

  const chooseAllStories = useCallback(() => {
    if (selectedStoryLayers.length) {
      dispatch(templateStoriesSlice.actions.setSelectedStories({ layers: [], category }));
    } else if (allStoriesArr.length) {
      dispatch(
        templateStoriesSlice.actions.setSelectedStories({ layers: allStoriesArr, category })
      );
    }
  }, [allStoriesArr, category, dispatch, selectedStoryLayers.length]);

  useFetchTemplates({
    category,
    isWithStories: true,
    isOnlyActive: !isAdmin
  });

  return (
    <div className={b()}>
      {!templateId ? (
        <StoriesTemplatesCatalogContainer category={category} />
      ) : (
        <StoriesTemplatesItemContainer
          category={category}
          choosenStories={selectedStories}
          templateId={templateId}
          onChooseAllStories={chooseAllStories}
          onChooseStory={chooseStory}
        />
      )}
    </div>
  );
};
