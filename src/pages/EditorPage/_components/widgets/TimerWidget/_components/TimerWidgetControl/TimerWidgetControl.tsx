import React from 'react';
import block from 'bem-cn';
import './TimerWidgetControl.scss';

const b = block('TimerWidgetControl');

interface Props {}

const TimerWidgetControl: React.FunctionComponent<Props> = (props) => {
  const {} = props;

  return <div className={b()}>...</div>;
};
