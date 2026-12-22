// Content of the Algarve Skin Centre page. Rendered by src/pages/centres/CentrePage.
// Same sequence as the Pain Centre page; clinical wording and sources come from the client's doctors.
export const skinCentre = {
  slug: "algarve-skin-centre",
  name: "Algarve Skin Centre",
  path: "/algarve-skin-centre",
  meta: {
    title: "Algarve Skin Centre | Melanoma screening and mole mapping",
    description: "Melanoma screening and digital skin monitoring in Almancil, Algarve, with FotoFinder ATBM total body mapping and digital dermoscopy."
  },
  hero: {
    image: "/assets/images/medical/APC_OUTUBRO202163-min-1.webp",
    imagePosition: "50% 35%",
    tagline: "Advanced melanoma screening and digital skin monitoring.",
    cta: "Contact us"
  },
  opening: {
    title: "A dedicated centre for melanoma screening and skin monitoring",
    body: [
      "At Algarve Skin Centre, your skin is documented with total body mapping and digital dermoscopy, analysed clinically and compared over time.",
      "Most moles are harmless; monitoring is how you know which ones deserve attention."
    ]
  },
  services: [
    {
      type: "DiagnosticProcedure",
      name: "Melanoma screening"
    },
    {
      type: "DiagnosticProcedure",
      name: "Total body mapping with FotoFinder ATBM"
    },
    {
      type: "DiagnosticProcedure",
      name: "Digital dermoscopy"
    }
  ],
  specialties: [
    "Dermatologic"
  ],
  sections: [
    {
      type: "tiles",
      id: "technology",
      title: "How we document your skin",
      intro: "With FotoFinder ATBM, automated total body mapping: a camera system that photographs your skin in the same positions at every visit.",
      items: [
        {
          title: "Total body mapping",
          body: "Standardised, high-resolution photographs of your skin, taken in a sequence of set positions. Together they form a complete map: your baseline."
        },
        {
          title: "Digital dermoscopy",
          body: "Selected moles are photographed at close range with a dermoscopy camera, at magnifications such as 20x, showing pigment structures that the naked eye cannot see."
        },
        {
          title: "Comparison over time",
          body: "At each follow-up, the new images are set beside the previous ones. The software points out moles that are new or have changed, for clinical review."
        },
        {
          title: "Analysis software as a second look",
          body: "The software measures features of a photographed lesion, such as its area, diameter and border, and can calculate a score. It supports clinical judgement and never replaces it."
        },
        {
          title: "Trained professionals",
          body: "The images are captured by staff trained on the system. Interpreting them, examining your skin and deciding what to do about a lesion are for the clinical team."
        },
        {
          title: "A confidential record",
          body: "Your images are part of your clinical record, protected by medical confidentiality and data protection law. They are not used for any other purpose without your written consent."
        }
      ]
    },
    {
      type: "cards",
      id: "views",
      band: true,
      title: "One mole, three views",
      intro: "What the software shows for a single lesion. The images illustrate the method and are not a diagnosis.",
      cards: [
        {
          title: "Dermoscopic image",
          body: "A close-range photograph at 20x magnification, showing pigment structures the naked eye cannot see.",
          image: "/assets/images/centres/skin/dermoscopy-original.webp",
          alt: "Dermoscopic image of a pigmented mole at 20x magnification"
        },
        {
          title: "Detected border",
          body: "The software outlines the lesion and measures features such as its area, diameter and border.",
          image: "/assets/images/centres/skin/dermoscopy-borders.webp",
          alt: "The same mole with the border detected by the software outlined"
        },
        {
          title: "Structure map",
          body: "The internal structure is highlighted. It supports clinical judgement and never replaces it.",
          image: "/assets/images/centres/skin/dermoscopy-structure.webp",
          alt: "The same mole with its internal structure highlighted by the software"
        }
      ]
    },
    {
      type: "tiles",
      id: "limits",
      title: "What the technology does not do",
      items: [
        {
          title: "Replace the doctor",
          body: "It does not replace an examination of your whole skin by a doctor."
        },
        {
          title: "Diagnose",
          body: "When a lesion is suspicious, only removal and histology confirm what it is."
        },
        {
          title: "See covered skin",
          body: "The scalp under hair, the nails and mucous areas may need direct examination."
        },
        {
          title: "Remove all risk",
          body: "A normal screening lowers the chance of missing a change; it does not remove it."
        }
      ]
    },
    {
      type: "checklist",
      id: "why",
      band: true,
      title: "Most melanomas appear as something new",
      body: [
        "Found early, melanoma is usually treated with a small operation. About seven in ten arise as a new mark on normal skin, not from an existing mole.",
        "Change is hard to notice on your own skin. A documented baseline makes it visible: in people at higher risk, studies link this kind of monitoring to thinner melanomas at diagnosis and fewer excisions of harmless moles."
      ],
      listTitle: "Who may benefit most",
      points: [
        "Many moles, or moles of unusual appearance",
        "A previous melanoma or other skin cancer",
        "Melanoma in a close relative",
        "Fair skin that burns easily",
        "Sunburns in childhood, or sunbed use",
        "Years of outdoor work or sport"
      ],
      image: {
        src: "/assets/images/learn/DSC07790.webp",
        alt: "Close view of a person’s shoulder and upper arm"
      },
      sources: "Sources: Pampena R et al., J Am Acad Dermatol 2017;77:938-945 · Goodson AG et al., Dermatol Surg 2010;36:1087-1098 · J Dtsch Dermatol Ges 2020;18:692-697."
    },
    {
      type: "steps",
      id: "journey",
      image: {
        src: "/assets/images/medical/DSC04194-1.webp",
        alt: "Doctor going through a leaflet with a patient"
      },
      title: "What happens at your screening",
      steps: [
        {
          title: "Assessment",
          body: "We start with you: your skin type, your sun history, your family history and any mole that worries you."
        },
        {
          title: "Documentation",
          body: "Total body mapping with FotoFinder ATBM, followed by digital dermoscopy of the moles selected for closer study."
        },
        {
          title: "Clinical analysis",
          body: "The images are analysed clinically, with the analysis software as a support. Technology informs the assessment; it does not make it."
        },
        {
          title: "Discussion of results",
          body: "The findings are explained to you in plain language, with the documented lesions in front of you and in your report."
        },
        {
          title: "Follow-up planning",
          body: "You leave with a plan: when to return, what to watch at home and, if a lesion needs it, the next step."
        }
      ],
      note: "If a lesion needs clarification, it is referred for dermatological assessment or removal. Only histology, the laboratory examination of the removed tissue, can confirm or exclude melanoma.",
      intro: "A screening is a clinical appointment, not just a photo session. This is the sequence."
    },
    {
      type: "tiles",
      id: "over-time",
      title: "Your skin over time",
      intro: "A baseline today, a comparison every time you return. The interval is set individually and reviewed at every visit.",
      items: [
        {
          title: "First visit",
          body: "Your baseline map: total body mapping and dermoscopy of selected moles."
        },
        {
          title: "Between visits",
          body: "Self-checks at home. If a mole appears or changes, contact us sooner."
        },
        {
          title: "Follow-up visits",
          body: "New images are compared with the earlier ones, side by side."
        },
        {
          title: "Year after year",
          body: "A documented record of your skin, more useful with every visit."
        }
      ]
    },
    {
      type: "team",
      id: "programmes",
      band: true,
      title: "Follow-up programmes",
      intro: "Annual and six-monthly programmes are available. What each one includes is confirmed after an individual assessment; fees on request.",
      members: [
        {
          name: "Individual programme",
          body: "Regular monitoring, at the interval agreed with you after the first screening.",
          points: [
            "Total body mapping at each visit",
            "Digital dermoscopy whenever it is needed",
            "Every visit compared with the previous ones"
          ]
        },
        {
          name: "Family programme",
          body: "Monitoring for two or more members of the same household, with visits arranged together.",
          points: [
            "Each person assessed according to age and risk",
            "Total body mapping and dermoscopy when indicated",
            "Sun-protection advice for every age"
          ]
        }
      ]
    },
    {
      type: "checklist",
      id: "families",
      flip: true,
      title: "Healthy skin is a family commitment",
      body: [
        "Skin type, the number of moles and the risk of melanoma run in families, and so do sun habits. Young children rarely need imaging: for them, sun protection matters most."
      ],
      listTitle: "Sun habits for every age",
      points: [
        "Seek shade in the middle of the day",
        "Cover up: clothing, a hat and sunglasses",
        "Use a broad-spectrum sunscreen, SPF 30 or higher, and reapply it",
        "Avoid sunbeds",
        "Check your skin regularly and note what changes"
      ],
      image: {
        src: "/assets/images/illustrative/mood-disorders-min.webp",
        alt: "Older couple smiling together"
      }
    },
    {
      type: "team",
      id: "team",
      band: true,
      title: "Clinical team",
      members: [
        {
          name: "Imaging and documentation",
          body: "Staff trained on the FotoFinder system capture the images and document the moles selected for dermoscopy."
        },
        {
          name: "Clinical assessment",
          body: "Your history, your skin and your images are assessed clinically, and the follow-up plan is agreed with you."
        },
        {
          name: "Dermatology and surgery",
          body: "When a lesion needs it, you are referred for dermatological assessment or surgical removal, with histology."
        }
      ]
    }
  ],
  faq: {
    title: "Skin Screening FAQ",
    items: [
      {
        id: "q1",
        question: "Who should consider melanoma screening?",
        answer: "Adults with many moles or unusual moles, fair skin that burns easily, a history of sunburn or sunbed use, a previous skin cancer or a close relative with melanoma benefit most. If you are unsure, the first assessment tells you whether monitoring makes sense for you, and how often."
      },
      {
        id: "q2",
        question: "Is the examination uncomfortable?",
        answer: "No. It is photography: there are no needles and no radiation. The images are taken in a private room, in your underwear, by a trained member of staff, and dermoscopy is a camera placed gently on the skin."
      },
      {
        id: "q3",
        question: "How long does a screening take?",
        answer: "The photographs themselves take a few minutes. The length of the whole appointment depends on how many moles need dermoscopy, and the time is confirmed with you in advance."
      },
      {
        id: "q4",
        question: "How often should I repeat it?",
        answer: "There is no single answer. For many adults an annual review is reasonable; people at higher risk may be advised to return every six months, and others need it less often. The interval is agreed with you after each visit."
      },
      {
        id: "q5",
        question: "When do I get my results?",
        answer: "The findings are explained to you by the clinical team and you receive a report with the documented lesions. If something needs further assessment, you are told what the next step is, and it is arranged with you."
      },
      {
        id: "q6",
        question: "Does FotoFinder diagnose melanoma?",
        answer: "No. It documents, measures and compares, and its analysis software supports the clinical assessment. Only histology, the laboratory examination of a removed lesion, can confirm or exclude melanoma."
      },
      {
        id: "q7",
        question: "What are the limits of skin mapping?",
        answer: "No screening method finds every melanoma. Areas such as the scalp under hair, the nails and mucous areas may need direct examination, and a normal result is not a guarantee: a mole that changes between visits should be shown without waiting."
      },
      {
        id: "q8",
        question: "Is screening suitable for children and teenagers?",
        answer: "Young children rarely need imaging; sun protection and attention to anything unusual matter most. For teenagers, mapping can make sense when there are many moles or a family history of melanoma. Each case is assessed individually."
      }
    ]
  }
};
