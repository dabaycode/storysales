import React from 'react';
import block from 'bem-cn';
import './TalkAboutWidgetControl.scss';
import { Logo } from '@components';
import { TalkAboutWidgetParamsType } from '../../_types';

const b = block('TalkAboutWidgetControl');

interface Props {
  params: TalkAboutWidgetParamsType;
}

export const TalkAboutWidgetControl: React.FunctionComponent<Props> = (props) => {
  const { params } = props;

  return (
    <div className={b({ color: params.color })}>
      <picture className={b('imageWrapper')}>
        {params.image ? (
          <img alt="" className={b('image')} src={params.image} />
        ) : (
          <Logo className={b('image')} />
        )}
      </picture>
      <div className={b('text')}>{params.text}</div>
      <input className={b('input')} placeholder="Enter text..." type="text" />
    </div>
  );
};
