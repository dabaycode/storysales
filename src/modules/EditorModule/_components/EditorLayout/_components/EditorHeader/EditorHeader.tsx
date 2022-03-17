import React, { useState, useMemo, useEffect } from 'react';
import { useHistory, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import block from 'bem-cn';
import { RootState, useAppDispatch } from '@store';
import { fetchGetStories, fetchSaveStories, GroupSelector, LocaleSelector } from '@features';
import { CustomGroupControl } from '@storysdk/react';
import HeaderButton from './_components/HeaderButton/HeaderButton';
import SaveChangesModal from './_components/SaveChangesModal/SaveChangesModal';
import './EditorHeader.scss';
import '@storysdk/react/dist/bundle.css';

const b = block('EditorHeader');

export const EditorHeader = () => {
  const history = useHistory();
  const { appId, groupId } = useParams<{ appId: string; groupId: string }>();
  const dispatch = useAppDispatch();
  const state = useSelector((store: RootState) => store.stories);
  const groups = useSelector((store: RootState) => store.groupsList.groups);
  const currentGroup = groups.find((group) => group.id === groupId);
  const [isSaveOpen, setIsSaveOpen] = useState<boolean>(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState<boolean>(false);
  const dashboardURL = useMemo(() => `/dashboard/${appId}/stories/${groupId}`, [appId, groupId]);

  const handleGoBack = () => {
    if (state.savingStatus === 'saved') {
      history.push(dashboardURL);
    } else {
      setIsSaveOpen(true);
    }
  };

  const handleSaveChanges = () => {
    setIsSaveOpen(false);
    handleSave();
    history.push(dashboardURL);
  };

  const handlRejectChanges = () => {
    setIsSaveOpen(false);
    history.push(dashboardURL);
  };

  const handleCloseSaveModal = () => {
    setIsSaveOpen(false);
  };

  const handleSelectGroup = (newGroupId: string) => {
    history.push(`/editor/${appId}/${newGroupId}`);
  };

  const handleCancel = () => {
    dispatch(fetchGetStories({ appId, groupId }));
  };

  const handleSave = () => {
    dispatch(fetchSaveStories({ appId, groupId, stories: Object.values(state.stories) }));
  };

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
            Back
          </HeaderButton>
          <LocaleSelector onChange={() => {}} />
          {/* TODO: Включить, когда потребуется локализация */}
          {/* <HeaderButton color="primary" icon="ru" iconVariant="flag"> */}
          {/*  Russian */}
          {/* </HeaderButton> */}
        </div>
        <div className={b('column')}>
          <GroupSelector onChange={handleSelectGroup} />
        </div>
        <div className={b('column', { right: true })}>
          {Object.values(state.stories).length && currentGroup ? (
            <CustomGroupControl
              group={{
                id: currentGroup?.id,
                imageUrl: currentGroup?.image,
                title: currentGroup?.title,
                // @ts-ignore
                stories: Object.values(state.stories)
                  .sort((storyA, storyB) => (storyA.position < storyB.position ? -1 : 1))
                  .map((item) => ({
                    ...item,
                    storyData: item.widgets,
                    positionIndex: item.position
                  }))
              }}
              handleCloseModal={handleClosePreviewModal}
              handleNextGroup={() => {}}
              handlePrevGroup={() => {}}
              isFirstGroup
              isLastGroup
              isShowing={isPreviewOpen}
            >
              <HeaderButton color="primary" icon="play" onClick={() => setIsPreviewOpen(true)}>
                Preview
              </HeaderButton>
            </CustomGroupControl>
          ) : null}

          <HeaderButton
            color="accent"
            disabled={['saving', 'saved'].includes(state.savingStatus)}
            icon="save-fresh"
            iconVariant="icons"
            onClick={handleSave}
          >
            Save
          </HeaderButton>
        </div>
      </div>
      <SaveChangesModal
        handlRejectChanges={handlRejectChanges}
        handleSaveChanges={handleSaveChanges}
        isOpen={isSaveOpen}
        onClose={handleCloseSaveModal}
      />
    </>
  );
};
