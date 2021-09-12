import React from 'react';
import { useHistory } from 'react-router-dom';
import block from 'bem-cn';
import { Icon } from '@components';
import HeaderButton from './_components/HeaderButton/HeaderButton';
import './EditorHeader.scss';

const b = block('EditorHeader');

export const EditorHeader = () => {
  const history = useHistory();

  const handleGoBack = () => {
    history.push('/dashboard');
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
        <button className={b('group')}>
          <span className={b('group-title')}>
            <img alt="" className={b('group-img')} src="https://loremflickr.com/28/28" />
            <span className={b('group-text')}>Group 1</span>
          </span>
          <Icon
            className={b('group-chevron').toString()}
            color="white"
            name="chevron-down"
            variant="editor"
          />
        </button>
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
