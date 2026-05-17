import { ROUTES } from './footer';

export const NAV_LINKS = [
  { label: 'Home', href: ROUTES.home },
  { label: 'About', href: ROUTES.about },
  { label: 'Services', href: `${ROUTES.home}#services` },
  { label: 'Projects', href: `${ROUTES.home}#projects` },
  { label: 'Journal', href: `${ROUTES.home}#journal` },
  { label: 'Careers', href: ROUTES.careers },
  { label: 'Contact', href: ROUTES.contact },
] as const;

export const SERVICES = [
  {
    title: 'Principal Contractor',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6162a9a2c9?w=600&q=80',
    href: '#',
  },
  {
    title: 'Direct to Client',
    image:
      'https://images.unsplash.com/photo-1585320806297-9794b6df4bc1?w=600&q=80',
    href: '#',
  },
  {
    title: 'Commercial',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80',
    href: '#',
  },
  {
    title: 'Heritage Restoration',
    image:
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=80',
    href: '#',
  },
] as const;

export const NEWS_ITEMS = [
  {
    title: 'Fractional Joinery',
    excerpt:
      'Our in-house joinery team crafts bespoke timber elements with the same precision we bring to every build.',
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80',
    href: ROUTES.fractionalJoinery,
  },
  {
    title: 'Carbon Footprint',
    excerpt:
      'We are committed to reducing our environmental impact across every stage of the construction process.',
    image:
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600&q=80',
    href: '#',
  },
  {
    title: 'Studio Space',
    excerpt:
      'A look inside our design studio where ideas are shaped before they reach the site.',
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80',
    href: '#',
  },
  {
    title: 'On Site',
    excerpt:
      'Behind the scenes with our site teams delivering exceptional craftsmanship every day.',
    image:
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&q=80',
    href: ROUTES.careers,
  },
] as const;

export const TEAM_ITEMS = [
  {
    title: 'Design & Build',
    body: 'Integrated teams working from concept through to completion on complex residential projects.',
    image:
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&q=80',
    href: ROUTES.about,
  },
  {
    title: 'Craftsmanship',
    body: 'Skilled tradespeople who share our belief in doing things differently, with care and precision.',
    image:
      'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=600&q=80',
    href: ROUTES.fractionalJoinery,
  },
  {
    title: 'Our Studio',
    body: 'Where architectural vision meets practical construction expertise under one roof.',
    image:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=600&q=80',
    href: ROUTES.about,
  },
  {
    title: 'On the Ground',
    body: 'Dedicated site management ensuring every detail is executed to the highest standard.',
    image:
      'https://images.unsplash.com/photo-1581094793769-5157e0742a37?w=600&q=80',
    href: ROUTES.careers,
  },
] as const;

export const PORTFOLIO = [
  {
    title: 'The Ridings',
    subtitle: 'Residential',
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900&q=80',
    aspect: 'landscape' as const,
    href: '#',
  },
  {
    title: 'The Hole',
    subtitle: 'Contemporary',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80',
    aspect: 'portrait' as const,
    href: '#',
  },
  {
    title: 'The Walkways',
    subtitle: 'Landscape',
    image:
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&q=80',
    aspect: 'portrait' as const,
    href: '#',
  },
] as const;

export const CONTACT = {
  address: 'Fractional Group, The Old Dairy, Oxfordshire OX14 4RL',
  email: 'hello@fractional.build',
  phone: '+44 (0)1844 217766',
} as const;
