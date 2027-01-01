import { Suspense, lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { SiteLayout } from '../components/layout/SiteLayout';
import { ProtectedRoute } from './ProtectedRoute';
import { LoadingSkeleton } from '../components/ui/LoadingSkeleton';

const LandingPage = lazy(() => import('../pages/Landing/LandingPage'));
const AboutPage = lazy(() => import('../pages/About/AboutPage'));
const LoginPage = lazy(() => import('../pages/Login/LoginPage'));
const SignupPage = lazy(() => import('../pages/Signup/SignupPage'));
const FeatureDetailPage = lazy(() => import('../pages/FeatureDetail/FeatureDetailPage'));
const ProductDetailPage = lazy(() => import('../pages/ProductDetail/ProductDetailPage'));
const WorkshopsPage = lazy(() => import('../pages/Workshops/WorkshopsPage'));
const NotFoundPage = lazy(() => import('../pages/NotFound/NotFoundPage'));

export function AppRoutes() {
  return <Suspense fallback={<LoadingSkeleton fullScreen />}><Routes>
    <Route element={<SiteLayout />}>
      <Route path="/" element={<LandingPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/workshops" element={<WorkshopsPage />} />
      <Route path="/features/:featureKey" element={<FeatureDetailPage />} />
      <Route path="/products/:productId" element={<ProductDetailPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/account" element={<ProtectedRoute><AccountPlaceholder /></ProtectedRoute>} />
      <Route path="/not-found" element={<NotFoundPage />} />
      <Route path="*" element={<Navigate to="/not-found" replace />} />
    </Route>
  </Routes></Suspense>;
}

function AccountPlaceholder() { return <main className="page-wrap"><h1 className="display-title">Your studio account</h1><p className="body-copy">Your account area is ready for future order history and saved pieces.</p></main>; }
