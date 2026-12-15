import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { SmoothScrollProvider } from './components/layout/SmoothScrollProvider';
import { AppLayout } from './components/layout/AppLayout';
import { HomePage } from './pages/HomePage';
import { ExplorePage } from './pages/ExplorePage';
import { DestinationDetailPage } from './pages/DestinationDetailPage';
import { PlanTripPage } from './pages/PlanTripPage';
import { ItineraryPage } from './pages/ItineraryPage';
import { SavedTripsPage } from './pages/SavedTripsPage';
import { ExperiencesPage } from './pages/ExperiencesPage';
import { ExperienceDetailPage } from './pages/ExperienceDetailPage';
import { ListBusinessPage } from './pages/ListBusinessPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { ProfilePage } from './pages/ProfilePage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { NotFoundPage } from './pages/NotFoundPage';

// Auth Protection
import { ProtectedRoute } from './components/auth/ProtectedRoute';

// Admin Components
import { AdminRoute } from './components/admin/AdminRoute';
import { AdminLayout } from './components/admin/AdminLayout';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminDestinationsListPage } from './pages/admin/AdminDestinationsListPage';
import { AdminDestinationFormPage } from './pages/admin/AdminDestinationFormPage';

export function App() {
  return (
    <BrowserRouter>
      <SmoothScrollProvider>
      <Routes>
        {/* Standalone Admin Login */}
        <Route path="/admin/login" element={<AdminLoginPage />} />

        {/* Protected Admin Console */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminLayout />
            </AdminRoute>
          }
        >
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboardPage />} />
          <Route path="destinations" element={<AdminDestinationsListPage />} />
          <Route path="destinations/new" element={<AdminDestinationFormPage />} />
          <Route path="destinations/:slug/edit" element={<AdminDestinationFormPage />} />
        </Route>

        {/* Public Auth & Legal Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        {/* Public Application Routes (Home, Explore, Experiences, Info) */}
        <Route path="/" element={<AppLayout />}>
          <Route index element={<HomePage />} />
          <Route path="explore" element={<ExplorePage />} />
          <Route path="destinations/:slug" element={<DestinationDetailPage />} />
          <Route path="experiences" element={<ExperiencesPage />} />
          <Route path="experiences/:slug" element={<ExperienceDetailPage />} />
          <Route path="list-business" element={<ListBusinessPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="help" element={<ContactPage />} />
          <Route path="privacy" element={<PrivacyPolicyPage />} />
          <Route path="terms" element={<TermsPage />} />

          {/* Protected Trip-Planning & User Account Routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="plan-a-trip" element={<PlanTripPage />} />
            <Route path="itinerary/:id" element={<ItineraryPage />} />
            <Route path="saved-trips" element={<SavedTripsPage />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
      </SmoothScrollProvider>
    </BrowserRouter>
  );
}

export default App;
