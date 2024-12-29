import React from 'react';
import block from 'bem-cn';
import './AnalyticsIndicator.scss';

interface AnalyticsIndicatorProps {
  title: string;
  value: number;
}

const b = block('AnalyticsIndicator');

export const AnalyticsIndicator: React.FC<AnalyticsIndicatorProps> = ({ title, value }) => (
  <div className={b()}>
    <div className={b('title')}>{title}</div>
    <div className={b('value')}>{value}</div>
  </div>
);
