import React from 'react';
import block from 'bem-cn';
import './ChooseAppContainer.scss';
import { useSelector } from 'react-redux';
import { Drop } from '@custom';
import { Icon } from '@components';
import { RootState, useAppDispatch } from '../../../../store';
import { App, appsManagerSlice, fetchGetApps } from '../../index';
import { CreateAppContainer } from '../CreateAppContainer/CreateAppContainer';

const b = block('ChooseAppContainer');

export const ChooseAppContainer: React.FunctionComponent = (props) => {
  const state = useSelector((store: RootState) => store.appManager);
  const dispatch = useAppDispatch();
  const [modalIsOpen, toggleModal] = React.useState(state.appsList.length === 0);

  React.useEffect(() => {
    if (state.appsList.length === 0) {
      dispatch(fetchGetApps());
    }
  }, [dispatch, state.appsList]);

  const handleOpenAppModal = () => toggleModal(true);

  const handleCloseAppModal = () => toggleModal(false);

  const handleSelectApp = (appId: App['id']) => () =>
    dispatch(appsManagerSlice.actions.selectApp(appId));

  return (
    <div className={b()}>
      {state.appsList.length === 0 ? (
        <button className={b('control')} onClick={handleOpenAppModal}>
          <span className={b('addIconWrapper')}>
            <Icon className={b('addIcon').toString()} name="add" variant="editor" />
          </span>
          Add new app
        </button>
      ) : (
        <Drop
          control={
            <button className={b('control')}>
              {state.appsList.find((app) => app.id === state.current)?.name}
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
            <button className={b('control')} onClick={handleOpenAppModal}>
              <span className={b('addIconWrapper')}>
                <Icon className={b('addIcon').toString()} name="add" variant="editor" />
              </span>
              Add new app
            </button>
          </div>
        </Drop>
      )}
      <CreateAppContainer isOpen={modalIsOpen} onClose={handleCloseAppModal} />
    </div>
  );
};
