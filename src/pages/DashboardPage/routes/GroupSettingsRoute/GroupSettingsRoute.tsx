import React from 'react';
import block from 'bem-cn';
import { Header } from '@components';
import './GroupSettingsRoute.scss';
import { ChooseAppContainer } from '../../features/appsManagerSlice/containers/ChooseAppContainer/ChooseAppContainer';
import { DashboardLayout } from '../../components/DashboardLayout/DashboardLayout';

const b = block('GroupSettingsRoute');

interface Props {}

export const GroupSettingsRoute: React.FunctionComponent<Props> = (props) => (
  <DashboardLayout>
    <Header leftNav={<ChooseAppContainer />} />
  </DashboardLayout>
);
