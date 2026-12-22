import { centres } from '../centres';

// Content of the Algarve Primary Care Centre page. PROVISIONAL: it only expands the sentence
// on the centre card. The clinic still has to confirm the services.
export const primaryCareCentre = {
  slug: 'algarve-primary-care-centre',
  name: 'Algarve Primary Care Centre',
  path: '/algarve-primary-care-centre',
  meta: {
    title: 'Algarve Primary Care Centre | General practice in Almancil',
    description:
      'Everyday medical care, health checks and referral to specialist centres at Algarve Primary Care Centre in Almancil, Algarve.',
  },
  hero: {
    image: '/assets/images/medical/DSC04137.webp',
    imagePosition: '50% 30%',
    tagline: 'Everyday medical care, health checks and fast referral into our specialist centres when you need it.',
    cta: 'Contact us',
  },
  opening: {
    title: 'A dedicated centre for everyday medical care',
    body: [
      'Algarve Primary Care Centre is the first point of contact for your general health, with direct access to our specialist centres when you need them.',
    ],
  },
  specialties: ['PrimaryCare'],
  sections: [
    {
      type: 'tiles',
      id: 'care',
      title: 'How we can help',
      items: [
        { title: 'Everyday medical care', body: 'General practice consultations for everyday health concerns.' },
        { title: 'Health checks', body: 'A review of your general health, with a preventive approach.' },
        { title: 'Specialist referral', body: 'Fast referral into our specialist centres when you need it.' },
      ],
    },
    {
      type: 'tiles',
      id: 'referral',
      band: true,
      title: 'Where we can refer you',
      intro: 'When you need a specialist, the next step is in the same network.',
      items: centres
        .filter(({ slug }) => slug !== 'algarve-primary-care-centre')
        .map(({ name, body, path }) => ({ title: name, body, to: path })),
    },
    {
      type: 'lead',
      id: 'clinical-team',
      eyebrow: 'Clinical team',
      title: 'Dr. Nuno Liça',
      body: ['General Practice and Medicine 3.0. Provides general medical care with a modern, preventative and patient-centred approach.'],
      profile: '/doctor/nuno-lica',
    },
  ],
};
