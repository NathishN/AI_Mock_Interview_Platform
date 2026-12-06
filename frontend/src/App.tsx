import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { Layout } from './components/Layout';
import { ProtectedRoute, AdminRoute } from './components/RouteGuards';

import { LandingPage } from './pages/LandingPage';
import { RegisterPage } from './pages/RegisterPage';
import { LoginPage } from './pages/LoginPage';

const OnboardingPage = lazy(() => import('./pages/OnboardingPage').then((m) => ({ default: m.OnboardingPage })));
const DashboardPage = lazy(() => import('./pages/DashboardPage').then((m) => ({ default: m.DashboardPage })));
const LibraryPage = lazy(() => import('./pages/LibraryPage').then((m) => ({ default: m.LibraryPage })));
const InterviewRoomPage = lazy(() => import('./pages/InterviewRoomPage').then((m) => ({ default: m.InterviewRoomPage })));
const InterviewResultsPage = lazy(() => import('./pages/InterviewResultsPage').then((m) => ({ default: m.InterviewResultsPage })));
const ResumePrepPage = lazy(() => import('./pages/ResumePrepPage').then((m) => ({ default: m.ResumePrepPage })));
const HRStudioPage = lazy(() => import('./pages/HRStudioPage').then((m) => ({ default: m.HRStudioPage })));
const CompanyPrepPage = lazy(() => import('./pages/CompanyPrepPage').then((m) => ({ default: m.CompanyPrepPage })));
const DSAPathPage = lazy(() => import('./pages/DSAPathPage').then((m) => ({ default: m.DSAPathPage })));
const TechnicalMCQPage = lazy(() => import('./pages/TechnicalMCQPage').then((m) => ({ default: m.TechnicalMCQPage })));
const RoadmapPage = lazy(() => import('./pages/RoadmapPage').then((m) => ({ default: m.RoadmapPage })));
const AnalyticsPage = lazy(() => import('./pages/AnalyticsPage').then((m) => ({ default: m.AnalyticsPage })));
const SettingsPage = lazy(() => import('./pages/SettingsPage').then((m) => ({ default: m.SettingsPage })));
const AdminQuestionsPage = lazy(() => import('./pages/AdminQuestionsPage').then((m) => ({ default: m.AdminQuestionsPage })));

const PageLoader: React.FC = () => (
  <div role="status" aria-live="polite" className="flex flex-col items-center justify-center py-24 gap-3">
    <div className="w-8 h-8 rounded-full border-2 border-brand-200 dark:border-brand-900 border-t-brand-600 dark:border-t-brand-400 animate-spin" />
    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Loading module...</span>
  </div>
);

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

export const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <BrowserRouter>
            <Suspense fallback={<PageLoader />}>
              <Routes>
              {/* Public & App Shell */}
              <Route element={<Layout />}>
                {/* 1. Landing Page */}
                <Route path="/" element={<LandingPage />} />

                {/* 2. Register Page */}
                <Route path="/register" element={<RegisterPage />} />

                {/* 3. Login Page */}
                <Route path="/login" element={<LoginPage />} />

                {/* 4. Onboarding Page */}
                <Route
                  path="/onboarding"
                  element={
                    <ProtectedRoute>
                      <OnboardingPage />
                    </ProtectedRoute>
                  }
                />

                {/* 5. Dashboard */}
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute>
                      <DashboardPage />
                    </ProtectedRoute>
                  }
                />

                {/* 5b. Resume Analysis & Interview Prep */}
                <Route
                  path="/resume-prep"
                  element={
                    <ProtectedRoute>
                      <ResumePrepPage />
                    </ProtectedRoute>
                  }
                />

                {/* 6. Interview Preparation Library */}
                <Route
                  path="/library"
                  element={
                    <ProtectedRoute>
                      <LibraryPage />
                    </ProtectedRoute>
                  }
                />

                {/* 7. AI Mock Interview Room */}
                <Route
                  path="/interview/new"
                  element={
                    <ProtectedRoute>
                      <InterviewRoomPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/interview/:sessionId"
                  element={
                    <ProtectedRoute>
                      <InterviewRoomPage />
                    </ProtectedRoute>
                  }
                />

                {/* 8. Interview Results Page */}
                <Route
                  path="/interview/:sessionId/results"
                  element={
                    <ProtectedRoute>
                      <InterviewResultsPage />
                    </ProtectedRoute>
                  }
                />

                {/* 9. HR Answer Improvement Studio */}
                <Route
                  path="/hr-studio"
                  element={
                    <ProtectedRoute>
                      <HRStudioPage />
                    </ProtectedRoute>
                  }
                />

                {/* 10. Company-Specific Preparation */}
                <Route path="/company-prep" element={<CompanyPrepPage />} />
                <Route path="/company-prep/:slug" element={<CompanyPrepPage />} />

                {/* 10b. Ultimate 150 DSA Preparation Sheet */}
                <Route path="/dsa-path" element={<DSAPathPage />} />
                <Route path="/dsa-sheet" element={<DSAPathPage />} />

                {/* 10c. Technical MCQs (Application-Based Practice & Exam) */}
                <Route path="/technical-mcq" element={<TechnicalMCQPage />} />
                <Route path="/mcq-practice" element={<TechnicalMCQPage />} />

                {/* 11. Learning Roadmap */}
                <Route
                  path="/roadmap"
                  element={
                    <ProtectedRoute>
                      <RoadmapPage />
                    </ProtectedRoute>
                  }
                />

                {/* 12. Progress Analytics */}
                <Route
                  path="/analytics"
                  element={
                    <ProtectedRoute>
                      <AnalyticsPage />
                    </ProtectedRoute>
                  }
                />

                {/* 13. Profile & Settings */}
                <Route
                  path="/settings"
                  element={
                    <ProtectedRoute>
                      <SettingsPage />
                    </ProtectedRoute>
                  }
                />

                {/* 14. Admin Question Management */}
                <Route
                  path="/admin/questions"
                  element={
                    <AdminRoute>
                      <AdminQuestionsPage />
                    </AdminRoute>
                  }
                />

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Routes>
            </Suspense>
          </BrowserRouter>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
};

export default App;
