/**
 * Shared service page content.
 * On the original site every "Seo Service" page (Local SEO, AEO Services, Link Building, …)
 * rendered this exact same content. Each service page shows it under its own title.
 */
export const serviceTemplate = {
  slides: [
    {
      eyebrow: 'full cycle software development',
      title: 'form idea to product',
      text: 'We are 100+ professional software engineers with more than 10 years of experience in delivering superior products.',
      cta: { label: 'learn more', to: '/contact' },
      image: '/images/service/hero-1.webp',
    },
    {
      eyebrow: 'full cycle software development',
      title: 'form idea to product',
      text: 'We are 100+ professional software engineers with more than 10 years of experience in delivering superior products.',
      cta: { label: 'learn more', to: '/contact' },
      image: '/images/service/hero-2.webp',
    },
    {
      eyebrow: 'full cycle software development',
      title: 'form idea to product',
      text: 'We are 100+ professional software engineers with more than 10 years of experience in delivering superior products.',
      cta: { label: 'learn more', to: '/contact' },
      image: '/images/service/hero-3.webp',
    },
  ],

  focus: {
    eyebrow: 'with seo optimization',
    title: 'Putting our focus On Changing the Way of Web & Mobile UX.',
    rating: { label: 'excellent', source: 'trustpilot' },
    cta: { label: 'learn more', to: '/contact' },
    image: '/images/service/performance-card.webp',
  },

  whyChooseUs: {
    eyebrow: 'Why Choose Us',
    title: 'Our SEO Services Agency in Hyderabad',
    text: "We are 100+ professional software engineers with more than 10 years of experience in delivering superior products Believe it because you've seen it. Here are real numbers",
    points: ['SEO audit', 'keyword research', 'content marketing'],
    cta: { label: 'learn more', to: '/contact' },
    features: [
      { title: 'social marketing', text: 'The Easiest Way to Improve Your Site Speed' },
      { title: 'social Analyses', text: 'The Easiest Way to Improve Your Site Speed' },
      { title: 'youtube marketing', text: 'The Easiest Way to Improve Your Site Speed' },
    ],
    images: ['/images/service/why-1.webp', '/images/service/why-2.webp'],
    badge: '/images/service/certified-badge.webp',
    checklist: ['SEO audit', 'keyword research', 'content marketing', 'competitor analysis', 'SEO reporting'],
  },

  speed: {
    title: 'complete site speed optimization services',
    text: 'We are 100+ professional software engineers with more 10 years of experience in delivering superior product',
    items: [
      { title: 'SEO analytics', text: 'the easiest way to improve your site speed' },
      { title: 'creative advertising', text: 'instantly analyze your SEO issues' },
      { title: 'email marketing', text: 'instantly analyze your SEO issues' },
    ],
    cta: { label: 'learn more', to: '/contact' },
  },

  toolbox: {
    eyebrow: 'testimonials',
    title: 'afford expensive digital tools',
    items: [
      { eyebrow: 'social media', title: 'our SEO toolbox', text: 'we are 100+ professional software 10 years', image: '/images/service/toolbox-1.webp' },
      { eyebrow: 'social media', title: 'our SEO toolbox', text: 'we are 100+ professional software 10 years', image: '/images/service/toolbox-2.webp' },
      { eyebrow: 'social media', title: 'our SEO toolbox', text: 'we are 100+ professional software 10 years', image: '/images/service/toolbox-3.webp' },
      { eyebrow: 'social media', title: 'our SEO toolbox', text: 'we are 100+ professional software 10 years', image: '/images/service/toolbox-4.webp' },
      { eyebrow: 'social media', title: 'our SEO toolbox', text: 'we are 100+ professional software 10 years', image: '/images/service/toolbox-5.webp' },
    ],
  },

  campaign: {
    eyebrow: 'campaign',
    title: 'Efficient Consulting Agency',
    text: 'We are 100+ professional software engineers with more 10 years of experience in delivering superior product',
    points: ['application development', 'BL consulting and implementation'],
    cta: { label: 'Learn More', to: '/contact' },
    image: '/images/service/campaign.webp',
  },

  video: {
    cover: '/images/service/video-cover.webp',
    youtubeId: '-jokuknAtu8',
    title: 'we create some things for your success future',
    cta: { label: 'learn more', to: '/contact' },
    items: [
      { title: 'Sagitis himos pulvinar morb socis', text: 'posuere enim non auctor' },
      { title: 'Sagitis himos pulvinar morb socis', text: 'posuere enim non auctor' },
      { title: 'Sagitis himos pulvinar morb socis', text: 'posuere enim non auctor' },
    ],
  },

  progress: {
    eyebrow: 'our progress',
    title: 'complete site speed optimization',
    text: 'We are 100+ professional software engineers with more 10 years of experience in delivering superior product',
    bars: [
      { label: 'finance advice', value: 80 },
      { label: 'sms marketing', value: 68 },
      { label: 'seo marketing', value: 98 },
    ],
    cta: { label: 'Learn More', to: '/contact' },
    images: [
      '/images/service/progress-1.webp',
      '/images/service/progress-2.webp',
      '/images/service/progress-3.webp',
      '/images/service/progress-4.webp',
    ],
    cards: ['/images/service/progress-card-1.webp', '/images/service/progress-card-2.webp'],
    community: {
      image: '/images/home/community-avatars.webp',
      label: 'Joined Our Community',
      value: '150k',
      suffix: 'Creators',
    },
  },

  pricing: {
    eyebrow: 'save over 25%',
    title: 'pricing & plans',
    plans: [
      {
        name: 'business',
        price: '$ 29',
        period: 'USD/month',
        text: 'we are 100+ professional software 10 years of experience',
        features: ['application development', 'consulting and implementation', 'machine and deep learning', 'data quality management'],
        cta: { label: 'learn more', to: '/contact' },
      },
      {
        name: 'standard plan',
        price: '$ 59',
        period: 'USD/month',
        text: 'we are 100+ professional software 10 years of experience',
        features: ['application development', 'consulting and implementation', 'machine and deep learning', 'data quality management'],
        cta: { label: 'learn more', to: '/contact' },
        featured: true,
      },
      {
        name: 'premium plan',
        price: '$ 64',
        period: 'USD/month',
        text: 'we are 100+ professional software 10 years of experience',
        features: ['application development', 'consulting and implementation', 'machine and deep learning', 'data quality management'],
        cta: { label: 'learn more', to: '/contact' },
      },
    ],
  },

  chooseUs: {
    eyebrow: 'choose us',
    title: 'complete site speed optimization',
    image: '/images/service/choose-us.webp',
    items: [
      'reliable efficient consulting agency',
      'Best Marketing Solutions since 2002',
      'Build Your Effective Business Marketing',
      'Build Your Effective Business Marketing',
      'Profitable Business makes to You Happy and Growth',
      'Complete Site Speed Optimization',
    ],
  },

  feedback: {
    eyebrow: 'testimonials',
    title: "2356+ customer feedback's",
    items: [
      {
        quote:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel.',
        name: 'shero john',
        role: 'our client',
        image: '/images/testimonials/feedback-3.webp',
      },
      {
        quote:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel.',
        name: 'shero john',
        role: 'our client',
        image: '/images/testimonials/feedback-2.webp',
      },
      {
        quote:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel.',
        name: 'shero john',
        role: 'our client',
        image: '/images/testimonials/feedback-1.webp',
      },
    ],
  },

  blog: {
    eyebrow: 'blogs',
    title: 'speed optimization',
    slugs: [
      'agency-needs-to-embrace-social-media',
      'lead-designers-ui-ux-core-checklist',
      'lead-designers-ui-ux-core-checklist-2',
    ],
  },

  faq: {
    eyebrow: 'Frequently Asked Questions',
    title: 'best business solution',
    image: '/images/service/faq.webp',
    items: [
      {
        q: 'What are SEO services?',
        a: 'SEO services involve optimizing your website to improve its visibility on search engines like Google.',
      },
      {
        q: 'How long does SEO take to show results?',
        a: 'SEO is a long-term strategy, and results typically take 3–6 months depending on competition.',
      },
      {
        q: 'Why should I choose an SEO company in Hyderabad?',
        a: 'A local SEO company in Hyderabad understands the market better and can target location-specific audiences effectively.',
      },
      {
        q: 'How do I choose the best SEO agency in Hyderabad?',
        a: 'Look for experience, proven results, transparent reporting, and customized strategies.',
      },
      {
        q: 'Do you provide local SEO services?',
        a: 'Yes, we specialize in local SEO to help businesses rank for keywords like SEO services near me.',
      },
      {
        q: 'Is SEO better than paid ads?',
        a: 'SEO provides long-term results and better ROI compared to paid advertising.',
      },
    ],
  },

  letsTalk: {
    eyebrow: 'Let’s talk.',
    title: 'Let’s Start Your Next Dream Project',
    submitLabel: 'message now',
    image: '/images/contact/lets-talk.webp',
  },

  offices: {
    newsletter: { title: 'Subscribe To Our Newsletter', text: 'Professional Software Engineers' },
    about: {
      title: 'About Us',
      text: 'We are 100+ professional software engineers 10 years of experience in deliver',
      contacts: [
        { label: 'project inquiries:', email: 'email@example.com' },
        { label: 'careers:', email: 'email@career.com' },
      ],
    },
    columns: [
      { title: 'Company', links: ['about us', 'career', 'blogs', "FAQ's", 'contact'] },
      { title: 'Services', links: ['jobs', 'companies', 'candidates', 'pricing', 'partner'] },
      { title: 'Support', links: ['privacy policy', 'term of use', 'help center', 'updates', 'documentation'] },
    ],
    countries: {
      title: 'country',
      items: [
        { name: 'USA', flag: '/images/service/flag-usa.webp', address: ['670 Lafayette Ave,', 'Brooklyn, NY 11216'] },
        { name: 'germany', flag: '/images/service/flag-germany.webp', address: ['670 Lafayette Ave,', 'Brooklyn, NY 11216'] },
      ],
    },
    copyright: 'Copyright © 2023 Vistro , All Rights Reserved',
  },
};
