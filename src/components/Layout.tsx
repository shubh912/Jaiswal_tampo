import { Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import MobileCallBar from './MobileCallBar';

function PageLoader() {
  return (
    <div className="flex min-h-[100dvh] items-center justify-center" role="status" aria-live="polite">
      <span className="flex items-center gap-2.5 text-muted">
        <span
          className="h-5 w-5 animate-spin rounded-full border-2 border-navy-900/20 border-t-navy-900"
          aria-hidden="true"
        />
        Loading…
      </span>
    </div>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  const isOwner = pathname.startsWith('/owner');
  return (
    <div className={`flex min-h-screen flex-col bg-white ${isOwner ? '' : 'pb-[68px] md:pb-0'}`}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-navy-950 focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main" className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      {!isOwner && <MobileCallBar />}
    </div>
  );
}
