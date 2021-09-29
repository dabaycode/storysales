import React, { useEffect } from 'react';
import block from 'bem-cn';
import './ChooseAppContainer.scss';
import { useSelector } from 'react-redux';
import { useHistory, useParams } from 'react-router-dom';
import { Select } from '@custom';
import { Icon } from '@components';
import { RootState, useAppDispatch } from '../../../../store';
import { appsManagerSlice, fetchGetApps } from '../../index';
import { CreateAppContainer } from '../CreateAppContainer/CreateAppContainer';

const b = block('ChooseAppContainer');

export const ChooseAppContainer: React.FunctionComponent = () => {
  const history = useHistory();
  const { appId } = useParams<{ appId: string }>();

  const state = useSelector((store: RootState) => store.appManager);
  const dispatch = useAppDispatch();

  const [modalIsOpen, toggleModal] = React.useState(
    state.status === 'loaded' && state.appsList.length === 0
  );

  React.useEffect(() => {
    if (state.status === 'idle') dispatch(fetchGetApps());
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
        sdkToken: state.appsList.find((app) => app.id === appId)?.sdkToken as string,
        iosAppId: state.appsList.find((app) => app.id === appId)?.iosAppId as string,
        androidAppId: state.appsList.find((app) => app.id === appId)?.androidAppId as string,
        settingAndroid: state.appsList.find((app) => app.id === appId)?.settingAndroid,
        settingIos: state.appsList.find((app) => app.id === appId)?.settingIos,
        share: state.appsList.find((app) => app.id === appId)?.share
      })
    );
    history.push(`/dashboard/${params.value.id}/stories`);
  };

  return (
    <div className={b()}>
      {state.appsList.length !== 0 && (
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
      )}
      <button className={b('control')} onClick={handleOpenAppModal}>
        <span className={b('addIconWrapper')}>
          <Icon className={b('addIcon').toString()} name="add" variant="editor" />
        </span>
        Add new app
      </button>
      <CreateAppContainer isOpen={modalIsOpen} onClose={handleCloseAppModal} />
    </div>
  );
};
