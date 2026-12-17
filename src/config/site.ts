/**
 * Site-wide settings.
 * Replace every value in this file before you publish your own portfolio.
 * Keep placeholder links on the root domain only (no usernames or personal profiles).
 */
export const site = {
  name: 'Lumen Atelier',
  title: 'Lumen Atelier — Portfolio theme',
  description:
    'A quiet portfolio starter for independent designers and developers. Sample projects, writing, and a contact page you can replace with your own work.',
  url: 'https://example.com',
  email: 'hello@example.com',
  locale: 'en',
  author: 'Sample Studio',
  role: 'Design and front-end',
  location: 'Sample City',
  availability: 'Open for selected collaborations',
  nav: [
    { href: '/work', label: 'Work' },
    { href: '/about', label: 'About' },
    { href: '/blog', label: 'Notes' },
    { href: '/contact', label: 'Contact' },
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
  ],
} as const;
