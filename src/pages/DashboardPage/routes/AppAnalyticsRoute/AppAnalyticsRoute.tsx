import React from 'react';
import block from 'bem-cn';
import { Header } from '@components';
import './AppAnalyticsRoute.scss';
import { ChooseAppContainer } from '../../../../features/appsManagerSlice/containers/ChooseAppContainer/ChooseAppContainer';
import { DashboardLayout } from '../../components/DashboardLayout/DashboardLayout';

const b = block('AppAnalyticsRoute');

interface Props {}

export const AppAnalyticsRoute: React.FunctionComponent<Props> = (props) => (
  <div className={b()}>analytics</div>
);
