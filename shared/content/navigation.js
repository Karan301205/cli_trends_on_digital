/**
 * Main menu. Mirrors the original site's menu, including every service page.
 */
import { servicesByCategory } from './services.js';

export const mainNav = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  {
    label: 'Seo Service',
    to: '/services',
    groups: servicesByCategory.map((group) => ({
      title: group.title,
      links: group.services.map((s) => ({ label: s.name, to: `/services/${s.slug}` })),
    })),
  },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact Us', to: '/contact' },
  { label: 'SEO', to: '/seo' },
  { label: 'Home 6', to: '/home-6' },
];
