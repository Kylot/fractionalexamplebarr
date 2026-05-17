export const ROUTES = {
  home: '/',
  careers: '/careers',
  about: '/about',
  fractionalKitchens: '/fractional-kitchens',
  fractionalJoinery: '/fractional-joinery',
  pqq: '/pqq',
  newsletter: '/newsletter',
  cookiePolicy: '/cookie-policy',
  privacyPolicy: '/privacy-policy',
  contact: '/contact',
} as const;

export const BRAND = {
  name: 'FRACTIONAL',
  wordmark: 'fractional',
  legal: 'Fractional',
  group: 'Fractional Group',
} as const;

export const FOOTER_COLUMNS = [
  {
    title: 'What we do',
    links: [
      { label: 'Principal Contractor', to: `${ROUTES.home}#services` },
      { label: 'Direct to Client', to: `${ROUTES.home}#services` },
      { label: 'Commercial', to: `${ROUTES.home}#services` },
      { label: 'Heritage Restoration', to: `${ROUTES.home}#services` },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About us', to: ROUTES.about },
      { label: 'Careers', to: ROUTES.careers },
      { label: 'Journal', to: `${ROUTES.home}#journal` },
      { label: 'PQQ', to: ROUTES.pqq },
    ],
  },
  {
    title: 'The brand',
    links: [
      { label: 'Our philosophy', to: ROUTES.about },
      { label: 'Fractional Kitchens', to: ROUTES.fractionalKitchens },
      { label: 'Fractional Joinery', to: ROUTES.fractionalJoinery },
      { label: 'Projects', to: `${ROUTES.home}#projects` },
    ],
  },
  {
    title: 'Assistance',
    links: [
      { label: 'Privacy policy', to: ROUTES.privacyPolicy },
      { label: 'Cookie policy', to: ROUTES.cookiePolicy },
      { label: 'Contact us', to: ROUTES.contact },
      { label: 'Newsletter', to: ROUTES.newsletter },
    ],
  },
] as const;

export const SOCIAL_LINKS = {
  linkedin: 'https://www.linkedin.com',
  instagram: 'https://www.instagram.com',
} as const;

export const PRESS_EMAIL = 'press@fractional.build';
export const INFO_EMAIL = 'hello@fractional.build';
export const PHONE = '+44 (0)1844 217766';
export const PHONE_HREF = 'tel:+441844217766';
export const WHATSAPP_HREF = 'https://wa.me/441844217766';
export const WHATSAPP_MESSAGE = encodeURIComponent(
  'Hello Fractional, I would like to get in touch about a project.',
);

export const CAREER_ROLES = [
  {
    id: 'site-manager',
    title: 'Site Manager',
    location: 'Oxfordshire',
    type: 'Full-time',
    summary:
      'Lead residential projects from groundworks to handover, coordinating trades and maintaining Fractional quality standards.',
  },
  {
    id: 'joinery-apprentice',
    title: 'Joinery Apprentice',
    location: 'Fractional Joinery Workshop',
    type: 'Apprenticeship',
    summary:
      'Train with our in-house joinery team on bespoke timber work for high-end residential and heritage projects.',
  },
  {
    id: 'quantity-surveyor',
    title: 'Assistant Quantity Surveyor',
    location: 'The Old Dairy, OX14',
    type: 'Full-time',
    summary:
      'Support cost planning, tendering and contract administration across our design-led construction portfolio.',
  },
  {
    id: 'design-coordinator',
    title: 'Design Coordinator',
    location: 'Hybrid',
    type: 'Full-time',
    summary:
      'Bridge design and site teams, ensuring drawings, specifications and client expectations align throughout delivery.',
  },
] as const;

export const PQQ_TRADES = [
  'Groundworks',
  'Structural',
  'Roofing',
  'M&E',
  'Plastering',
  'Joinery',
  'Landscaping',
  'Kitchens',
  'Other',
] as const;
