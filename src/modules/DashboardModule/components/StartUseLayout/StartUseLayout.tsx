import React from 'react';
import block from 'bem-cn';
import { useParams } from 'react-router-dom';
import { AddAppPage } from '@modules';
import { DashboardStories, GroupsType, useFetchApps } from '@features';
import { RootState } from '@store';
import { useSelector } from 'react-redux';
import { StartStep } from '@modules/DashboardModule/types';
import { Header } from '@components';
import { useAuth } from '@hooks';
import { StartStepsHeader } from '../StartStepsHeader';

import './StartUseLayout.scss';

const b = block('StartUseLayout');

export const StartUseLayout: React.FC = () => {
  const { appId } = useParams<{ appId: string }>();
  const appsState = useSelector((store: RootState) => store.appManager);

  useAuth();
  useFetchApps(!appId);

  if (appsState.status !== 'loaded') {
    return (
      <div className={b({ noNav: true })}>
        <Header className={`${b('header')}`} />

        <div className={b('loadContainer')}>
          <DashboardStories isLoading type={GroupsType.GROUP} />
        </div>
      </div>
    );
  }
  return (
    <div className={b({ noNav: true })}>
      <Header
        centerNav={
          <StartStepsHeader
            availableSteps={[StartStep.APP]}
            completedSteps={[]}
            currentStep={StartStep.APP}
          />
        }
        className={`${b('header')}`}
        noSubscriptionStatus
        withLogo={false}
      />

      <section className={b('content')}>
        <AddAppPage />
      </section>
    </div>
  );
};
