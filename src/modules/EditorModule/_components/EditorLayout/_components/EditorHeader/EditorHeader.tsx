import React from 'react';
import { useHistory, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import block from 'bem-cn';
import { RootState, useAppDispatch } from '@store';
import { fetchGetStories, fetchSaveStories, GroupSelector } from '@features';
import HeaderButton from './_components/HeaderButton/HeaderButton';
import './EditorHeader.scss';

const b = block('EditorHeader');

export const EditorHeader = () => {
  const history = useHistory();
  const { appId, groupId } = useParams<{ appId: string; groupId: string }>();
  const dispatch = useAppDispatch();
  const state = useSelector((store: RootState) => store.stories);

  const handleGoBack = () => {
    const dashboardURL = `/dashboard/${appId}/stories/${groupId}`;

    if (state.savingStatus === 'saved') {
      history.push(dashboardURL);
      return;
    }

    // eslint-disable-next-line no-restricted-globals,no-alert
    if (confirm('Save your changes?')) {
      handleSave();
      history.push(dashboardURL);
      return;
    }

    history.push(dashboardURL);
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

  return (
    <div className={b()}>
      <div className={b('column', { left: true })}>
        <HeaderButton color="primary" icon="back" iconVariant="editor" onClick={handleGoBack}>
          Back
        </HeaderButton>
        {/* TODO: Включить, когда потребуется локализация */}
        {/* <HeaderButton color="primary" icon="ru" iconVariant="flag"> */}
        {/*  Russian */}
        {/* </HeaderButton> */}
      </div>
      <div className={b('column')}>
        <GroupSelector onChange={handleSelectGroup} />
      </div>
      <div className={b('column', { right: true })}>
        {/* <HeaderButton color="primary" onClick={handleCancel}> */}
        {/*  Cancel */}
        {/* </HeaderButton> */}
        <HeaderButton
          color="accent"
          disabled={['saving', 'saved'].includes(state.savingStatus)}
          icon="save"
          iconVariant="icons"
          onClick={handleSave}
        >
          Save
        </HeaderButton>
      </div>
    </div>
  );
};
