import { useRef } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LightboxProvider } from './components/Lightbox';
import usePageMotion from './hooks/usePageMotion';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import ServicePage from './pages/ServicePage';
import CreditsPage from './pages/CreditsPage';

export function AppRoutes() {
  const appRef = useRef(null);
  usePageMotion(appRef);

  return (
    <div ref={appRef}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/about/" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/contact/" element={<ContactPage />} />
        <Route path="/stays" element={<ServicePage id="stays" />} />
        <Route path="/stays/" element={<ServicePage id="stays" />} />
        <Route path="/surfing" element={<ServicePage id="surfing" />} />
        <Route path="/surfing/" element={<ServicePage id="surfing" />} />
        <Route path="/kayaking" element={<ServicePage id="kayaking" />} />
        <Route path="/kayaking/" element={<ServicePage id="kayaking" />} />
        <Route path="/yoga" element={<ServicePage id="yoga" />} />
        <Route path="/yoga/" element={<ServicePage id="yoga" />} />
        <Route path="/rentals" element={<ServicePage id="rentals" />} />
        <Route path="/rentals/" element={<ServicePage id="rentals" />} />
        <Route path="/credits" element={<CreditsPage />} />
        <Route path="/credits/" element={<CreditsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <LightboxProvider>
        <AppRoutes />
      </LightboxProvider>
    </BrowserRouter>
  );
}
