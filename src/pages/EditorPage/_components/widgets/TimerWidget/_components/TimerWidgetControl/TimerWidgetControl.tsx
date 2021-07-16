import React from 'react';
import block from 'bem-cn';
import './TimerWidgetControl.scss';
import { TimerWidgetParamsType } from '@pages';

const b = block('TimerWidgetControl');

interface Props {
  params: TimerWidgetParamsType;
}

export const TimerWidgetControl: React.FunctionComponent<Props> = (props) => {
  const { params } = props;

  const currentTime = Math.ceil(Math.abs(params.time - new Date().getTime()) / (1000 * 3600 * 24));

  console.log(new Date(currentTime));

  return (
    <div className={b({ color: params.color })}>
      <div className={b('text')}>{params.text}</div>
      <ul className={b('dial')}>
        <li className={b('col')}>
          <div className={b('digitRow')}>
            <div className={b('digit')}>1</div>
            <div className={b('digit')}>2</div>
          </div>
          <div className={b('caption')}>Day</div>
        </li>
        <li className={b('col')}>
          <div className={b('digitRow')}>
            <div className={b('digit')}>1</div>
            <div className={b('digit')}>2</div>
          </div>
          <div className={b('caption')}>Hours</div>
        </li>
        <li className={b('col')}>
          <div className={b('digitRow')}>
            <div className={b('digit')}>1</div>
            <div className={b('digit')}>2</div>
          </div>
          <div className={b('caption')}>Minutes</div>
        </li>
      </ul>
    </div>
  );
};
