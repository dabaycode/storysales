import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { AccountSettingsRoute } from './pages/AccountSettingsRoute/AccountSettingsRoute';
import { AccountModuleLayout } from './_components/AccountModuleLayout/AccountModuleLayout';

export * from './pages/AccountSettingsRoute/components';

export const AccountModule: React.FC = () => (
  <Routes>
    <Route path="/account/:tab" element={<AccountModuleLayout><AccountSettingsRoute /></AccountModuleLayout>} />
  </Routes>
);
