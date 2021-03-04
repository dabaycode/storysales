import React, { useState } from 'react';
import cn from 'classnames';
import { Switch, Route, useRouteMatch } from 'react-router-dom';
import { AddAppModal } from '@components/modals/index';
import { Header, HeaderButton } from '@components/Header';
import { UserHeaderDropdown } from '@components/dropdowns';
import { AppByIdPage } from './children-routes';

const CLASS_NAME = 'AppPage';

export const AppPage = () => {
  const [addAppModal, setAddAppModal] = useState(false);
  const toggleAddAppModal = () => setAddAppModal(!addAppModal);

  const { path } = useRouteMatch();

  return (
    <div className={cn(CLASS_NAME)}>
      <Header>
        <HeaderButton iconName="plus" text="Add new app" onClick={toggleAddAppModal} />
        <div className="ml-auto">
          <UserHeaderDropdown />
        </div>
      </Header>
      <AddAppModal isOpen={addAppModal} toggle={toggleAddAppModal} />

      <Switch>
        <Route path={`${path}/:id`}>
          <AppByIdPage />
        </Route>
      </Switch>
    </div>
  );
};
