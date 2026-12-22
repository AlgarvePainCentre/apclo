// Specialist centres shown in the "Our Centers" section (home + about).
// The section renders every entry in this array, so adding a future
// centre is just one more object here — the grid re-flows automatically.
// NOTE: card images are optimised placeholders (~800px webp) under
// /assets/images/centres/. The client should supply dedicated imagery.
// `logo` is a single full-colour SVG icon per centre; the card paints it white
// at rest and restores its colour on hover.
export const centres = [
  {
    slug: 'algarve-pain-centre',
    name: 'Algarve Pain Centre',
    image: '/assets/images/centres/pain-centre.webp',
    body: 'Evidence-based pain medicine with integrated rehabilitation and long-term care planning.',
    path: '/algarve-pain-centre',
    logo: '/assets/images/centres/pain.svg',
  },
  {
    slug: 'algarve-spine-centre',
    name: 'Algarve Spine Centre',
    image: '/assets/images/Homepage/SpinePain.webp',
    body: 'Spine diagnostics, minimally invasive interventions, and surgical pathways coordinated by our team.',
    path: '/algarve-spine-centre',
    logo: '/assets/images/centres/spine.svg',
  },
  {
    slug: 'algarve-migraine-centre',
    name: 'Algarve Migraine Centre',
    image: '/assets/images/centres/migraine-centre.webp',
    body: 'Dedicated migraine and headache care, with neurotherapy pathways and preventive treatment planning.',
    path: '/algarve-migraine-neurotherapy-centre',
    logo: '/assets/images/centres/migraine.svg',
  },
  {
    slug: 'algarve-heart-centre',
    name: 'Algarve Heart Centre',
    image: '/assets/images/centres/heart-centre-consultation.webp',
    body: 'Cardiology assessment, cardiovascular risk screening and preventive heart care, coordinated with your wider plan.',
    path: '/algarve-heart-centre',
    logo: '/assets/images/centres/heart.svg',
  },
  {
    slug: 'algarve-knee-hip-centre',
    name: 'Algarve Knee & Hip Centre',
    image: '/assets/images/centres/knee-hip-centre.webp',
    body: 'Diagnosis and treatment of knee and hip conditions, from targeted injections and rehabilitation to surgery.',
    path: '/algarve-knee-hip-centre',
    logo: '/assets/images/centres/knee-hip.svg',
  },
  {
    // No icon yet: the brand icon for this centre is still to be designed.
    slug: 'algarve-skin-centre',
    name: 'Algarve Skin Centre',
    image: '/assets/images/centres/skin-centre-consultation.webp',
    body: 'Melanoma screening and digital skin monitoring with total body mapping and digital dermoscopy.',
    path: '/algarve-skin-centre',
  },
  {
    slug: 'algarve-primary-care-centre',
    name: 'Algarve Primary Care Centre',
    image: '/assets/images/centres/primary-care.webp',
    body: 'Everyday medical care, health checks and fast referral into our specialist centres when you need it.',
    path: '/algarve-primary-care-centre',
    logo: '/assets/images/centres/primary-care.svg',
  },
];
