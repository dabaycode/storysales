import React from 'react';
import block from 'bem-cn';
import { Header } from '@components';
import './AppSettingsRoute.scss';
import { ChooseAppContainer } from '../../../../features/appsManagerSlice/containers/ChooseAppContainer/ChooseAppContainer';
import { DashboardLayout } from '../../components/DashboardLayout/DashboardLayout';

const b = block('AppSettingsRoute');

interface Props {}

export const AppSettingsRoute: React.FunctionComponent<Props> = (props) => (
  <div className={b()}>settings</div>
);
