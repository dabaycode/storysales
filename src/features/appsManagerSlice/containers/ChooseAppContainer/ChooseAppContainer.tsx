import React, { useEffect } from 'react';
import block from 'bem-cn';
import './ChooseAppContainer.scss';
import Skeleton from 'react-loading-skeleton';
import { useSelector } from 'react-redux';
import { useHistory, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Select } from '@custom';
import { Icon, IconAddPlus } from '@components';
import { RootState, useAppDispatch } from '../../../../store';
import { appsManagerSlice, fetchGetApps, fetchGetLocales } from '../../index';
import { CreateAppContainer } from '../CreateAppContainer/CreateAppContainer';

const b = block('ChooseAppContainer');

export const ChooseAppContainer: React.FunctionComponent = () => {
  const history = useHistory();
  const { appId } = useParams<{ appId: string }>();

  const state = useSelector((store: RootState) => store.appManager);
  const dispatch = useAppDispatch();

  const { t } = useTranslation();

  const [modalIsOpen, toggleModal] = React.useState(
    state.status === 'loaded' && state.appsList.length === 0
  );

  React.useEffect(() => {
    if (state.status === 'idle') {
      dispatch(fetchGetLocales()).then(() => {
        dispatch(fetchGetApps());
      });
    }

    if (
      state.status === 'loaded' &&
      !state.appsList.find((app) => app.id === appId) &&
      state.appsList[0]
    ) {
      history.push(`/dashboard/${state.appsList[0].id}/stories`);
    }
  }, [appId, dispatch, history, state.appsList, state.status]);

  const handleOpenAppModal = () => toggleModal(true);

  const handleCloseAppModal = () => toggleModal(false);

  const handleSelect = (params: any) => {
    dispatch(
      appsManagerSlice.actions.selectApp({
        id: params.value.id as string,
        name: params.value.label as string,
        sdkToken: state.appsList.find((app) => app.id === params.value.id)?.sdkToken as string,
        iosAppId: state.appsList.find((app) => app.id === params.value.id)?.iosAppId as string,
        androidAppId: state.appsList.find((app) => app.id === params.value.id)
          ?.androidAppId as string,
        settings: state.appsList.find((app) => app.id === params.value.id)?.settings,
        settingAndroid: state.appsList.find((app) => app.id === params.value.id)?.settingAndroid,
        settingIos: state.appsList.find((app) => app.id === params.value.id)?.settingIos,
        share: state.appsList.find((app) => app.id === params.value.id)?.share,
        appLocalization: state.appsList.find((app) => app.id === params.value.id)?.appLocalization
      })
    );
    history.push(`/dashboard/${params.value.id}/stories`);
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
                    label: app.name as string
                  }))}
                  selected={{
                    id: appId || 'unknown',
                    label: state.appsList.find((app) => app.id === appId)?.name || 'unknown'
                  }}
                  withArrow
                  onChange={handleSelect}
                />
              </div>
            )}

            <div className={b('item')}>
              <button className={b('control')} onClick={handleOpenAppModal}>
                <span className={b('addIconWrapper')}>
                  <IconAddPlus className={b('addIcon').toString()} />
                </span>
                {t('dashboard.header.addNewApp')}
              </button>
            </div>
          </>
        )}
      </div>

      <CreateAppContainer isOpen={modalIsOpen} onClose={handleCloseAppModal} />
    </>
  );
};
