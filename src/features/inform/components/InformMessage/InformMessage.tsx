import React, { useEffect, useState } from 'react';
import block from 'bem-cn';
import './InformMessage.scss';

interface Props {
  id: number;
  type: string;
  text: string;
  closeMessage(id: number): void;
}

const message = block('InformMessage');

const renderTitle = (type: string) => {
  switch (type) {
    case 'success':
      return 'Succesfully';
    case 'error':
      return 'Error';
    default:
      return type;
  }
};

export const InformMessage: React.FunctionComponent<Props> = ({ id, type, text, closeMessage }) => (
  <article className={message({ type })}>
    <a
      aria-label="Close"
      className={message('btn')}
      id="btn"
      role="button"
      tabIndex={0}
      onClick={() => closeMessage(id)}
      onKeyDown={() => closeMessage(id)}
    />

    <p className={message('title')}>{renderTitle(type)}</p>
    <p className={message('text')}>{text}</p>
  </article>
);
