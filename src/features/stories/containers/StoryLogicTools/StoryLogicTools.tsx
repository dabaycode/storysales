import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import { SettingsBox } from '@modules';
import { useTranslation } from 'react-i18next';
import block from 'bem-cn';
import { AnswerTypesMap, InteractiveWidgets } from '@features/stories/consts';
import {
  SettingsCollapse,
  SettingsLayerSelect,
  SettingsScoreAnswers,
  SettingsSelect,
  SettingsStoriesPreview
} from '@features/stories/editorSettings';
import {
  fetchCreateStory,
  fetchUpdateGroup,
  fetchUpdateOnboarding,
  GroupsType,
  LayerWidgetObjectType,
  ScoreType,
  storiesSlice
} from '@features';
import { useParams } from 'react-router-dom';
import { getInitStoryParams } from '@utils';
import { StoryLogicEmptyMessage } from './_components/StoryLogicEmptyMessage';

import './StoryLogicTools.scss';

const b = block('StoryLogicTools');

export const StoryLogicTools: React.FC = () => {
  const dispatch = useAppDispatch();
  const { appId, groupId, type } = useParams<{
    groupId: string;
    appId: string;
    type: GroupsType;
  }>();
  const stories = useSelector((store: RootState) => store.stories.stories);
  const storiesArr = Object.values(stories).sort((storyA, storyB) =>
    storyA.position < storyB.position ? -1 : 1
  );
  const activeStories = storiesArr.map((story) => story.layers[story.activeLayerId]);
  const groups = useSelector((store: RootState) => store.groups.groups);
  const onboardings = useSelector((store: RootState) => store.onboardings.onboardings);
  const groupList = type === GroupsType.GROUP ? groups : onboardings;
  const currentGroup = groupList.find((group) => group.id === groupId);

  const defaultChoosenStoies = currentGroup?.settings?.scoreResultStories
    ? storiesArr.filter((layersGroup) => {
      const layers = Object.values(layersGroup.layers);
      return layers.some((layer) =>
        currentGroup?.settings?.scoreResultStories?.includes(layer.id)
      );
    })
    : null;

  let defaultChoosenStory = null;

  if (defaultChoosenStoies && defaultChoosenStoies.length > 0) {
    defaultChoosenStory = defaultChoosenStoies[0].activeLayerId;
  }

  const handleCreateStory = () => {
    dispatch(
      fetchCreateStory({
        appId,
        groupId,
        story: getInitStoryParams(Object.keys(stories).length)
      })
    );
  };

  const interactiveWidgets = storiesArr.reduce((acc, story) => {
    const layerWidgets = Object.values(story.layers)
      .map((layer) =>
        layer.widgets.map((widget) => ({ ...widget, storyId: layer.id, layersGroupId: story.id }))
      )
      .flat();

    const widgets = layerWidgets.filter((widget) =>
      InteractiveWidgets.includes(widget.content.type)
    );

    if (widgets.length > 0) {
      return { ...acc, [story.id]: widgets };
    }

    return acc;
  }, {});

  const { t } = useTranslation();

  const [selectedStoryId, setSelectedStoryId] = useState<string | null>(defaultChoosenStory);

  const [scoreType, setScoreType] = useState<ScoreType>(
    currentGroup?.settings?.scoreType ?? ScoreType.NUMBERS
  );

  const [selectedLayerIds, setSelectedLayerIds] = useState<string[]>(
    currentGroup?.settings?.scoreResultStories ?? []
  );
  const storyWidgets = Object.values(interactiveWidgets) as LayerWidgetObjectType[][];

  const calculatePoints = (widgets: LayerWidgetObjectType[]): number =>
    widgets.reduce(
      (acc, widget) =>
        // @ts-ignore
        (widget.content.params.answers ?? []).reduce(
          // @ts-ignore
          (pointsAcc, answer) => pointsAcc + +answer.score.points,
          acc
        ),
      0
    );

  useEffect(() => {
    if (
      currentGroup &&
      (currentGroup.settings?.scoreType !== scoreType ||
        JSON.stringify(currentGroup.settings?.scoreResultStories) !==
        JSON.stringify(selectedLayerIds))
    ) {
      const params = {
        appId,
        groupId,
        active: true,
        title: currentGroup.title,
        startTime: currentGroup.startDate,
        endTime: currentGroup.endDate,
        noNotification: true,
        settings: {
          ...currentGroup.settings,
          scoreType,
          scoreResultStories: selectedLayerIds
        }
      };
      if (type === GroupsType.ONBOARDING) {
        dispatch(fetchUpdateOnboarding(params));
      } else if (type === GroupsType.GROUP) {
        dispatch(fetchUpdateGroup(params));
      }
    }
  }, [type, scoreType, selectedLayerIds]);

  const handleStoryChoose = (id: string) => {
    setSelectedStoryId(id);
    setSelectedLayerIds([]);
  };

  const layersGroupId = activeStories.find((story) => story.id === selectedStoryId)?.layerData
    .layersGroupId;
  const layers = layersGroupId ? stories[layersGroupId].layers : {};
  const layersToSelect = Object.values(layers).map((layer, index) => ({
    title: `${t('editor.layer')} #${index + 1}`,
    value: layer.id,
    score: layer.layerData.score
  }));

  const handleChangeLayerScore = (layerId: string, value: string) => {
    if (!layersGroupId) {
      return;
    }

    const storyChanged = {
      ...stories[layersGroupId].layers[layerId],
      layerData: {
        ...stories[layersGroupId].layers[layerId].layerData,
        score: {
          letter:
            scoreType === ScoreType.LETTERS
              ? value
              : stories[layersGroupId].layers[layerId].layerData.score.letter,
          points:
            scoreType === ScoreType.NUMBERS
              ? +value
              : stories[layersGroupId].layers[layerId].layerData.score.points
        }
      }
    };
    dispatch(storiesSlice.actions.updateStory(storyChanged));
  };
  const handleChangeLayers = (layerId: string) => {
    if (selectedLayerIds?.includes(layerId)) {
      setSelectedLayerIds(selectedLayerIds.filter((id) => id !== layerId));
    } else {
      setSelectedLayerIds([...(selectedLayerIds ?? []), layerId]);
    }
  };

  return (
    <SettingsBox withToggle>
      {storyWidgets.length > 0 ? (
        <>
          <SettingsBox.Group title={t('editor.logic.chooseTypeScore')}>
            <SettingsSelect
              options={[
                { title: t('editor.logic.numbersType'), value: ScoreType.NUMBERS },
                { title: t('editor.logic.lettersType'), value: ScoreType.LETTERS }
              ]}
              value={scoreType}
              onChange={(value) => setScoreType(value)}
            />
          </SettingsBox.Group>

          {storyWidgets.map((widgets, index) => (
            <SettingsCollapse
              isOpenByDefault
              key={`collapseLogic-${index}`}
              subtitle={
                scoreType === ScoreType.NUMBERS
                  ? `${t('editor.logic.maxScore')} ${calculatePoints(widgets)}`
                  : undefined
              }
              title={`${t('editor.story')} ${index + 1}`}
            >
              {widgets.map((widget) => (
                <SettingsScoreAnswers
                  // @ts-ignore
                  answers={widget.content.params.answers ?? []}
                  key={`score-${widget.id}`}
                  // @ts-ignore
                  leftChildType={AnswerTypesMap[widget.content.type]}
                  // @ts-ignore
                  storyId={widget.storyId}
                  type={scoreType}
                  widget={widget}
                />
              ))}
            </SettingsCollapse>
          ))}

          <SettingsBox.Title>{t('editor.logic.showResult')}</SettingsBox.Title>
          <SettingsBox.Group title={t('editor.logic.chooseStory')}>
            <SettingsStoriesPreview
              currentStoryId={selectedStoryId || undefined}
              stories={activeStories}
              onClick={handleStoryChoose}
              onCreateStory={handleCreateStory}
            />
          </SettingsBox.Group>

          {selectedStoryId && (
            <SettingsBox.Group>
              <SettingsLayerSelect
                currentLayerIds={selectedLayerIds ?? []}
                layers={layersToSelect}
                type={scoreType}
                onChangeLayer={handleChangeLayers}
                onChangeScore={handleChangeLayerScore}
              />
            </SettingsBox.Group>
          )}
        </>
      ) : (
        <StoryLogicEmptyMessage />
      )}
    </SettingsBox>
  );
};
