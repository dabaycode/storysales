import React from 'react';
import block from 'bem-cn';
import './DashboardLayout.scss';
import { useSelector } from 'react-redux';
import { Header } from '@components';
import { AppHeaderNav } from '../AppHeaderNav/AppHeaderNav';
import { ChooseAppContainer } from '../../../../features/appsManagerSlice/containers/ChooseAppContainer/ChooseAppContainer';
import { RootState } from '../../../../store';

const b = block('DashboardLayout');

interface Props {}

export const DashboardLayout: React.FunctionComponent<Props> = (props) => {
  const { children } = props;
  const appsState = useSelector((store: RootState) => store.appManager);

  return (
    <div className={b()}>
      <Header
        centerNav={appsState.current ? <AppHeaderNav appId={appsState.current} /> : undefined}
        leftNav={<ChooseAppContainer />}
      />
      {children}
    </div>
  );
};
