import React from 'react';
import block from 'bem-cn';
import Timer from 'react-compound-timer';
import './TimerWidgetControl.scss';
import { TimerWidgetParamsType } from '@modules';

const b = block('TimerWidgetControl');

interface Props {
  params: TimerWidgetParamsType;
}

const calculateTime = (time: number) => {
  const days = Math.floor(time / (1000 * 60 * 60 * 24));
  const hours = Math.floor((time / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((time / 1000 / 60) % 60);

  return {
    days: days < 10 ? `0${days > 0 ? days : 0}` : `${days}`,
    hours: hours < 10 ? `0${hours > 0 ? hours : 0}` : `${hours}`,
    minutes: minutes < 10 ? `0${minutes > 0 ? minutes : 0}` : `${minutes}`
  };
};

export const TimerWidgetControl: React.FunctionComponent<Props> = (props) => {
  const { params } = props;

  const [time, setTime] = React.useState(calculateTime(params.time - new Date().getTime()));

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setTime(calculateTime(params.time - new Date().getTime()));
    }, 1000);
  });

  return (
    <div className={b({ color: params.color })}>
      <div className={b('text')}>{params.text}</div>
      <ul className={b('dial')}>
        <li className={b('col')}>
          <div className={b('digitRow')}>
            <div className={b('digit')}>{time.days[0]}</div>
            <div className={b('digit')}>{time.days[1]}</div>
          </div>
          <div className={b('caption')}>Day</div>
        </li>
        <li className={b('col')}>
          <div className={b('digitRow')}>
            <div className={b('digit')}>{time.hours[0]}</div>
            <div className={b('digit')}>{time.hours[1]}</div>
          </div>
          <div className={b('caption')}>Hours</div>
        </li>
        <li className={b('col')}>
          <div className={b('digitRow')}>
            <div className={b('digit')}>{time.minutes[0]}</div>
            <div className={b('digit')}>{time.minutes[1]}</div>
          </div>
          <div className={b('caption')}>Minutes</div>
        </li>
      </ul>
    </div>
  );
};
