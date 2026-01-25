import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { SharingRoute } from './pages';

export const SharingModule: React.FC = () => (
  <Routes>
    <Route path="/share/:shortId" element={<SharingRoute />} />
  </Routes>
);
