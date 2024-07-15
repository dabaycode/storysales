import React, { useState } from 'react';
import block from 'bem-cn';
import './ChooseAppContainer.scss';
import Skeleton from 'react-loading-skeleton';
import { useSelector } from 'react-redux';
import { useHistory, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AppFeatures, CreateAppModal, useGetActionByAccess } from '@features';
import { Select } from '@custom';
import { IconAddPlus } from '@components';
import { RootState } from '../../../../store';

const b = block('ChooseAppContainer');

export const ChooseAppContainer: React.FC = () => {
  const history = useHistory();
  const location = useLocation();

  const state = useSelector((store: RootState) => store.appManager);

  const { t } = useTranslation();

  const [modalIsOpen, toggleModal] = useState(
    state.status === 'loaded' && state.appsList.length === 0
  );

  const onActionClick = useGetActionByAccess();

  const handleOpenAppModal = () => toggleModal(true);
  const handleCloseAppModal = () => toggleModal(false);

  const getNavigationPath = (appId: string) => {
    const path = location.pathname.split('/').filter((item) => item);

    return `/dashboard/${appId}/${path[2]}/${path.slice(3).join('/')}`;
  };

  const handleSelect = (params: { value: { id: string } }) => {
    if (params.value.id) {
      history.push(getNavigationPath(params.value.id));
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
                    id: state.current?.id || '',
                    label: state.current?.title || 'unknown'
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
                onClick={() => onActionClick(AppFeatures.CREATE_APP, handleOpenAppModal)}
                onKeyDown={() => onActionClick(AppFeatures.CREATE_APP, handleOpenAppModal)}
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
