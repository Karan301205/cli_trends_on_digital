import { createBrowserRouter } from 'react-router';
import { ROUTES } from '@shared/routes.js';
import { RootLayout } from '@/layouts/RootLayout.jsx';
import { RouteError } from '@/layouts/RouteError.jsx';
import { pages } from './pages.js';

const lazyPage = (load) => async () => ({ Component: (await load()).default });

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    errorElement: <RouteError />,
    hydrateFallbackElement: null,
    children: [
      { path: ROUTES.home, lazy: lazyPage(pages.home) },
      { path: ROUTES.about, lazy: lazyPage(pages.about) },
      { path: ROUTES.services, lazy: lazyPage(pages.services) },
      { path: ROUTES.service(), lazy: lazyPage(pages.serviceDetail) },
      { path: ROUTES.seo, lazy: lazyPage(pages.seo) },
      { path: ROUTES.blog, lazy: lazyPage(pages.blog) },
      { path: ROUTES.post(), lazy: lazyPage(pages.blogPost) },
      { path: ROUTES.contact, lazy: lazyPage(pages.contact) },
      { path: ROUTES.homeSix, lazy: lazyPage(pages.homeSix) },
      { path: '*', lazy: lazyPage(pages.notFound) },
    ],
  },
]);
