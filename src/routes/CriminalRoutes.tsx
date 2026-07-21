import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Landing Page
import { LandingPage } from '../pages/LandingPage';

// Auth Pages
import { LoginPage } from '../pages/auth';
import { RegisterPage } from '../pages/auth';
import { VerifyPage } from '../pages/auth';
import { ForgotPasswordPage } from '../pages/auth';
import { ResetPasswordPage } from '../pages/auth';

// Submitter Pages
import { DashboardPage } from '../pages/submitter';
import { CasesPage } from '../pages/submitter';
import { EvidencePage } from '../pages/submitter';

// Admin Pages
import { AdminDashboardPage } from '../pages/admin';
import { UsersPage } from '../pages/admin';
import { AdminCasesPage } from '../pages/admin';
import { ReportsPage } from '../pages/admin';

// Shared Pages
import { CaseDetailsPage } from '../pages/shared';
import { ChainOfCustodyPage } from '../pages/shared';

// Components
import { ProtectedRoute } from '../components/ProtectedRoute';

const CriminalRoutes: React.FC = () => {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/verify" element={<VerifyPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />

        {/* Protected Submitter Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/cases" element={<CasesPage />} />
          <Route path="/evidence" element={<EvidencePage />} />
        </Route>

        {/* Protected Admin Routes */}
        <Route element={<ProtectedRoute requireAdmin />}>
          <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
          <Route path="/admin/users" element={<UsersPage />} />
          <Route path="/admin/cases" element={<AdminCasesPage />} />
          <Route path="/admin/reports" element={<ReportsPage />} />
        </Route>

        {/* Shared Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/cases/:id" element={<CaseDetailsPage />} />
          <Route path="/chain-of-custody/:id" element={<ChainOfCustodyPage />} />
        </Route>

        {/* Fallback Route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default CriminalRoutes;