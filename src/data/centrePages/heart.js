// Content of the Algarve Heart Centre page. PROVISIONAL: it only expands the sentence on the
// centre card. The clinic still has to supply the services and the responsible doctor.
export const heartCentre = {
  slug: 'algarve-heart-centre',
  name: 'Algarve Heart Centre',
  path: '/algarve-heart-centre',
  meta: {
    title: 'Algarve Heart Centre | Cardiology in Almancil, Algarve',
    description:
      'Cardiology assessment, cardiovascular risk screening and preventive heart care at Algarve Heart Centre in Almancil, Algarve.',
  },
  hero: {
    image: '/assets/images/medical/DSC05050.webp',
    imagePosition: '50% 22%',
    tagline: 'Cardiology assessment, cardiovascular risk screening and preventive heart care.',
    cta: 'Contact us',
  },
  opening: {
    title: 'A dedicated centre for heart care',
    body: [
      'Algarve Heart Centre offers cardiology assessment, cardiovascular risk screening and preventive heart care, coordinated with your wider care plan.',
    ],
  },
  specialties: ['Cardiovascular'],
  sections: [
    {
      type: 'tiles',
      id: 'care',
      title: 'How we can help',
      items: [
        { title: 'Cardiology assessment', body: 'A consultation about your symptoms, your history and any concern about your heart.' },
        { title: 'Cardiovascular risk screening', body: 'A review of the factors that can affect your heart and circulation.' },
        { title: 'Preventive heart care', body: 'Prevention planned around you and coordinated with the rest of your care.' },
      ],
    },
  ],
};
