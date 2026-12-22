// Content of the Algarve Migraine & Neurotherapy Centre page: the base for every centre.
export const migraineCentre = {
  slug: 'algarve-migraine-centre',
  name: 'Algarve Migraine & Neurotherapy Centre',
  path: '/algarve-migraine-neurotherapy-centre',
  meta: {
    title: 'Algarve Migraine & Neurotherapy Centre | Algarve Pain Centre',
    description:
      'Botulinum toxin and neuromodulation treatments for chronic migraine, movement disorders and facial pain at the Algarve Migraine & Neurotherapy Centre in Almancil, Algarve.',
  },
  hero: {
    image: '/assets/images/medical/DSC04718.webp',
    imagePosition: '50% 25%',
    tagline:
      'Advanced botulinum toxin and neuromodulation treatments for chronic migraine, movement disorders and facial pain.',
    cta: 'Contact us',
  },
  opening: {
    title: 'A dedicated centre for migraine and neurotherapy',
    body: [
      'The Algarve Migraine & Neurotherapy Centre offers expert treatment for chronic migraine, movement disorders, dystonia, myofascial pain, trigeminal neuralgia, hemifacial spasm and blepharospasm, using therapeutic botulinum toxin and advanced neuromodulation techniques.',
      'Care is delivered with ultrasound-guided precision and coordinated with our Pain, Sports and Stroke Medicine teams across non-invasive, minimally invasive and surgical pathways.',
    ],
  },
  specialties: ['Neurologic'],
  sections: [
    {
      type: 'tiles',
      id: 'conditions',
      title: 'Conditions we treat',
      items: [
        {
          title: 'Chronic migraine',
          body: 'Preventive botulinum toxin protocols to reduce the frequency and intensity of chronic migraine.',
        },
        {
          title: 'Movement disorders',
          body: 'Assessment and targeted, ultrasound-guided treatment of disabling movement disorders.',
        },
        {
          title: 'Dystonia',
          body: 'Botulinum toxin for cervical and focal dystonias to ease sustained, involuntary muscle contractions.',
        },
        {
          title: 'Myofascial pain',
          body: 'Precise, image-guided treatment of trigger points and persistent myofascial pain.',
        },
        {
          title: 'Trigeminal neuralgia',
          body: 'Care pathways for facial nerve pain, coordinated with the wider medical team.',
        },
        {
          title: 'Hemifacial spasm',
          body: 'Botulinum toxin to relieve involuntary contractions on one side of the face.',
        },
        {
          title: 'Blepharospasm',
          body: 'Treatment of involuntary eyelid spasms to restore comfort and everyday function.',
        },
      ],
    },
    {
      type: 'steps',
      id: 'treatment',
      band: true,
      title: 'How botulinum toxin treatment works',
      intro: 'The injection temporarily blocks the nerve signals that make muscles contract, which relaxes them and reduces discomfort.',
      image: { src: '/assets/images/botulin-toxin-injection/ChronicMigraine.webp', alt: 'Person with a migraine' },
      steps: [
        { title: 'Preparation', body: 'The area to be treated is cleaned, and local anaesthesia may be applied to minimise discomfort.' },
        { title: 'Injection', body: 'A thin needle is used to treat the target muscles. The number of injections depends on the condition.' },
        { title: 'Observation', body: 'The area is observed briefly to make sure there are no immediate reactions.' },
        { title: 'Gradual relief', body: 'Effects are usually noticeable within a few days and reach full effect within two weeks.' },
      ],
      note:
        'Seek urgent medical attention for a “worst-ever” headache, a sudden thunderclap headache, new neurological symptoms, or headache with fever or neck stiffness.',
    },
    {
      type: 'tiles',
      id: 'related',
      title: 'Read more',
      items: [
        {
          title: 'Head pain',
          body: 'Migraine, tension-type, cluster and neck-related headache, and how we tell them apart.',
          to: '/specialities/pain-medicine/head-pain',
        },
        {
          title: 'Facial pain',
          body: 'Facial pain and neuralgia can be intense, but often respond to targeted care.',
          to: '/specialities/pain-medicine/facial-pain',
        },
        {
          title: 'Botulinum toxin injection',
          body: 'The procedure in detail: what to expect, benefits and recovery.',
          to: '/treatments/minimally-invasive-treatments/botulin-toxin-injection',
        },
      ],
    },
    {
      type: 'lead',
      id: 'clinical-lead',
      band: true,
      eyebrow: 'Clinical lead',
      title: 'Dr. Gisela Henriques Leandro',
      body: [
        'A specialist in Physical and Rehabilitation Medicine (Physiatrist) with expertise in ultrasound-guided interventional procedures and the specialised treatment of spasticity, dystonia and chronic migraine.',
        'She holds an Integrated Master’s Degree in Medicine (University of Lisbon), a Postgraduate Degree in Sports Medicine (University of Porto) and a Master’s Degree in Musculoskeletal Ultrasound and Ultrasound-Guided Interventional Procedures. She coordinates the Ultrasound-Guided Interventional Unit (Pain and Spasticity) and the Physiatry–Spasticity Consultation at Faro Hospital, directs the Medical Department at the Cerebral Palsy Centre of Beja, and teaches at the University of Algarve.',
      ],
      profile: '/doctor/gisela-leandro',
    },
  ],
  faq: {
    title: 'Migraine & Neurotherapy FAQ',
    items: [
      {
        id: 'duration',
        question: 'How long does the relief last?',
        answer:
          'Most patients experience relief lasting 3–6 months. Your clinician can suggest an appropriate schedule for repeat treatments based on your goals and response.',
      },
      {
        id: 'painful',
        question: 'Is the procedure painful?',
        answer:
          'Discomfort is usually mild and brief. You may feel a small pinch or pressure, and some soreness can occur at the injection site for a short time.',
      },
      {
        id: 'side-effects',
        question: 'Are there any side effects?',
        answer:
          'Side effects are often mild and temporary, such as local soreness or bruising. Depending on the muscle treated, temporary weakness can occur. Your clinician will review rare risks and warning signs.',
      },
      {
        id: 'activities',
        question: 'How soon can I return to normal activities?',
        answer:
          'Most people return to normal activities the same day. If you feel sore, you may prefer lighter activity for 24–48 hours.',
      },
      {
        id: 'diary',
        question: 'How can I prepare for my consultation?',
        answer:
          'Keep a simple headache diary for 2–4 weeks, with frequency, duration, triggers and medication use. It improves diagnostic accuracy and treatment selection.',
      },
    ],
  },
};
