import React from 'react';
import block from 'bem-cn';
import { Header } from '@components';
import './AppRoute.scss';
import { ChooseAppContainer } from '../../features/appsManagerSlice/containers/ChooseAppContainer/ChooseAppContainer';
import { DashboardLayout } from '../../components/DashboardLayout/DashboardLayout';
import { AppHeaderNav } from '../../components/AppHeaderNav/AppHeaderNav';
import { GroupsLine } from '../../features/groupSlice/containers/GroupsLine/GroupsLine';

const b = block('AppRoute');

interface Props {}

export const AppRoute: React.FunctionComponent<Props> = (props) => (
  <div className={b()}>
    <GroupsLine />
  </div>
);
