import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import usePageMeta from '../../../app/usePageMeta';
import { SITE_ORIGIN } from '../../../utils/site';
import { serializeJsonForHtmlScript } from '../../../utils/security';
import { TreatmentFaq } from '../../treatments/components/detail/TreatmentFaq';
import './CentrePage.css';

/*
 * Shared page for the specialist centres. Each centre supplies its content
 * (src/data/centrePages/*); this file decides how every kind of section looks,
 * so all centres keep the same Algarve Pain Centre style.
 */

const CLINIC_NAME = 'Algarve Pain Centre';
const ADDRESS = 'Av. José dos Santos Farias 2B, 8135-167 Almancil, Algarve';

const contactPath = (centre) => `/contact?centre=${centre.slug}#contact-form`;

function buildClinicJsonLd(centre) {
  const url = `${SITE_ORIGIN}${centre.path}`;
  return serializeJsonForHtmlScript({
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    '@id': `${url}#clinic`,
    name: centre.name,
    url,
    description: centre.meta.description,
    telephone: '+351915915001',
    email: 'info@algarvepaincentre.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Av. José dos Santos Farias 2B',
      postalCode: '8135-167',
      addressLocality: 'Almancil',
      addressRegion: 'Faro',
      addressCountry: 'PT',
    },
    ...(centre.name !== CLINIC_NAME && {
      parentOrganization: { '@type': 'MedicalClinic', name: CLINIC_NAME, url: `${SITE_ORIGIN}/` },
    }),
    medicalSpecialty: centre.specialties.map((name) => `https://schema.org/${name}`),
    availableService: centre.services?.map(({ type, name }) => ({ '@type': type, name })),
  });
}

function buildBreadcrumbJsonLd(centre) {
  return serializeJsonForHtmlScript({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
      { '@type': 'ListItem', position: 2, name: centre.name, item: `${SITE_ORIGIN}${centre.path}` },
    ],
  });
}

/* Photo shown when the page is shared; the site-wide one returns on leaving. */
function useShareImage(centre) {
  useEffect(() => {
    const image = `${SITE_ORIGIN}/assets/images/centres/share/${centre.slug}.jpg`;
    const values = {
      'og:image': image,
      'og:image:alt': centre.name,
      'twitter:image': image,
      'twitter:image:alt': centre.name,
    };
    const restore = Object.entries(values).map(([property, content]) => {
      const tag = document.head.querySelector(`meta[property="${property}"]`);
      const previous = tag?.getAttribute('content');
      tag?.setAttribute('content', content);
      return () => tag?.setAttribute('content', previous);
    });
    return () => restore.forEach((undo) => undo());
  }, [centre]);
}

function SectionHeader({ section }) {
  return (
    <header className="centre-header">
      {section.eyebrow && <p className="centre-eyebrow">{section.eyebrow}</p>}
      <h2 className="centre-title" id={`${section.id}-title`}>
        {section.title}
      </h2>
      {section.intro && <p className="centre-intro">{section.intro}</p>}
    </header>
  );
}

function BulletList({ items }) {
  return (
    <ul className="centre-bullets">
      {items.map((item) => (
        <li key={item.label ?? item}>
          {item.to ? (
            <Link to={item.to} className="centre-link">
              {item.label}
            </Link>
          ) : (
            item
          )}
        </li>
      ))}
    </ul>
  );
}

function RequestLink({ centre, children }) {
  return (
    <Link to={contactPath(centre)} className="centre-cta">
      {children}
    </Link>
  );
}

function Cards({ section }) {
  return (
    <>
      <SectionHeader section={section} />
      <div className="centre-cards">
        {section.cards.map((card) => (
          <article key={card.title} className="centre-card">
            <img className="centre-card-image" src={card.image} alt={card.alt} loading="lazy" decoding="async" />
            <div className="centre-card-body">
              <h3 className="centre-subtitle">{card.title}</h3>
              <p className="centre-text">{card.body}</p>
              {card.points && <BulletList items={card.points} />}
            </div>
          </article>
        ))}
      </div>
      {section.note && <p className="centre-note">{section.note}</p>}
    </>
  );
}

/* Numbered line, as on the treatment pages: heading on the left, steps on the right. */
function Steps({ section }) {
  return (
    <div className="centre-journey">
      <div>
        <SectionHeader section={section} />
        <img className="centre-photo" src={section.image.src} alt={section.image.alt} loading="lazy" decoding="async" />
      </div>
      <div>
        <ol className="centre-steps">
          {section.steps.map((step) => (
            <li key={step.title} className="centre-step">
              <h3 className="centre-step-title">{step.title}</h3>
              <p className="centre-text">{step.body}</p>
            </li>
          ))}
        </ol>
        {section.note && <p className="centre-note">{section.note}</p>}
      </div>
    </div>
  );
}

/* Text and a checklist beside a photo, on the same grid as the steps. */
function Checklist({ section }) {
  return (
    <div className={`centre-journey${section.flip ? ' centre-journey--flip' : ''}`}>
      <div>
        <SectionHeader section={section} />
        {section.body.map((paragraph) => (
          <p key={paragraph} className="centre-text">
            {paragraph}
          </p>
        ))}
        <h3 className="centre-subtitle centre-list-title">{section.listTitle}</h3>
        <BulletList items={section.points} />
        {section.sources && <p className="centre-sources">{section.sources}</p>}
      </div>
      <img className="centre-photo" src={section.image.src} alt={section.image.alt} loading="lazy" decoding="async" />
    </div>
  );
}

