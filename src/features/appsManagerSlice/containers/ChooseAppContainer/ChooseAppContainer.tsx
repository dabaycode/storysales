import React, { useState } from 'react';
import block from 'bem-cn';
import './ChooseAppContainer.scss';
import Skeleton from 'react-loading-skeleton';
import { useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { CreateAppModal } from '@features';
import { Select } from '@custom';
import { IconAddPlus } from '@components';
import { RootState, useAppDispatch } from '../../../../store';
import { appsManagerSlice } from '../../index';

const b = block('ChooseAppContainer');

export const ChooseAppContainer: React.FC = () => {
  const history = useHistory();
  const state = useSelector((store: RootState) => store.appManager);
  const dispatch = useAppDispatch();

  const { t } = useTranslation();

  const [modalIsOpen, toggleModal] = useState(
    state.status === 'loaded' && state.appsList.length === 0
  );

  const handleOpenAppModal = () => toggleModal(true);
  const handleCloseAppModal = () => toggleModal(false);

  const handleSelect = (params: any) => {
    const currentApp = state.appsList.find((app) => app.id === params.value.id);

    if (currentApp) {
      dispatch(
        appsManagerSlice.actions.selectApp({
          id: params.value.id as string,
          title: params.value.label as string,
          sdkToken: currentApp?.sdkToken as string,
          iosAppId: currentApp?.iosAppId as string,
          androidAppId: currentApp?.androidAppId as string,
          settings: currentApp?.settings,
          settingAndroid: currentApp?.settingAndroid,
          settingIos: currentApp?.settingIos,
          share: currentApp?.share,
          appLocalization: currentApp?.appLocalization,
          status: currentApp?.status,
          ownerId: currentApp?.ownerId,
          collaboratorRole: currentApp?.collaboratorRole,
          plan: currentApp?.plan,
          priceId: currentApp?.priceId,
          userSubscriptionStatus: currentApp?.userSubscriptionStatus
        })
      );

      history.push(`/dashboard/${currentApp.id}/stories`);
    }
  };

  return (
    <>
      <div className={b()}>
        {state.status === 'pending' ? (
          <div className={b('item')}>
            <Skeleton height={20} width={152} />
          </div>
        ) : (
          <>
            {state.appsList.length !== 0 && (
              <div className={b('item')}>
                <Select
                  buttonClassName={b('select').toString()}
                  fieldName="app"
                  options={state.appsList.map((app) => ({
                    id: app.id,
                    label: app.title as string
                  }))}
                  selected={{
                    id: state.current?.id || 'unknown',
                    label:
                      state.appsList.find((app) => app.id === state.current?.id)?.title || 'unknown'
                  }}
                  withArrow
                  onChange={handleSelect}
                />
              </div>
            )}

            <div className={b('item')}>
              <div
                className={b('control')}
                role="button"
                tabIndex={0}
                onClick={handleOpenAppModal}
                onKeyDown={handleOpenAppModal}
              >
                <span className={b('addIconWrapper')}>
                  <IconAddPlus className={b('addIcon').toString()} />
                </span>
                {t('dashboard.header.addNewApp')}
              </div>
            </div>
          </>
        )}
      </div>

      {modalIsOpen && <CreateAppModal isOpen onClose={handleCloseAppModal} />}
    </>
  );
};
