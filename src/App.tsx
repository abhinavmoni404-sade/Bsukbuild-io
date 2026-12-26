import { MotionConfig } from 'framer-motion';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import { PublicLayout } from './components/PublicLayout';
import { AuthProvider } from './context/AuthContext';
import { ContentProvider } from './context/ContentContext';
import { AboutPage } from './pages/AboutPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { AdminLoginPage } from './pages/AdminLoginPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { IndustriesPage } from './pages/IndustriesPage';
import { PricingPage } from './pages/PricingPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { ProcessPage } from './pages/ProcessPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { TermsPage } from './pages/TermsPage';

export default function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <AuthProvider>
          <ContentProvider>
            <BrowserRouter>
              <Routes>
                <Route
                  path="/"
                  element={
                    <PublicLayout>
                      <HomePage />
                    </PublicLayout>
                  }
                />
                <Route
                  path="/about"
                  element={
                    <PublicLayout>
                      <AboutPage />
                    </PublicLayout>
                  }
                />
                <Route
                  path="/services"
                  element={
                    <PublicLayout>
                      <ServicesPage />
                    </PublicLayout>
                  }
                />
                <Route
                  path="/services/:slug"
                  element={
                    <PublicLayout>
                      <ServiceDetailPage />
                    </PublicLayout>
                  }
                />
                <Route
                  path="/process"
                  element={
                    <PublicLayout>
                      <ProcessPage />
                    </PublicLayout>
                  }
                />
                <Route
                  path="/industries"
                  element={
                    <PublicLayout>
                      <IndustriesPage />
                    </PublicLayout>
                  }
                />
                <Route
                  path="/pricing"
                  element={
                    <PublicLayout>
                      <PricingPage />
                    </PublicLayout>
                  }
                />
                <Route
                  path="/contact"
                  element={
                    <PublicLayout>
                      <ContactPage />
                    </PublicLayout>
                  }
                />
                <Route
                  path="/privacy-policy"
                  element={
                    <PublicLayout>
                      <PrivacyPolicyPage />
                    </PublicLayout>
                  }
                />
                <Route
                  path="/terms"
                  element={
                    <PublicLayout>
                      <TermsPage />
                    </PublicLayout>
                  }
                />
                <Route path="/admin/login" element={<AdminLoginPage />} />
                <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </BrowserRouter>
          </ContentProvider>
        </AuthProvider>
      </MotionConfig>
    </ErrorBoundary>
  );
}
