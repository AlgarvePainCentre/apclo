// Content of the Algarve Knee & Hip Centre page. Rendered by src/pages/centres/CentrePage.
// Same sequence as the Pain Centre page; clinical wording and sources come from the client's doctors.
export const kneeHipCentre = {
  slug: "algarve-knee-hip-centre",
  name: "Algarve Knee & Hip Centre",
  path: "/algarve-knee-hip-centre",
  meta: {
    title: "Algarve Knee & Hip Centre | Knee and hip pain treatment",
    description: "Knee and hip osteoarthritis care in Almancil, Algarve: specialist assessment, non-surgical treatment, guided injections, radiofrequency, joint replacement."
  },
  hero: {
    image: "/assets/images/Hero/Physiotherapy.webp",
    imagePosition: "60% 40%",
    tagline: "Advanced knee and hip care, personally coordinated.",
    cta: "Contact us"
  },
  opening: {
    title: "A dedicated centre for knee and hip care",
    body: [
      "Not every arthritic hip or knee needs surgery. Every patient deserves a rigorous assessment and a clear plan, and the same team takes you from diagnosis to recovery.",
      "The centre is dedicated to degenerative conditions of the hip and knee in adults, most often from the age of 50. Acute sports injuries are outside its scope."
    ]
  },
  services: [
    {
      type: "DiagnosticProcedure",
      name: "Knee and hip osteoarthritis assessment"
    },
    {
      type: "TherapeuticProcedure",
      name: "Image-guided joint injections"
    },
    {
      type: "TherapeuticProcedure",
      name: "Radiofrequency of the genicular and hip articular nerves"
    },
    {
      type: "SurgicalProcedure",
      name: "Total hip replacement"
    },
    {
      type: "SurgicalProcedure",
      name: "Total knee replacement"
    }
  ],
  specialties: [
    "Musculoskeletal",
    "Surgical"
  ],
  sections: [
    {
      type: "tiles",
      id: "conditions",
      title: "Knee and hip conditions we treat",
      items: [
        {
          title: "Knee pain",
          body: "Pain on stairs, slopes or after walking, swelling, or a knee that gives way.",
          to: "/specialities/pain-medicine/knee-pain"
        },
        {
          title: "Hip pain",
          body: "Pain in the groin, the front of the thigh or the buttock, and stiffness after rest.",
          to: "/specialities/pain-medicine/hip-and-groin-pain"
        },
        {
          title: "Knee osteoarthritis",
          body: "Also called gonarthrosis. It usually builds up slowly, with a knee you trust a little less."
        },
        {
          title: "Hip osteoarthritis",
          body: "Also called coxarthrosis. It can make shoes, socks or getting out of a car difficult."
        },
        {
          title: "Pain that persists after treatment",
          body: "A new assessment when earlier treatment has not brought enough relief."
        },
        {
          title: "Second opinions",
          body: "A review of your examination, your imaging and the options proposed to you."
        }
      ]
    },
    {
      type: "cards",
      id: "treatments",
      band: true,
      title: "How we treat the knee and hip",
      intro: "From least to most invasive, with the benefits, limits and risks of each option explained before any decision.",
      cards: [
        {
          title: "Non-surgical treatment",
          body: "Where treatment starts for most people, and for many it stays that way.",
          image: "/assets/images/Homepage/NonInvasive.webp",
          alt: "Non-surgical treatment",
          points: [
            {
              label: "Exercise",
              to: "/treatments/non-invasive-treatments/exercise"
            },
            {
              label: "Physiotherapy",
              to: "/treatments/non-invasive-treatments/physiotherapy"
            },
            {
              label: "Corticosteroid injection",
              to: "/treatments/minimally-invasive-treatments/intra-articular-corticosteroids-injection"
            },
            {
              label: "Platelet-rich plasma injection",
              to: "/treatments/minimally-invasive-treatments/platelets-rich-plasma-injection"
            }
          ]
        },
        {
          title: "Interventional treatment",
          body: "For pain that persists, after a diagnostic test block of the nerves that carry it.",
          image: "/assets/images/Homepage/MinimallyInvasive.webp",
          alt: "Interventional treatment",
          points: [
            {
              label: "Radiofrequency",
              to: "/treatments/minimally-invasive-treatments/radiofrequency"
            },
            "Genicular nerves of the knee",
            "Articular nerves of the hip"
          ]
        },
        {
          title: "Joint replacement surgery",
          body: "When it is the right answer, planned and followed by the same team.",
          image: "/assets/images/Homepage/Surgical.webp",
          alt: "Joint replacement surgery",
          points: [
            "Total knee replacement",
            "Total hip replacement"
          ]
        }
      ],
      note: "Every treatment is proposed after an individual assessment. No treatment can be guaranteed to work for every patient."
    },
    {
      type: "tiles",
      id: "suitability",
      title: "Who each treatment may suit",
      intro: "The decision is shared, after an assessment with the options explained side by side.",
      items: [
        {
          title: "Non-surgical treatment",
          body: "People at any stage of osteoarthritis, especially with mild to moderate symptoms, when surgery is not wanted or not advisable, or while preparing for an operation."
        },
        {
          title: "Interventional treatment",
          body: "People with persistent pain who have not improved enough with non-surgical treatment, who are not candidates for surgery or who prefer to postpone it."
        },
        {
          title: "Joint replacement surgery",
          body: "People with advanced osteoarthritis on imaging, whose pain or limitation remains substantial after non-surgical treatment, and whose general health allows surgery."
        }
      ]
    },
    {
      type: "checklist",
      id: "assessment",
      band: true,
      title: "Osteoarthritis is common. The plan is personal.",
      body: [
        "What an X-ray shows and what a person feels do not always match. That is why the decision about treatment starts with you: your symptoms, your examination and what you want to be able to do."
      ],
      listTitle: "What the first assessment covers",
      points: [
        "Your history and your goals",
        "Examination of the joint, your gait and function",
        "Review of the imaging you already have",
        "Ultrasound, when it adds information",
        "Options explained, with benefits and limits",
        "A written plan"
      ],
      image: {
        src: "/assets/images/medical/DSC04129.webp",
        alt: "Doctor talking with a patient at a desk"
      }
    },
    {
      type: "steps",
      id: "method",
      image: {
        src: "/assets/images/medical/DSC01735.webp",
        alt: "Two doctors reviewing scans on a screen"
      },
      title: "Four steps, one team",
      steps: [
        {
          title: "Consultation & assessment",
          body: "Your history, your examination and the imaging you already have are reviewed in one unhurried appointment. We ask what you want to get back to."
        },
        {
          title: "Diagnosis & treatment planning",
          body: "You receive a clear diagnosis and a written plan that sets out the options, from non-surgical to surgical, with their benefits, limits and risks."
        },
        {
          title: "Minimally invasive treatment or surgery",
          body: "The plan is carried out by the same team: rehabilitation and injections, radiofrequency or, when it is the right answer, joint replacement."
        },
        {
          title: "Recovery & follow-up",
          body: "Rehabilitation and review appointments are scheduled in advance, and the plan is adjusted to how you respond."
        }
      ],
      intro: "The same pathway for every patient, with a plan that is yours alone.",
      note: "Clinical coordination supports all four steps: one team and one point of contact, from the first call to the last review."
    },
    {
      type: "tiles",
      id: "coordination",
      title: "Personally coordinated, from diagnosis to recovery",
      intro: "When consultations, exams, decisions and follow-up are coordinated by one team, less is lost between steps and you always know what happens next.",
      items: [
        {
          title: "Consultations and exams",
          body: "Scheduled for you, in a sensible order and in as few visits as possible."
        },
        {
          title: "Clear communication",
          body: "One contact answers your questions at each step, in English or Portuguese."
        },
        {
          title: "Treatment and surgery planned",
          body: "Dates and hospital admission are organised around your plan and your calendar."
        },
        {
          title: "Preparing for your procedure",
          body: "Written instructions, pre-operative tests and what to arrange at home."
        },
        {
          title: "International patients",
          body: "Reports in English and care planned around your stays in the Algarve."
        },
        {
          title: "Follow-up and rehabilitation",
          body: "Review appointments and rehabilitation are arranged in advance."
        }
      ]
    },
    {
      type: "team",
      id: "team",
      band: true,
      title: "Clinical team",
      members: [
        {
          name: "Dr. Miguel Costa",
          role: "Physical and Rehabilitation Medicine · Sports Medicine · Pain Medicine",
          body: "Coordinator of the Algarve Pain Centre. Leads assessment, non-surgical treatment and image-guided interventional procedures.",
          profile: "/doctor/miguel-costa"
        },
        {
          name: "Dr. Tiago Bessa",
          role: "Specialist in Orthopaedics",
          body: "Responsible for surgical opinions and for hip and knee replacement surgery.",
          profile: "/doctor/tiago-bessa"
        }
      ]
    }
  ],
  faq: {
    title: "Knee & Hip FAQ",
    items: [
      {
        id: "q1",
        question: "Does hip or knee osteoarthritis always end in surgery?",
        answer: "No. Many people manage osteoarthritis for years, or for life, with exercise, weight management when relevant, medication and, in some cases, injections or radiofrequency. Joint replacement is considered when pain and loss of function remain substantial despite well-conducted non-surgical treatment."
      },
      {
        id: "q2",
        question: "What non-surgical treatments are there for knee and hip osteoarthritis?",
        answer: "A structured plan of exercise and rehabilitation, a review of pain medication, image-guided corticosteroid injections and, when indicated, orthobiologic injections such as platelet-rich plasma (PRP). Which of these makes sense for you is decided after the assessment."
      },
      {
        id: "q3",
        question: "Do PRP injections regenerate cartilage?",
        answer: "There is no reliable evidence that PRP or other orthobiologics regrow cartilage. Trials disagree on how much they reduce pain in knee osteoarthritis, and international guidelines remain cautious. We explain what is known, and what is not, before you decide."
      },
      {
        id: "q4",
        question: "What is genicular nerve radiofrequency ablation?",
        answer: "A needle procedure, performed under image guidance and local anaesthetic, that uses heat to interrupt the small sensory nerves carrying pain from the knee. It is considered when knee osteoarthritis pain persists despite other treatment, and only after a test block has clearly reduced the pain. Relief typically lasts for months, and the procedure can be repeated."
      },
      {
        id: "q5",
        question: "When is a hip or knee replacement the right option?",
        answer: "When osteoarthritis is advanced, pain or limitation remain substantial after appropriate non-surgical treatment, and your general health allows surgery. The decision is shared: the surgeon explains the expected benefit, the risks and the alternatives, and you decide with that information."
      },
      {
        id: "q6",
        question: "I live abroad, or spend part of the year in the Algarve. Can my care be organised around that?",
        answer: "Yes. Consultations, exams, procedures and follow-up are planned around your stays, communication is in English or Portuguese, and you receive written reports to share with your doctor at home."
      },
      {
        id: "q7",
        question: "What should I bring to the first appointment?",
        answer: "Any X-rays, MRI scans and reports you already have, a list of your medication and a note of the treatments you have tried. If new imaging is needed, it is requested after the assessment, not before."
      },
      {
        id: "q8",
        question: "Where is the centre?",
        answer: "Consultations take place at Algarve Pain Centre, Av. José dos Santos Farias 2B, Almancil: close to Vale do Lobo and Quinta do Lago, and within easy reach of Loulé, Vilamoura and Faro."
      },
      {
        id: "q9",
        question: "What are the limits and risks of injections?",
        answer: "None of these treatments reverses osteoarthritis, and orthobiologics have not been shown to regrow cartilage; international guidelines remain cautious about their role. Injections carry a small risk of a temporary pain flare, bleeding or infection, and corticosteroid injections should not be repeated often."
      },
      {
        id: "q10",
        question: "What are the limits and risks of radiofrequency?",
        answer: "Not everyone responds, and nerves recover with time, so pain can return; the procedure can be repeated. The evidence is stronger for the knee than for the hip. Temporary soreness or numbness can occur and, rarely, bleeding, infection or a skin burn."
      },
      {
        id: "q11",
        question: "What can I expect after a joint replacement?",
        answer: "Most people have much less pain and better function afterwards. Recovery takes months, not weeks, and rehabilitation is part of the treatment. In large registry studies, about six in ten hip replacements and eight in ten total knee replacements were still in place after 25 years."
      },
      {
        id: "q12",
        question: "What are the limits and risks of joint replacement?",
        answer: "A replaced joint is not a natural joint, and some people keep some pain or stiffness, more often after knee than after hip replacement. Risks include infection, blood clots, dislocation of the hip, loosening of the implant and, sometimes, a further operation. They are discussed in detail before you consent."
      }
    ],
    sources: "Sources: NICE guideline NG226, Osteoarthritis in over 16s (2022) · Kolasinski SL et al., Arthritis Care Res 2020;72:149-162 · Bennell KL et al., JAMA 2021;326:2021-2030 · Evans JT et al., Lancet 2019;393:647-654 and 655-663 · Beswick AD et al., BMJ Open 2012;2:e000435."
  }
};
