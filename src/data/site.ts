import { areaNames } from './areas';
// Single source for public contact facts. Every value here is a PLACEHOLDER
// until the service owner verifies it (docs/decisions.md D-01, D-02).
// `placeholder: true` makes components render it in the visible "to confirm" style,
// and tests/placeholders.test.ts lists what still needs replacing.

export type Fact = { value: string; placeholder: boolean; handbook?: string; href?: string };

export const site = {
  name: { value: 'Sea Shore Housing', placeholder: false }, // D-01: owner's choice 8 Dec 2026, spaced as in the logo and policies from 9 Dec 2026
  phone: { value: 'Phone number to confirm', handbook: '07572 007584', placeholder: true, href: undefined },
  hours: { value: 'Opening hours to confirm', placeholder: true },
  email: { value: 'Email address to confirm', handbook: 'info@seashorehousing.co.uk', placeholder: true, href: undefined },
  urgent: { value: 'Emergency repairs number to confirm', handbook: '07771 118787', placeholder: true },
  textRelay: { value: 'Accessible alternative contact to confirm', placeholder: true },
  area: { value: 'Birmingham: ' + areaNames, placeholder: false }, // confirmed by owner 9 Dec 2026
  legalEntity: { value: 'Legal entity and company number to confirm', placeholder: true }, // D-05
} satisfies Record<string, Fact>;

export const nav = [
  { href: '/find-housing/', label: 'Find housing' },
  { href: '/refer-someone/', label: 'Refer someone' },
  { href: '/residents/', label: 'I live here' },
  { href: '/accommodation/', label: 'Our homes' },
  { href: '/contact/', label: 'Contact' },
];

export const footerSections = [
  {
    title: 'Housing',
    links: [
      { href: '/find-housing/', label: 'Find housing' },
      { href: '/accommodation/', label: 'Our homes' },
      { href: '/refer-someone/', label: 'Refer someone' },
      { href: '/faqs/', label: 'FAQs' },
      { href: '/about/', label: 'About us' },
    ],
  },
  {
    title: 'For residents',
    links: [
      { href: '/residents/#urgent', label: 'Urgent help' },
      { href: '/residents/#repairs', label: 'Report a repair' },
      { href: '/support/', label: 'Support at home' },
      { href: '/residents/#safeguarding', label: 'Safeguarding' },
      { href: '/residents/#complaints', label: 'Make a complaint' },
    ],
  },
];

export const footerLegalLinks = [
  { href: '/policies/', label: 'Policies' },
  { href: '/privacy/', label: 'Privacy notice' },
  { href: '/accessibility/', label: 'Accessibility' },
  { href: '/cookies/', label: 'Cookies' },
  { href: '/photo-credits/', label: 'Photo credits' },
];
