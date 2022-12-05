import React, { useState, useMemo, memo, useCallback } from 'react';
import { useHistory, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import block from 'bem-cn';
import { RootState, useAppDispatch } from '@store';
import { GroupSelector, LocaleSelector, groupsSlice } from '@features';
import { CustomGroupControl } from '@storysdk/react';
import { useTranslation } from 'react-i18next';
import HeaderButton from './_components/HeaderButton/HeaderButton';

import './EditorHeader.scss';
import '@storysdk/react/dist/bundle.css';

const b = block('EditorHeader');

export const EditorHeader = memo(() => {
  const history = useHistory();
  const { appId, groupId } = useParams<{ appId: string; groupId: string }>();
  const dispatch = useAppDispatch();
  const stories = useSelector((store: RootState) => store.stories.stories);
  const selectedStoryId = useSelector((store: RootState) => store.stories.editor.selectedStoryId);
  const groups = useSelector((store: RootState) => store.groups.groups);
  const currentGroup = groups.find((group) => group.id === groupId);
  const [isPreviewOpen, setIsPreviewOpen] = useState<boolean>(false);
  const dashboardURL = useMemo(() => `/dashboard/${appId}/stories/${groupId}`, [appId, groupId]);
  const currentLocale = useSelector((store: RootState) => store.appManager.currentLocale);

  const { t } = useTranslation();

  const handleGoBack = useCallback(() => {
    history.push(dashboardURL);
  }, [dashboardURL]);

  const handleSelectGroup = useCallback(
    (newGroupId: string) => {
      history.push(`/editor/${appId}/${newGroupId}`);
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
          {Object.values(stories).length && currentGroup ? (
            <CustomGroupControl
              group={{
                id: currentGroup?.id,
                imageUrl: currentGroup?.image,
                title: currentGroup?.title,
                // @ts-ignore
                stories: Object.values(stories)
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
              isFirstGroup
              isLastGroup
              isShowing={isPreviewOpen}
              startStoryId={selectedStoryId ?? undefined}
            >
              <HeaderButton color="primary" icon="play" onClick={() => setIsPreviewOpen(true)}>
                {t('editor.header.preview')}
              </HeaderButton>
            </CustomGroupControl>
          ) : null}
        </div>
      </div>
    </>
  );
});
