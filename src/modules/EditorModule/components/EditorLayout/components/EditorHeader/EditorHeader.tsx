import React, { useState, useMemo, memo, useCallback } from 'react';
import { useHistory, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import block from 'bem-cn';
import { RootState, useAppDispatch } from '@store';
import { GroupSelector, LocaleSelector, groupsSlice, GroupsType } from '@features';
import { CustomGroupControl } from '@storysdk/react';
import { useTranslation } from 'react-i18next';
import { getStoriesFlatterArr } from '@utils';
import { PreviewSettings } from './_components/PreviewSettings';
import HeaderButton from './_components/HeaderButton/HeaderButton';

import './EditorHeader.scss';
import '@storysdk/react/dist/bundle.css';

const b = block('EditorHeader');

export const EditorHeader: React.FC = memo(() => {
  const history = useHistory();
  const { appId, groupId, type } = useParams<{
    appId: string;
    groupId: string;
    type: GroupsType;
  }>();
  const dispatch = useAppDispatch();
  const stories = useSelector((store: RootState) => store.stories.stories);
  const selectedLayersGroupId = useSelector(
    (store: RootState) => store.stories.editor.selectedLayersGroupId
  );
  const selectedStoryId = selectedLayersGroupId
    ? stories[selectedLayersGroupId].activeLayerId
    : null;
  const groups = useSelector((store: RootState) => store.groups.groups);
  const onboardings = useSelector((store: RootState) => store.onboardings.onboardings);
  const groupsList = type === GroupsType.GROUP ? groups : onboardings;
  const currentGroup = groupsList.find((group) => group.id === groupId);
  const [isPreviewOpen, setIsPreviewOpen] = useState<boolean>(false);
  const dashboardURL = useMemo(
    () => `/dashboard/${appId}/${type === GroupsType.GROUP ? 'stories' : 'onboarding'}/${groupId}`,
    [appId, groupId]
  );
  const currentLocale = useSelector((store: RootState) => store.appManager.currentLocale);
  const [isShowMockup, setIsShowMockup] = useState<boolean>(true);

  const { t } = useTranslation();

  const handleGoBack = useCallback(() => {
    history.push(dashboardURL);
  }, [dashboardURL]);

  const handleSelectGroup = useCallback(
    (newGroupId: string) => {
      history.push(`/editor/${appId}/${type}/${newGroupId}`);
      dispatch(groupsSlice.actions.select(newGroupId));
    },
    [appId]
  );

  const handleClosePreviewModal = () => {
    setIsPreviewOpen(false);
  };

  return (
    <>
      <div className={b()}>
        <div className={b('column', { left: true })}>
          <HeaderButton
            color="transparent"
            icon="back-fresh"
            iconVariant="editor"
            onClick={handleGoBack}
          >
            {t('editor.header.back')}
          </HeaderButton>
          <LocaleSelector />
        </div>
        <div className={b('column')}>
          <GroupSelector onChange={handleSelectGroup} />
        </div>
        <div className={b('column', { right: true })}>
          {Object.values(stories).length > 0 && currentGroup && (
            <>
              <CustomGroupControl
                group={{
                  id: currentGroup?.id,
                  imageUrl: currentGroup?.image,
                  title: currentGroup?.title,
                  type: currentGroup.type as any,
                  settings: currentGroup.settings,
                  // @ts-ignore
                  stories: getStoriesFlatterArr(stories)
                    .filter((item) => currentLocale && !item.storyData[currentLocale].is_hidden)
                    .sort((storyA, storyB) => (storyA.position < storyB.position ? -1 : 1))
                    .map((item) => ({
                      ...item,
                      storyData: item.widgets,
                      positionIndex: item.position
                    }))
                }}
                handleCloseModal={handleClosePreviewModal}
                handleNextGroup={() => undefined}
                handlePrevGroup={() => undefined}
                isCacheDisabled
                isFirstGroup
                isForceCloseAvailable
                isLastGroup
                isShowMockup={isShowMockup}
                isShowing={isPreviewOpen}
                isStatusBarActive
                startStoryId={selectedStoryId ?? undefined}
              >
                <HeaderButton color="primary" icon="play" onClick={() => setIsPreviewOpen(true)}>
                  {t('editor.header.preview')}
                </HeaderButton>
              </CustomGroupControl>
              <PreviewSettings
                isShowMockup={isShowMockup}
                onToggleMockup={(isShow) => setIsShowMockup(isShow)}
              />
            </>
          )}
        </div>
      </div>
    </>
  );
});
