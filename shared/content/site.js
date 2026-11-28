/**
 * Site-wide details: brand, contact information, header, footer and announcement.
 * Content is taken from the original trendsondigital.in site.
 */
export const site = {
  name: 'Trends On Digital',
  shortName: 'Trends On Digital',
  url: 'https://trendsondigital.in',
  logo: {
    src: '/images/brand/trends-on-digital-logo.webp',
    alt: 'Trends On Digital — Digital Marketing',
  },
  defaultTitle: 'Digital Marketing Agency in Hyderabad | Trends On Digital',
  defaultDescription:
    'Digital marketing services in Hyderabad by Trends On Digital. Grow your business with SEO, social media marketing, and high-performance websites.',
  defaultImage: '/images/home/hero-illustration.webp',
  locale: 'en_IN',
};

export const contact = {
  phone: '+916309321421',
  phoneHref: 'tel:+916309321421',
  email: 'contact@trendsondigital.in',
  emailHref: 'mailto:contact@trendsondigital.in',
  address: '30 commercial road fratton, australia',
};

export const header = {
  question: 'have any question?',
  phone: contact.phone,
  phoneHref: contact.phoneHref,
  cta: { label: 'get quote', to: '/contact' },
};

export const socials = [
  { label: 'Facebook', href: '#', icon: 'facebook' },
  { label: 'Linkedin', href: '#', icon: 'linkedin' },
  { label: 'Youtube', href: '#', icon: 'youtube' },
];

export const footer = {
  about:
    'Sit amet consectetur adipiscing elites varius montes, massa, blandit orci. Sed egestas tetllus est aliquet eget. At t tristique nisl nullam',
  contactStrip: [
    { label: 'need help', value: contact.phone, href: contact.phoneHref, icon: 'phone' },
    { label: 'email address', value: contact.email, href: contact.emailHref, icon: 'mail' },
    { label: 'address', value: contact.address, href: contact.emailHref, icon: 'pin' },
  ],
  company: {
    title: 'company',
    links: [
      { label: 'Organic Seo', to: '/seo' },
      { label: 'social media marketing', to: '/services' },
      { label: 'web development', to: '/services' },
      { label: 'content marketing', to: '/services' },
      { label: 'about company', to: '/about' },
      { label: 'our partners', to: '/about' },
    ],
  },
  newsletter: {
    title: 'newsletter subscribe',
    text: 'Sit amet consectetur adipiscing elites montes, massa, blandit orci.',
  },
  copyright: 'Copyright © 2026 Trends on Digital, All Rights Reserved',
  socials,
};

export const announcement = {
  enabled: true,
  delayMs: 6000,
  title: 'Our Spring Sale Has Started',
  text: 'You can see how this popup was set up in our step-by-step guide: https://wppopupmaker.com/guides/auto-opening-announcement-popups/',
  closeLabel: 'CLOSE',
};
