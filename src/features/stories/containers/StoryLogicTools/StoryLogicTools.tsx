import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import { SettingsBox } from '@modules';
import { useTranslation } from 'react-i18next';
import block from 'bem-cn';
import { AnswerTypesMap, InteractiveWidgets } from '@features/stories/consts';
import {
  SettingsCollapse,
  SettingsScoreAnswers,
  SettingsSelect,
  SettingsStoriesPreview
} from '@features/stories/editorSettings';
import { WidgetObjectType } from '@storysdk/react';
import {
  fetchCreateStory,
  fetchUpdateGroup,
  fetchUpdateOnboarding,
  GroupsType,
  ScoreType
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

  const handleCreateStory = () => {
    dispatch(
      fetchCreateStory({
        appId,
        groupId,
        story: getInitStoryParams(Object.values(stories).length)
      })
    );
  };

  const groupList = type === GroupsType.GROUP ? groups : onboardings;
  const currentGroup = groupList.find((group) => group.id === groupId);

  const interactiveWidgets = storiesArr.reduce((acc, story) => {
    const layerWidgets = Object.values(story.layers)
      .map((layer) => layer.widgets)
      .flat();

    const widgets = layerWidgets.filter((widget: WidgetObjectType) =>
      InteractiveWidgets.includes(widget.content.type)
    );

    if (widgets.length > 0) {
      return { ...acc, [story.id]: widgets };
    }

    return acc;
  }, {});

  const { t } = useTranslation();

  const [scoreType, setScoreType] = useState<ScoreType>(
    currentGroup?.settings?.scoreType ?? ScoreType.NUMBERS
  );

  const storyWidgets = Object.values(interactiveWidgets) as WidgetObjectType[][];

  const calculatePoints = (widgets: WidgetObjectType[]): number =>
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
    if (currentGroup && currentGroup.settings?.scoreType !== scoreType) {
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
          scoreType
        }
      };
      if (type === GroupsType.ONBOARDING) {
        dispatch(fetchUpdateOnboarding(params));
      } else if (type === GroupsType.GROUP) {
        dispatch(fetchUpdateGroup(params));
      }
    }
  }, [type, scoreType]);

  const handleStoryChoose = (id: string) => { };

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
                  type={scoreType}
                  widget={widget}
                />
              ))}
            </SettingsCollapse>
          ))}

          <SettingsBox.Title>{t('editor.logic.showResult')}</SettingsBox.Title>
          <SettingsBox.Group title={t('editor.logic.chooseStory')}>
            <SettingsStoriesPreview
              stories={activeStories}
              onClick={handleStoryChoose}
              onCreateStory={handleCreateStory}
            />
          </SettingsBox.Group>
        </>
      ) : (
        <StoryLogicEmptyMessage />
      )}
    </SettingsBox>
  );
};
