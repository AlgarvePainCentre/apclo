import React from 'react';
import { serializeJsonForHtmlScript } from '../../../../utils/security';
import '../../../../styles/components/TreatmentFaqAccordion.css';
import '../../../../styles/components/site-faq.css';

export type TreatmentFaqItem = {
  id: string;
  question: string;
  answer: string;
  /** Rich version of the answer (e.g. with links), shown instead of `answer`. */
  content?: React.ReactNode;
};

type TreatmentFaqProps = {
  title: string;
  titleId: string;
  items: TreatmentFaqItem[];
  initialActiveId?: string | null;
  className?: string;
  /**
   * Emit a schema.org FAQPage JSON-LD block from `items` so AI answer engines
   * (and Google rich results) can cite the Q&A. On by default; pass false when
   * another FAQPage is already present on the same page to avoid duplicates.
   */
  emitJsonLd?: boolean;
  /** Called with the question's id when a visitor opens it. */
  onOpen?: (id: string) => void;
};

export const TreatmentFaq: React.FC<TreatmentFaqProps> = ({
  title,
  titleId,
  items,
  initialActiveId,
  className,
  emitJsonLd = true,
  onOpen,
}) => {
  const [activeId, setActiveId] = React.useState<string | null>(
    initialActiveId ?? (items[0]?.id ?? null),
  );
  const baseId = titleId.replace(/-title$/, '') || 'treatment-faq';

  const faqJsonLd =
    emitJsonLd && items.length > 0
      ? serializeJsonForHtmlScript({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: items.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.answer,
            },
          })),
        })
      : null;

  return (
    <div className={['cryo-faq-inner site-faq', className].filter(Boolean).join(' ')} aria-labelledby={titleId}>
      {faqJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd }} />
      )}
      <header className="cryo-faq-header">
        <h2 id={titleId} className="cryo-faq-title">
          {title}
        </h2>
      </header>

      <div className="cryo-faq-card" role="list" aria-label={title}>
        {items.map((item) => {
          const isActive = item.id === activeId;
          const triggerId = `${baseId}-${item.id}`;
          const panelId = `${baseId}-panel-${item.id}`;

          return (
            <div key={item.id} className="cryo-faq-item" role="listitem">
              <button
                id={triggerId}
                type="button"
                className="cryo-faq-trigger"
                aria-expanded={isActive}
                aria-controls={panelId}
                onClick={() => {
                  setActiveId(isActive ? null : item.id);
                  if (!isActive) onOpen?.(item.id);
                }}
              >
                <span className="cryo-faq-question">{item.question}</span>
                <span className="cryo-faq-icon" aria-hidden="true">
                  {isActive ? '−' : '+'}
                </span>
              </button>
              <div
                id={panelId}
                className="cryo-faq-panel"
                data-open={isActive ? 'true' : 'false'}
                role="region"
                aria-labelledby={triggerId}
                aria-hidden={!isActive}
              >
                <p className="cryo-faq-answer">{item.content ?? item.answer}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
