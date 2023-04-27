import React from 'react';
import { useHistory } from 'react-router-dom';
import block from 'bem-cn';
import { Icon } from '@components';
import './HeaderBackButton.scss';

const b = block('HeaderBackButton');

export const HeaderBackButton: React.FC = () => {
  const history = useHistory();

  return (
    <button
      className={b()}
      onClick={() => {
        history.goBack();
      }}
    >
      <Icon className={b('icon').toString()} name="back-fresh" variant="editor" />
    </button>
  );
};
