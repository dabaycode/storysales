import React from 'react';
import { useNavigate } from 'react-router-dom';
import block from 'bem-cn';
import { Icon } from '@components';
import './HeaderBackButton.scss';

const b = block('HeaderBackButton');

interface HeaderBackButtonProps {
  link?: string;
}

export const HeaderBackButton: React.FC<HeaderBackButtonProps> = ({ link }) => {
  const navigate = useNavigate();

  return (
    <button
      className={b()}
      onClick={() => {
        link ? navigate(link) : navigate(-1);
      }}
    >
      <Icon className={b('icon').toString()} name="back-fresh" variant="editor" />
    </button>
  );
};
