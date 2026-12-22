import { Link } from 'react-router-dom';
import { trackEvent } from '../utils/analytics';
import { centres } from '../data/centres';
import './CentresSection.css';

/*
 * "Our Centers": one card per entry in src/data/centres.js, each a single link
 * to the centre's page. `className` places the block on the host page and
 * `location` names that page in analytics.
 */
export default function CentresSection({ id, className, location }) {
  const titleId = `${location}-title`;

  return (
    <div id={id} className={className} role="region" aria-labelledby={titleId}>
      <header className="centres-header">
        <p className="centres-eyebrow">Our network</p>
        <h3 id={titleId} className="centres-title">
          Our Centers
        </h3>
        <p className="centres-subtitle">
          Explore our specialist centres in the Algarve and contact our team for appointments and referrals.
        </p>
      </header>

      <ul className="centres-grid" role="list" aria-label="Medical centres">
        {centres.map((centre) => (
          <li className="centres-item" key={centre.slug}>
            <Link
              to={centre.path}
              className="centres-card"
              aria-label={`Visit ${centre.name}`}
              onClick={() => trackEvent('nav_click', { to: 'centre-page', location, center: centre.slug })}
            >
              <div
                className="centres-card-image"
                style={{ backgroundImage: `url('${centre.image}')` }}
                aria-hidden="true"
              />
              <div className="centres-card-body">
                {centre.logo && (
                  <img className="centres-card-icon" src={centre.logo} alt="" loading="lazy" decoding="async" />
                )}
                <h4 className="centres-card-title">{centre.name}</h4>
                <p className="centres-card-text">{centre.body}</p>
                <span className="centres-card-arrow" aria-hidden="true">
                  →
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
