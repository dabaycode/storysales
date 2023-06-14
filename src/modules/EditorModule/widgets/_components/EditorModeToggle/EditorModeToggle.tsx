import React from 'react';
import block from 'bem-cn';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import { EditorMode, GroupsType, storiesSlice } from '@features';
import { useTranslation } from 'react-i18next';
import './EditorModeToggle.scss';
import { useParams } from 'react-router-dom';
import { useCurrentStoriesSlice } from '@features/stories/hooks';

const b = block('EditorModeToggle');

export const EditorModeToggle: React.FC = () => {
  const editorMode = useSelector((store: RootState) => store.stories.editor.editorMode);
  const dispatch = useAppDispatch();
  const { t } = useTranslation();

  const { type } = useParams<{
    type: GroupsType;
  }>();
  const currentStoriesSlice = useCurrentStoriesSlice(type);

  const handleChangeMode = (mode: EditorMode) => {
    dispatch(currentStoriesSlice.actions.setEditorMode(mode));
  };

  return (
    <div className={b()}>
      <button
        className={b('btn', { active: editorMode === EditorMode.DESIGN })}
        onClick={() => handleChangeMode(EditorMode.DESIGN)}
      >
        {t('editor.design')}
      </button>
      <button
        className={b('btn', { active: editorMode === EditorMode.LOGIC })}
        onClick={() => handleChangeMode(EditorMode.LOGIC)}
      >
        {t('editor.logics')}
      </button>
    </div>
  );
};
