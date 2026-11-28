import { useEffect } from 'react';
import { Outlet, ScrollRestoration, useLocation, useNavigation } from 'react-router';
import { usePageMeta } from '@/hooks/usePageMeta.js';
import { prefetchRoute } from '@/app/prefetch.js';
import { AnnouncementPopup } from '@/features/announcement/AnnouncementPopup.jsx';
import { Header } from './header/Header.jsx';
import { Footer } from './footer/Footer.jsx';
import { RouteProgress } from './RouteProgress.jsx';

const WARM_ROUTES = ['/', '/about', '/services', '/contact', '/blog'];

export function RootLayout() {
  const location = useLocation();
  const navigation = useNavigation();
  usePageMeta(location.pathname);

  // Once the browser is idle, quietly fetch the most visited pages.
  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((cb) => setTimeout(cb, 2500));
    const cancel = window.cancelIdleCallback ?? clearTimeout;
    const id = idle(() => WARM_ROUTES.forEach(prefetchRoute));
    return () => cancel(id);
  }, []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:text-mist"
      >
        Skip to content
      </a>
      <RouteProgress active={navigation.state === 'loading'} />
      <Header />
      <main id="main" key={location.pathname} className="animate-page-in">
        <Outlet />
      </main>
      <Footer />
      <AnnouncementPopup />
      <ScrollRestoration />
    </>
  );
}
