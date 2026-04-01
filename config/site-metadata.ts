// Site metadata and configuration
export const siteConfig = {
  name: 'iTrap',
  description: 'Discover amazing travel destinations and curated tour packages for your next adventure',
  url: 'https://itrap.travel',
  ogImage: 'https://itrap.travel/og-image.jpg',
  links: {
    twitter: 'https://twitter.com/itrap',
    instagram: 'https://instagram.com/itrap',
    facebook: 'https://facebook.com/itrap',
    linkedin: 'https://linkedin.com/company/itrap'
  },
  author: 'iTrap Team',
  keywords: 'travel, destinations, tours, packages, adventure, vacation, trips',
  contactEmail: 'hello@itrap.travel',
  phone: '+1 (800) ITRAP-01',
  address: '123 Travel Street, Adventure City, AC 12345',
  currency: 'USD',
  currencySymbol: '$',
  locale: 'en-US',
  timezone: 'UTC',
};

export const siteMetadata = {
  title: 'iTrap | Discover Your Next Adventure',
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  ogImage: siteConfig.ogImage,
  url: siteConfig.url,
};

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Destinations', href: '/destinations' },
  { label: 'Tours', href: '/tours' },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const footerLinks = {
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Press', href: '/press' },
    { label: 'Blog', href: '/blog' },
  ],
  destinations: [
    { label: 'Asia', href: '/destinations?region=asia' },
    { label: 'Europe', href: '/destinations?region=europe' },
    { label: 'America', href: '/destinations?region=america' },
    { label: 'Africa', href: '/destinations?region=africa' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms of Service', href: '/terms-of-service' },
    { label: 'Cookie Policy', href: '/cookie-policy' },
  ],
  support: [
    { label: 'Contact Us', href: '/contact' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Help Center', href: '/help' },
  ],
};