/* White cards with a title and a short text; the whole card is a link when it has one. */
function TileList({ items }) {
  // Pick the number of columns that fills the rows best.
  const wide = items.length === 4 || (items.length > 6 && items.length % 4 !== 1);
  return (
    <ul className={`centre-tiles${wide ? ' centre-tiles--four' : ''}`} role="list">
      {items.map((item) => (
        <li key={item.title}>
          <h3 className="centre-row-title">{item.to ? <Link to={item.to}>{item.title}</Link> : item.title}</h3>
          <p className="centre-text">{item.body}</p>
        </li>
      ))}
    </ul>
  );
}

function Tiles({ section }) {
  return (
    <>
      <SectionHeader section={section} />
      <TileList items={section.items} />
    </>
  );
}

/* One doctor, in a white panel. */
function Lead({ section }) {
  return (
    <div className="centre-panel">
      <SectionHeader section={section} />
      {section.body.map((paragraph) => (
        <p key={paragraph} className="centre-text">
          {paragraph}
        </p>
      ))}
      <Link to={section.profile} className="centre-link">
        View full profile<span className="centre-visually-hidden"> of {section.title}</span>
      </Link>
    </div>
  );
}

function Team({ section }) {
  return (
    <>
      <SectionHeader section={section} />
      <ul className="centre-team" role="list">
        {section.members.map((member) => (
          <li key={member.name} className="centre-panel">
            <h3 className="centre-subtitle">{member.name}</h3>
            {member.role && <p className="centre-kicker">{member.role}</p>}
            {member.body && <p className="centre-text">{member.body}</p>}
            {member.points && <BulletList items={member.points} />}
            {member.registration && <p className="centre-sources">{member.registration}</p>}
            {member.profile && (
              <Link to={member.profile} className="centre-link">
                View full profile<span className="centre-visually-hidden"> of {member.name}</span>
              </Link>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}

const SECTION_TYPES = {
  tiles: Tiles,
  lead: Lead,
  cards: Cards,
  steps: Steps,
  checklist: Checklist,
  team: Team,
};

export default function CentrePage({ centre }) {
  usePageMeta(centre.meta);
  useShareImage(centre);
  const { hero, opening } = centre;

  return (
    <div className="centre-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: buildClinicJsonLd(centre) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: buildBreadcrumbJsonLd(centre) }}
      />

      <section className="centre-hero">
        {/* Decorative: the page title carries the meaning. */}
        <picture>
          <source media="(max-width: 480px)" srcSet={`/assets/images/centres/hero/${centre.slug}.webp`} />
          <img
            className="centre-hero-image"
            src={hero.image}
            alt=""
            style={{ objectPosition: hero.imagePosition }}
            fetchPriority="high"
          />
        </picture>
        <div className="centre-inner">
          <p className="centre-eyebrow">Specialist centre</p>
          <h1 className="centre-hero-title">{centre.name}</h1>
          <p className="centre-hero-tagline">{hero.tagline}</p>
          <RequestLink centre={centre}>{hero.cta}</RequestLink>
        </div>
      </section>

      <section className="centre-section" aria-labelledby="centre-opening-title">
        <div className="centre-inner">
          <header className="centre-header">
            <h2 className="centre-title" id="centre-opening-title">
              {opening.title}
            </h2>
            {opening.body.map((paragraph) => (
              <p key={paragraph} className="centre-intro">
                {paragraph}
              </p>
            ))}
          </header>
        </div>
      </section>

      {centre.sections.map((section) => {
        const Body = SECTION_TYPES[section.type];
        const tone = section.band ? ' centre-section--band' : '';
        return (
          <section
            key={section.id}
            id={section.id}
            className={`centre-section${tone}`}
            aria-labelledby={`${section.id}-title`}
          >
            <div className="centre-inner">
              <Body section={section} />
            </div>
          </section>
        );
      })}

      {centre.faq && (
        <section id="faq" className="centre-section">
          <div className="centre-inner">
            <TreatmentFaq title={centre.faq.title} titleId="centre-faq-title" items={centre.faq.items} />
            {centre.faq.sources && <p className="centre-sources centre-faq-sources">{centre.faq.sources}</p>}
          </div>
        </section>
      )}

      <section className="centre-section" aria-labelledby="centre-contact-title">
        <div className="centre-inner">
          <div className="centre-panel">
            <h2 className="centre-title" id="centre-contact-title">
              Contact us
            </h2>
            <address className="centre-address">
              <p>{ADDRESS}</p>
              <p>
                <a href="tel:+351915915001">+351 915 915 001</a> &middot;{' '}
                <a href="mailto:info@algarvepaincentre.com">info@algarvepaincentre.com</a>
              </p>
            </address>
            <RequestLink centre={centre}>Contact the centre</RequestLink>
          </div>
        </div>
      </section>
    </div>
  );
}
