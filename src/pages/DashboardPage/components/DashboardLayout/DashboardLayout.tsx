import React from 'react';
import block from 'bem-cn';
import './DashboardLayout.scss';
import { Header } from '@components';
import { AppHeaderNav } from '../AppHeaderNav/AppHeaderNav';
import { ChooseAppContainer } from '../../features/appsManagerSlice/containers/ChooseAppContainer/ChooseAppContainer';

const b = block('DashboardLayout');

interface Props {}

export const DashboardLayout: React.FunctionComponent<Props> = (props) => {
  const { children } = props;

  return (
    <div className={b()}>
      <Header centerNav={<AppHeaderNav appId="123" />} leftNav={<ChooseAppContainer />} />
      {children}
    </div>
  );
};
