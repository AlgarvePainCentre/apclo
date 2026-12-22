// Content of the Algarve Pain Centre page. Texts come from the speciality pages it links to.
const area = (title, slug, body) => ({ title, body, to: `/specialities/pain-medicine/${slug}` });

export const painCentre = {
  slug: 'algarve-pain-centre',
  name: 'Algarve Pain Centre',
  path: '/algarve-pain-centre',
  meta: {
    title: 'Pain medicine centre in Almancil | Algarve Pain Centre',
    description:
      'Pain medicine in Almancil, Algarve: assessment and treatment by area of pain, with integrated rehabilitation and long-term care planning.',
  },
  hero: {
    image: '/assets/images/medical/DSC05030.webp',
    imagePosition: '60% 40%',
    tagline: 'Evidence-based pain medicine with integrated rehabilitation and long-term care planning.',
    cta: 'Contact us',
  },
  opening: {
    title: 'A dedicated centre for pain medicine',
    body: [
      'Algarve Pain Centre treats acute and chronic pain with a stepped approach: non-invasive care first, image-guided minimally invasive procedures when appropriate, and surgery only when indicated.',
      'Pain, Sports and Stroke Medicine work as one team here, together with our specialist centres.',
    ],
  },
  specialties: ['Musculoskeletal'],
  sections: [
    {
      type: 'tiles',
      id: 'areas',
      title: 'Areas of pain we treat',
      items: [
        area('Head pain', 'head-pain', 'Headache syndromes can be disabling, but many respond to targeted diagnosis and treatment.'),
        area('Cervical spine pain', 'cervical-spine-pain', 'Neck pain can cause stiffness, headaches and difficulty with everyday activities.'),
        area('Lumbar spine pain', 'lumbar-spine-pain', 'Lower back pain can limit movement, sleep and confidence in everyday activities.'),
        area('Shoulder pain', 'shoulder-pain', 'Shoulder pain can make dressing or reaching overhead feel difficult.'),
        area('Hand and elbow pain', 'hand-and-elbow-pain', 'Pain in the hand or elbow can affect grip strength, work and sport.'),
        area('Hip and groin pain', 'hip-and-groin-pain', 'Pain around the hip or groin can make walking, sport and rest uncomfortable.'),
        area('Knee pain', 'knee-pain', 'Knee pain can make stairs, sport and even short walks feel demanding.'),
        area('Thoracic wall pain', 'thoracic-wall-pain', 'Pain in the chest wall is often linked to posture, joints or nerves.'),
        area('Abdominal wall pain', 'abdominal-wall-pain', 'Localised abdominal wall pain can mimic internal problems but often has treatable causes.'),
        area('Pelvic and gynaecological pain', 'pelvic-and-gynaecological', 'Persistent pelvic pain can affect daily life, relationships and wellbeing.'),
        area('Facial pain', 'facial-pain', 'Facial pain and neuralgia can be intense, but often respond to targeted care.'),
        area('Foot and ankle pain', 'foot-and-ankle-pain', 'Pain in the foot or ankle can limit walking, running and balance on uneven ground.'),
      ],
    },
    {
      type: 'cards',
      id: 'treatments',
      band: true,
      title: 'How we treat pain',
      intro: 'We start with the least invasive option that suits you and only go further when it is needed.',
      cards: [
        {
          title: 'Non-invasive treatments',
          body: 'The first step for most people: medication, rehabilitation and support that help you move and recover.',
          image: '/assets/images/Homepage/NonInvasive.webp',
          alt: 'Non-invasive pain treatment',
          points: [
            { label: 'Physiotherapy', to: '/treatments/non-invasive-treatments/physiotherapy' },
            { label: 'Pharmacological pain management', to: '/treatments/non-invasive-treatments/pharmacological-pain-management' },
            { label: 'Osteopathy', to: '/treatments/non-invasive-treatments/osteopathy' },
            { label: 'Exercise', to: '/treatments/non-invasive-treatments/exercise' },
          ],
        },
        {
          title: 'Minimally invasive treatments',
          body: 'Image-guided procedures that act on the source of the pain and support rehabilitation.',
          image: '/assets/images/Homepage/MinimallyInvasive.webp',
          alt: 'Minimally invasive pain treatment',
          points: [
            { label: 'Radiofrequency', to: '/treatments/minimally-invasive-treatments/radiofrequency' },
            { label: 'Peripheral nerve block', to: '/treatments/minimally-invasive-treatments/peripheral-nerve-block' },
            { label: 'Platelet-rich plasma injection', to: '/treatments/minimally-invasive-treatments/platelets-rich-plasma-injection' },
            { label: 'Botulinum toxin injection', to: '/treatments/minimally-invasive-treatments/botulin-toxin-injection' },
          ],
        },
        {
          title: 'Surgical treatments',
          body: 'Only when indicated, with our spine and orthopaedic surgeons.',
          image: '/assets/images/Homepage/Surgical.webp',
          alt: 'Surgical treatment',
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
      id: 'first-visit',
      title: 'What to expect at your first visit',
      intro: 'Enough time to understand your pain before deciding how to treat it.',
      image: { src: '/assets/images/medical/DSC04194-1.webp', alt: 'Doctor going through a leaflet with a patient' },
      steps: [
        { title: 'Your history', body: 'A detailed discussion of your symptoms and how they affect your life.' },
        { title: 'Examination', body: 'A physical examination and a review of the scans and reports you already have.' },
        { title: 'Explanation', body: 'A clear explanation of your condition and the immediate steps.' },
        { title: 'Your plan', body: 'A longer-term plan tailored to your goals.' },
      ],
    },
    {
      type: 'team',
      id: 'team',
      band: true,
      title: 'Clinical team',
      members: [
        { name: 'Dr. Miguel Costa', role: 'Clinical Director · Physical Rehabilitation · Sports Medicine', profile: '/doctor/miguel-costa' },
        { name: 'Dr. Gisela Leandro', role: 'Pain Medicine and Sports Medicine', profile: '/doctor/gisela-leandro' },
        { name: 'Dr. Javier Duran', role: 'Chronic Pain Consultant · Anaesthetist', profile: '/doctor/javier-duran' },
        { name: 'Dr. Edgar Semedo', role: 'Chronic Pain Consultant · Anaesthetist', profile: '/doctor/edgar-semedo' },
      ],
    },
  ],
  faq: {
    title: 'Pain Centre FAQ',
    items: [
      {
        id: 'conditions',
        question: 'What types of pain do you treat?',
        answer:
          'We treat a wide range of conditions including spine pain, joint pain, nerve pain, headaches, sports injuries and post-stroke symptoms. If you are unsure whether your condition fits, our team can review your situation and guide you to the right specialist.',
      },
      {
        id: 'referral',
        question: 'Do I need a referral?',
        answer:
          'A formal referral is not always required. Many patients contact us directly, while others are referred by their family doctor or another specialist. If you already have scans or reports, bringing them to your visit helps us avoid repeating tests.',
      },
      {
        id: 'international',
        question: 'Do you see international patients visiting the Algarve?',
        answer:
          'Yes. We regularly care for patients who live abroad or spend part of the year in Portugal. We can help you coordinate appointments and treatment around your travel schedule, and we share information with your doctors at home when needed.',
      },
    ],
  },
};
