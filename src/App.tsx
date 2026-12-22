import { lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { SiteDataProvider } from './hooks/useSiteData';
import Layout from './components/Layout';
import RouteAnalytics from './components/RouteAnalytics';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';

const About = lazy(() => import('./pages/About'));
const GoodsTransportation = lazy(() => import('./pages/GoodsTransportation'));
const HouseShifting = lazy(() => import('./pages/HouseShifting'));
const CommercialTransportation = lazy(() => import('./pages/CommercialTransportation'));
const TempoPickup = lazy(() => import('./pages/TempoPickup'));
const ServiceAreas = lazy(() => import('./pages/ServiceAreas'));
const Contact = lazy(() => import('./pages/Contact'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const Terms = lazy(() => import('./pages/Terms'));
const Owner = lazy(() => import('./pages/Owner'));
const NotFound = lazy(() => import('./pages/NotFound'));

export default function App() {
  return (
    <BrowserRouter>
      <SiteDataProvider>
          <ScrollToTop />
          <RouteAnalytics />
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="goods-transportation" element={<GoodsTransportation />} />
              <Route path="house-shifting" element={<HouseShifting />} />
              <Route path="commercial-transportation" element={<CommercialTransportation />} />
              <Route path="tempo-pickup-service" element={<TempoPickup />} />
              <Route path="service-areas" element={<ServiceAreas />} />
              <Route path="contact" element={<Contact />} />
              <Route path="privacy-policy" element={<PrivacyPolicy />} />
              <Route path="terms-and-conditions" element={<Terms />} />
              <Route path="owner" element={<Owner />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
      </SiteDataProvider>
    </BrowserRouter>
  );
}
