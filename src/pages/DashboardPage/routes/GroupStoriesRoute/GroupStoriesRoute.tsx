import React from 'react';
import block from 'bem-cn';
import { Header } from '@components';
import './GroupStoriesRoute.scss';
import { ChooseAppContainer } from '../../features/appsManagerSlice/containers/ChooseAppContainer/ChooseAppContainer';
import { DashboardLayout } from '../../components/DashboardLayout/DashboardLayout';

const b = block('GroupStoriesRoute');

interface Props {}

export const GroupStoriesRoute: React.FunctionComponent<Props> = (props) => (
  <DashboardLayout>
    <Header leftNav={<ChooseAppContainer />} />
  </DashboardLayout>
);
