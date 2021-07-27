import React from 'react';
import block from 'bem-cn';
import './ChooseAppContainer.scss';
import { useSelector } from 'react-redux';
import { Drop } from '@custom';
import { Icon } from '@components';
import { RootState, useAppDispatch } from '../../../../../../redux/store';
import { AppShort, appsManagerSlice } from '../../index';
import { CreateAppContainer } from '../CreateAppContainer/CreateAppContainer';

const b = block('ChooseAppContainer');

export const ChooseAppContainer: React.FunctionComponent = (props) => {
  const [modalIsOpen, toggleModal] = React.useState(false);

  const state = useSelector((store: RootState) => store.appManager);
  const dispatch = useAppDispatch();

  const handleOpenAppModal = () => toggleModal(true);

  const handleCloseAppModal = () => toggleModal(false);

  const handleSelectApp = (appId: AppShort['id']) => () => {
    dispatch(appsManagerSlice.actions.selectApp(appId));
  };

  if (state.appsList.length === 0) {
    return (
      <div className={b()}>
        <button className={b('control')} onClick={handleOpenAppModal}>
          <span className={b('addIconWrapper')}>
            <Icon className={b('addIcon').toString()} name="add" variant="editor" />
          </span>
          Add new app
        </button>
        <CreateAppContainer isOpen={modalIsOpen} onClose={handleCloseAppModal} />
      </div>
    );
  }

  return (
    <Drop
      control={
        <button className={b('control')}>
          {state.appsList.find((app) => app.id === state.appsListCurrent)?.name}
          <Icon className={b('chevronIcon').toString()} name="chevron" />
        </button>
      }
    >
      <div className={b('list')}>
        {state.appsList.map((app) => (
          <button className={b('item')} key={app.id} onClick={handleSelectApp(app.id)}>
            {app.name}
          </button>
        ))}
      </div>
    </Drop>
  );
};
