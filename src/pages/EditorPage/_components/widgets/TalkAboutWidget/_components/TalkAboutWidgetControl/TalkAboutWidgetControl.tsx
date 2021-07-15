import React from 'react';
import block from 'bem-cn';
import './TalkAboutWidgetControl.scss';
import { TalkAboutWidgetParamsType } from '../../_types';

const b = block('TalkAboutWidgetControl');

interface Props {
  params: TalkAboutWidgetParamsType;
}

export const TalkAboutWidgetControl: React.FunctionComponent<Props> = (props) => {
  const { params } = props;

  return (
    <div className={b({ color: params.color })}>
      <div className={b('text')}>{params.text}</div>
      <input className={b('input')} placeholder="Enter text..." type="text" />
    </div>
  );
};
