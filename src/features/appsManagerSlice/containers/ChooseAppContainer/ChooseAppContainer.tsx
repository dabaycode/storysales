import React from 'react';
import block from 'bem-cn';
import './ChooseAppContainer.scss';
import { useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import { Select } from '@custom';
import { Icon } from '@components';
import { RootState, useAppDispatch } from '../../../../store';
import { appsManagerSlice, fetchGetApps } from '../../index';
import { CreateAppContainer } from '../CreateAppContainer/CreateAppContainer';

const b = block('ChooseAppContainer');

export const ChooseAppContainer: React.FunctionComponent = (props) => {
  const state = useSelector((store: RootState) => store.appManager);
  const history = useHistory();
  const dispatch = useAppDispatch();
  const [modalIsOpen, toggleModal] = React.useState(state.appsList.length === 0);

  React.useEffect(() => {
    dispatch(fetchGetApps());
  }, [dispatch, state.appsList.length]);

  const handleOpenAppModal = () => toggleModal(true);

  const handleCloseAppModal = () => toggleModal(false);

  const handleSelect = (params: any) => {
    dispatch(appsManagerSlice.actions.selectApp(params.value.id));
    history.push(`/dashboard/${params.value.id}/stories`);
  };

  return (
    <div className={b()}>
      {state.appsList.length !== 0 && (
        <Select
          buttonClassName={b('select').toString()}
          fieldName="app"
          options={state.appsList.map((app) => ({ id: app.id, label: app.name }))}
          selected={{
            id: state.current || 'unknown',
            label: state.appsList.find((app) => app.id === state.current)?.name || 'unknown'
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
