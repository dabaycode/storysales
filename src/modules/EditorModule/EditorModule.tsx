import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { EditorStories } from '@features';
import { EditorLayout } from './components';

export const EditorModule: React.FC = () => (
  <Routes>
    <Route path="/templateEditor/:type/:category/:templateId" element={<EditorLayout><EditorStories /></EditorLayout>} />
    <Route path="/editor/:appId/highlights/:parentGroupId/:groupId" element={<EditorLayout><EditorStories /></EditorLayout>} />
    <Route path="/editor/:appId/carousel/:groupId" element={<EditorLayout><EditorStories /></EditorLayout>} />
    <Route path="/editor/:appId/popvideo/:groupId" element={<EditorLayout><EditorStories /></EditorLayout>} />
    <Route path="/editor/:appId/highlights/:parentGroupId" element={<EditorLayout><EditorStories /></EditorLayout>} />
    <Route path="/editor/:appId/onboarding/:groupId" element={<EditorLayout><EditorStories /></EditorLayout>} />
    {/* Fallback route for legacy URLs */}
    <Route path="/editor/:appId/:type/:groupId" element={<EditorLayout><EditorStories /></EditorLayout>} />
  </Routes>
);
