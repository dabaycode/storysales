import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { AppStoriesRoute } from './pages/AppStoriesRoute/AppStoriesRoute';
import { AppSettingsRoute } from './pages/AppSettingsRoute/AppSettingsRoute';
import { AppAnalyticsRoute } from './pages/AppAnalyticsRoute/AppAnalyticsRoute';
import { DashboardLayout } from './components/DashboardLayout';
import { AppOnboardingRoute } from './pages/AppOnboardingRoute';
import { StoryTemplatesRoute } from './pages/StoryTemplatesRoute';
import { StartUseLayout } from './components';
import { AppBillingRoute } from './pages/AppBillingRoute';
import { AppIntegrationsRoute } from './pages/AppIntegrationsRoute';

export const DashboardModule: React.FC = () => (
  <Routes>
    <Route path="/dashboard" element={<StartUseLayout />} />
    <Route path="/dashboard/:appId/templates/:category?" element={<DashboardLayout isNoRedirect><StoryTemplatesRoute /></DashboardLayout>} />
    <Route path="/dashboard/:appId/templates/:category/:templateId" element={<DashboardLayout isNoRedirect><StoryTemplatesRoute /></DashboardLayout>} />
    <Route path="/dashboard/:appId/highlights/:parentGroupId/:groupId" element={<DashboardLayout><AppStoriesRoute /></DashboardLayout>} />
    <Route path="/dashboard/:appId/carousel/:groupId" element={<DashboardLayout><AppStoriesRoute /></DashboardLayout>} />
    <Route path="/dashboard/:appId/popvideo/:groupId" element={<DashboardLayout><AppStoriesRoute /></DashboardLayout>} />
    <Route path="/dashboard/:appId/highlights/:parentGroupId" element={<DashboardLayout><AppStoriesRoute /></DashboardLayout>} />
    <Route path="/dashboard/:appId/highlights" element={<DashboardLayout><AppStoriesRoute /></DashboardLayout>} />
    <Route path="/dashboard/:appId" element={<DashboardLayout><AppStoriesRoute /></DashboardLayout>} />
    <Route path="/dashboard/:appId/onboarding" element={<DashboardLayout><AppOnboardingRoute /></DashboardLayout>} />
    <Route path="/dashboard/:appId/onboarding/:groupId" element={<DashboardLayout><AppOnboardingRoute /></DashboardLayout>} />
    <Route path="/dashboard/:appId/analytics" element={<DashboardLayout><AppAnalyticsRoute /></DashboardLayout>} />
    <Route path="/dashboard/:appId/integrations" element={<DashboardLayout><AppIntegrationsRoute /></DashboardLayout>} />
    <Route path="/dashboard/:appId/billing" element={<DashboardLayout><AppBillingRoute /></DashboardLayout>} />
    <Route path="/dashboard/:appId/analytics/:groupId/:tab" element={<DashboardLayout><AppAnalyticsRoute /></DashboardLayout>} />
    <Route path="/dashboard/:appId/settings/:tab?" element={<DashboardLayout><AppSettingsRoute /></DashboardLayout>} />
  </Routes>
);
