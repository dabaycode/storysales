import React from 'react';
import { useHistory, useParams } from 'react-router-dom';
import block from 'bem-cn';
import { GroupSelector } from '@features';
import { Icon } from '@components';
import HeaderButton from './_components/HeaderButton/HeaderButton';
import './EditorHeader.scss';

const b = block('EditorHeader');

export const EditorHeader = () => {
  const history = useHistory();
  const { appId, groupId } = useParams<{ appId: string; groupId: string }>();

  const handleGoBack = () => {
    history.push(`/dashboard/${appId}/stories/${groupId}`);
  };

  const handleSelectGroup = (newGroupId: string) => {
    history.push(`/editor/${appId}/${newGroupId}/null`);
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
        <HeaderButton color="primary">Cancel</HeaderButton>
        <HeaderButton color="accent" icon="save" iconVariant="icons">
          Save
        </HeaderButton>
      </div>
    </div>
  );
};
