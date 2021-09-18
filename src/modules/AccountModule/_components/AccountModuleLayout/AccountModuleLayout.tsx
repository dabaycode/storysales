import './AccountModuleLayout.scss';

import React from 'react';
import block from 'bem-cn';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Header } from '@components';
import { RootState } from '../../../../store';

const b = block('AccountModuleLayout');

interface Props {}

export const AccountModuleLayout: React.FunctionComponent<Props> = (props) => {
  const { children } = props;
  const { appId } = useParams<{ appId: string }>();
  const appsState = useSelector((store: RootState) => store.appManager);

  return (
    <div className={b()}>
      <Header className={`${b('header')}`} leftNav={<></>} />
      <section className={b('content')}>{children}</section>
    </div>
  );
};
