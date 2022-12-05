import React, { useState, useMemo, useEffect, memo, useCallback } from 'react';
import { useHistory, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import block from 'bem-cn';
import { RootState, useAppDispatch } from '@store';
import {
  storiesSlice,
  GroupSelector,
  LocaleSelector,
  fetchSaveStories,
  Story,
  groupsSlice
} from '@features';
import { API } from '@services';
import { CustomGroupControl } from '@storysdk/react';
import { useTranslation } from 'react-i18next';
import { asyncForEach } from '@utils';
import { getTextWidgetLayout } from '../../../../utils/index';
import HeaderButton from './_components/HeaderButton/HeaderButton';
import SaveChangesModal from './_components/SaveChangesModal/SaveChangesModal';

import './EditorHeader.scss';
import '@storysdk/react/dist/bundle.css';

const b = block('EditorHeader');

export const EditorHeader = memo(() => {
  const history = useHistory();
  const { appId, groupId } = useParams<{ appId: string; groupId: string }>();
  const dispatch = useAppDispatch();
  const fontsState = useSelector((store: RootState) => store.fonts);
  const stories = useSelector((store: RootState) => store.stories.stories);
  const selectedStoryId = useSelector((store: RootState) => store.stories.editor.selectedStoryId);
  const storiesSavingStatus = useSelector((store: RootState) => store.stories.storiesSavingStatus);
  const readyToSave = useSelector((store: RootState) => store.stories.readyToSave);
  const savingStatus = useSelector((store: RootState) => store.stories.savingStatus);
  const changedStoriesList = useSelector((store: RootState) => store.stories.editor.changedStories);
  const groups = useSelector((store: RootState) => store.groups.groups);
  const currentGroup = groups.find((group) => group.id === groupId);
  const [isSaveOpen, setIsSaveOpen] = useState<boolean>(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState<boolean>(false);
  const dashboardURL = useMemo(() => `/dashboard/${appId}/stories/${groupId}`, [appId, groupId]);
  const currentLocale = useSelector((store: RootState) => store.appManager.currentLocale);

  const changedStories = useMemo(
    () =>
      Object.values(stories).filter((story: Story) =>
        changedStoriesList.some((id) => id === story.id)
      ),
    [changedStoriesList, stories]
  );
  const [redirectToDashboard, setRedirectToDashboard] = useState(false);

  const { t } = useTranslation();

  const handleGoBack = useCallback(() => {
    if (savingStatus === 'saved') {
      history.push(dashboardURL);
    } else {
      setIsSaveOpen(true);
    }
  }, [savingStatus, dashboardURL]);

  const handlRejectChanges = () => {
    setIsSaveOpen(false);
    history.push(dashboardURL);
  };

  const handleCloseSaveModal = () => {
    setIsSaveOpen(false);
  };

  const handleSelectGroup = useCallback(
    (newGroupId: string) => {
      history.push(`/editor/${appId}/${newGroupId}`);
      dispatch(groupsSlice.actions.select(newGroupId));
    },
    [appId]
  );

  const preSave = () => {
    dispatch(storiesSlice.actions.setSavingStatus('saving'));
    dispatch(storiesSlice.actions.setStoriesSavingStatus('saving'));
    const storiesArr = changedStories;
    let currentStoryIndex = 0;

    asyncForEach(storiesArr, async (story: Story) => {
      currentStoryIndex += 1;
      if (story.widgets.length) {
        const widgetsCount = story.widgets.length;
        let currentWidgetIndex = 0;

        await asyncForEach(story.widgets, async (widget: any) => {
          currentWidgetIndex += 1;

          if (
            widget.content.type === 'text' ||
            widget.content.type === 'click_me' ||
            widget.content.type === 'swipe_up' ||
            widget.content.type === 'ellipse' ||
            widget.content.type === 'rectangle'
          ) {
            const layoutData = getTextWidgetLayout(
              widget.content.type,
              widget.position,
              widget.content.params,
              fontsState.fonts
            );

            const { data } = await API.stories.html2img({ js: '', ...layoutData });

            if (data && !data.error) {
              dispatch(
                storiesSlice.actions.updateStoryWidget({
                  widgetId: widget.id,
                  widget: {
                    ...widget,
                    content: {
                      ...widget.content,
                      widgetImage: data.data
                    }
                  }
                })
              );
            }
          }

          if (currentWidgetIndex === widgetsCount && currentStoryIndex === storiesArr.length) {
            dispatch(storiesSlice.actions.setReadyToSave(true));
          }
        });
      } else {
        dispatch(storiesSlice.actions.setReadyToSave(true));
      }
    });
  };

  const handleSave = () => {
    preSave();
  };

  const handleSaveChanges = (saveStatus: string) => {
    setIsSaveOpen(false);

    if (saveStatus === 'notsaved') {
      handleSave();
    }

    setRedirectToDashboard(true);
  };

  const handleClosePreviewModal = () => {
    setIsPreviewOpen(false);
  };

  useEffect(() => {
    if (readyToSave) {
      dispatch(
        fetchSaveStories({
          appId,
          groupId,
          stories: changedStories
        })
      );

      if (redirectToDashboard) {
        history.push(dashboardURL);
      }
    }
  }, [appId, groupId, readyToSave, stories, changedStories, redirectToDashboard]);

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

          <HeaderButton
            color="accent"
            disabled={
              ['saving', 'saved'].includes(savingStatus) || ['saving'].includes(storiesSavingStatus)
            }
            icon="save-fresh"
            iconVariant="icons"
            onClick={handleSave}
          >
            {storiesSavingStatus === 'saving' ? t('form.saving') : t('form.save')}
          </HeaderButton>
        </div>
      </div>
      <SaveChangesModal
        handlRejectChanges={handlRejectChanges}
        handleSaveChanges={() => handleSaveChanges(savingStatus)}
        isOpen={isSaveOpen}
        onClose={handleCloseSaveModal}
      />
    </>
  );
});
