import React from 'react';
import block from 'bem-cn';
import './AnalyticsIndicator.scss';
import Skeleton from 'react-loading-skeleton';

interface AnalyticsIndicatorProps {
  title: string;
  value: number;
  isLoading?: boolean;
}

const b = block('AnalyticsIndicator');

export const AnalyticsIndicator: React.FC<AnalyticsIndicatorProps> = ({
  title,
  value,
  isLoading
}) => (
  <div className={b()}>
    <div className={b('title')}>{title}</div>
    {isLoading ? <Skeleton height={32} width={100} /> : <div className={b('value')}>{value}</div>}
  </div>
);
