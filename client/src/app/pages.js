/**
 * Lazy page modules. Each page is its own chunk, so visitors only download the
 * page they open (plus whatever they hover next — see prefetch.js).
 */
export const pages = {
  home: () => import('@/pages/home/HomePage.jsx'),
  about: () => import('@/pages/about/AboutPage.jsx'),
  services: () => import('@/pages/services/ServicesPage.jsx'),
  serviceDetail: () => import('@/pages/services/ServiceDetailPage.jsx'),
  seo: () => import('@/pages/services/SeoPage.jsx'),
  blog: () => import('@/pages/blog/BlogPage.jsx'),
  blogPost: () => import('@/pages/blog/BlogPostPage.jsx'),
  contact: () => import('@/pages/contact/ContactPage.jsx'),
  homeSix: () => import('@/pages/home-six/HomeSixPage.jsx'),
  notFound: () => import('@/pages/not-found/NotFoundPage.jsx'),
};
