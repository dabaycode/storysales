import React from 'react';
import block from 'bem-cn';
import './DashboardLayout.scss';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Header } from '@components';
import { AppHeaderNav } from '../AppHeaderNav/AppHeaderNav';
import { ChooseAppContainer } from '../../../../features/appsManagerSlice/containers/ChooseAppContainer/ChooseAppContainer';
import { RootState } from '../../../../store';

const b = block('DashboardLayout');

interface Props {}

export const DashboardLayout: React.FunctionComponent<Props> = (props) => {
  const { children } = props;
  const { appId } = useParams<{ appId: string }>();
  const appsState = useSelector((store: RootState) => store.appManager);

  return (
    <div className={b()}>
      <Header
        centerNav={appId ? <AppHeaderNav appId={appId} /> : undefined}
        leftNav={<ChooseAppContainer />}
      />
      {children}
    </div>
  );
};
