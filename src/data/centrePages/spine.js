// Content of the Algarve Spine Centre page. Texts come from the pages it links to.
export const spineCentre = {
  slug: 'algarve-spine-centre',
  name: 'Algarve Spine Centre',
  path: '/algarve-spine-centre',
  meta: {
    title: 'Algarve Spine Centre | Neck and back care in Almancil',
    description:
      'Spine diagnostics, minimally invasive interventions and surgical pathways for neck and back conditions in Almancil, Algarve.',
  },
  hero: {
    image: '/assets/images/medical/DSC04252-1.webp',
    imagePosition: '60% 35%',
    tagline: 'Spine diagnostics, minimally invasive interventions and surgical pathways, coordinated by one team.',
    cta: 'Contact us',
  },
  opening: {
    title: 'A dedicated centre for spine care',
    body: [
      'Algarve Spine Centre brings together diagnosis, image-guided intervention and spine surgery for people with neck and back conditions.',
      'Non-invasive care comes first, minimally invasive procedures when appropriate, and surgery only when indicated.',
    ],
  },
  specialties: ['Musculoskeletal'],
  sections: [
    {
      type: 'tiles',
      id: 'conditions',
      title: 'Conditions we treat',
      items: [
        {
          title: 'Neck pain',
          body: 'Neck pain can cause stiffness, headaches and difficulty with everyday activities.',
          to: '/specialities/pain-medicine/cervical-spine-pain',
        },
        {
          title: 'Lower back pain',
          body: 'Lower back pain can limit movement, sleep and confidence in everyday activities.',
          to: '/specialities/pain-medicine/lumbar-spine-pain',
        },
        {
          title: 'Disc herniation',
          body: 'Contained disc herniation with back or leg pain, with options such as image-guided nucleoplasty.',
          to: '/treatments/minimally-invasive-treatments/nucleoplasty',
        },
        {
          title: 'Lumbar spinal stenosis',
          body: 'Leg pain and difficulty walking, with options such as interspinous spacers.',
          to: '/treatments/minimally-invasive-treatments/interspinous-spacers',
        },
        {
          title: 'Painful spinal fractures',
          body: 'Vertebroplasty, an image-guided cement injection, for selected painful fractures.',
          to: '/treatments/minimally-invasive-treatments/vertebroplasty',
        },
        {
          title: 'Scoliosis and flat-back',
          body: 'Detailed spine assessment and, when indicated, lumbar deformity surgery.',
          to: '/treatments/surgical-treatments/lumbar-deformity-surgery',
        },
      ],
    },
    {
      type: 'cards',
      id: 'treatments',
      band: true,
      title: 'How we treat the spine',
      intro: 'From rehabilitation to surgery, the options are weighed by the same team.',
      cards: [
        {
          title: 'Rehabilitation first',
          body: 'Education, movement and strengthening, with medication when it helps.',
          image: '/assets/images/Homepage/NonInvasive.webp',
          alt: 'Rehabilitation session',
          points: [
            { label: 'Physiotherapy', to: '/treatments/non-invasive-treatments/physiotherapy' },
            { label: 'Exercise', to: '/treatments/non-invasive-treatments/exercise' },
            { label: 'Osteopathy', to: '/treatments/non-invasive-treatments/osteopathy' },
            { label: 'Pharmacological pain management', to: '/treatments/non-invasive-treatments/pharmacological-pain-management' },
          ],
        },
        {
          title: 'Minimally invasive procedures',
          body: 'Image-guided procedures to reduce pain and support your rehabilitation.',
          image: '/assets/images/Homepage/MinimallyInvasive.webp',
          alt: 'Minimally invasive spine procedure',
          points: [
            { label: 'Radiofrequency', to: '/treatments/minimally-invasive-treatments/radiofrequency' },
            { label: 'Nucleoplasty', to: '/treatments/minimally-invasive-treatments/nucleoplasty' },
            { label: 'Vertebroplasty', to: '/treatments/minimally-invasive-treatments/vertebroplasty' },
            { label: 'Interspinous spacers', to: '/treatments/minimally-invasive-treatments/interspinous-spacers' },
          ],
        },
        {
          title: 'Spine surgery',
          body: 'For selected cases, after a specialist consultation and a review of your scans.',
          image: '/assets/images/Homepage/Surgical.webp',
          alt: 'Spine surgery',
          points: [
            { label: 'Tubular microsurgery', to: '/treatments/surgical-treatments/tubular-microsurgery' },
            { label: 'Spinal fusion', to: '/treatments/surgical-treatments/spinal-fusion' },
            { label: 'Disc replacement', to: '/treatments/surgical-treatments/disc-replacement' },
            { label: 'Lumbar deformity surgery', to: '/treatments/surgical-treatments/lumbar-deformity-surgery' },
          ],
        },
      ],
    },
    {
      type: 'steps',
      id: 'assessment',
      title: 'How we assess your spine',
      intro: 'The pattern of your symptoms guides the next step, from simple measures to more targeted investigations.',
      image: { src: '/assets/images/medical/DSC04194-1.webp', alt: 'Doctor going through a leaflet with a patient' },
      steps: [
        { title: 'Your symptoms', body: 'What triggers your pain, what eases it, and whether it travels into the arm or leg.' },
        { title: 'Neurological assessment', body: 'We look for tingling, numbness or weakness, and for warning signs, before deciding on treatment.' },
        { title: 'Review of your scans', body: 'We go through the scans and reports you already have and ask for more only when needed.' },
        { title: 'A stepwise plan', body: 'A structured plan to reduce flare-ups and restore function.' },
      ],
    },
    {
      type: 'team',
      id: 'team',
      band: true,
      title: 'Clinical team',
      members: [
        { name: 'Dr. Miguel Baptista', role: 'Neuroradiology · Minimally Invasive Spine Intervention', profile: '/doctor/miguel-batista' },
        { name: 'Dr. Ricardo Frada', role: 'Orthopaedics, Spine · Head Surgeon', profile: '/doctor/ricardo-frada' },
        { name: 'Dr. Pedro Sousa Neves', role: 'Orthopaedics, Spine', profile: '/doctor/pedro-sousa-neves' },
        { name: 'Dr. João Ricardo Soares', role: 'Orthopaedics, Spine · Hip and Knee', profile: '/doctor/joao-ricardo-soares' },
      ],
    },
  ],
  faq: {
    title: 'Spine Centre FAQ',
    items: [
      {
        id: 'leg-pain',
        question: 'What does pain that travels into the leg mean?',
        answer:
          'Pain, tingling or numbness that travels into the leg may suggest nerve involvement. We assess neurological signs and red flags before deciding on treatment.',
      },
      {
        id: 'neck-arm',
        question: 'Can neck pain cause symptoms in the arm?',
        answer:
          'Yes. Symptoms that travel into the shoulder, arm or hand may suggest nerve irritation. We prioritise a careful neurological assessment to guide treatment safely.',
      },
      {
        id: 'nucleoplasty',
        question: 'How does nucleoplasty differ from traditional disc surgery?',
        answer:
          'Nucleoplasty is minimally invasive and aims to reduce disc pressure through a small needle-based approach. Traditional surgery is a larger procedure and is used for different indications, such as certain large herniations or neurological deficits.',
      },
      {
        id: 'scans',
        question: 'Should I bring my scans?',
        answer:
          'Yes. If you already have scans or reports, bringing them to your visit helps us avoid repeating tests.',
      },
    ],
  },
};
