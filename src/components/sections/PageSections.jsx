import React, { useEffect, useRef, useState } from 'react';
import { getCountdownParts, getSessionTarget } from '../../utils/countdown.js';
import { resolvePublicAsset } from '../../utils/publicAsset.js';

const sponsorshipAssets = import.meta.glob('../../assets/images/sponsorships/*', {
  eager: true,
  query: '?url',
  import: 'default',
});
const contactPhotoAssets = import.meta.glob('../../assets/images/dummy/*', {
  eager: true,
  query: '?url',
  import: 'default',
});

function resolvePartnerLogo(logoPath) {
  if (!logoPath || /^(https?:|data:|blob:)/i.test(logoPath)) return logoPath;
  if (!logoPath.replace(/\\/g, '/').includes('sponsorships/')) return logoPath;

  const filename = logoPath.split(/[\\/]/).pop();
  const assetEntry = Object.entries(sponsorshipAssets)
    .find(([path]) => path.endsWith(`/${filename}`));

  return assetEntry?.[1] || logoPath;
}

function resolveContactPhoto(photoPath) {
  if (!photoPath || /^(https?:|data:|blob:)/i.test(photoPath)) return photoPath;
  if (!photoPath.replace(/\\/g, '/').includes('/dummy/')) return photoPath;

  const filename = photoPath.split(/[\\/]/).pop();
  const assetEntry = Object.entries(contactPhotoAssets)
    .find(([path]) => path.endsWith(`/${filename}`));

  return assetEntry?.[1] || photoPath;
}

function SectionKicker({ first, second }) {
  return (
    <div className="section-kicker reveal">
      <span>{first}</span>
      <span>{second}</span>
    </div>
  );
}

function AboutDetailIcon({ type }) {
  if (type === 'learning') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3 3.5 7.5 12 12l8.5-4.5L12 3Z" />
        <path d="m6 10.2.1 5.1c3.4 2.8 8.4 2.8 11.8 0l.1-5.1M20.5 8v7" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8.5 5.5 3 12l5.5 6.5M15.5 5.5 21 12l-5.5 6.5M14 4l-4 16" />
    </svg>
  );
}

export function Challenge({ content, ui }) {
  return (
    <section className="intro section-pad" id="about">
      <SectionKicker first={content.kicker} second={content.tagline} />
      <div className="intro-layout">
        <h2 className="reveal">
          {content.heading[0]}
          <br />
          <em>{content.heading[1]}</em>
        </h2>
        <div className="intro-aside reveal">
          <p>{content.projectOverview}</p>
          <a className="arrow-link" href="#roadmap">
            {ui.aboutRoadmapLink} <span>↘</span>
          </a>
        </div>
      </div>
      <div className="about-details">
        {content.details.map((detail) => (
          <article className={`about-detail about-detail-${detail.icon || 'default'} reveal`} key={detail.title}>
            <div className="about-detail-heading">
              <span className="about-detail-icon"><AboutDetailIcon type={detail.icon} /></span>
              <span className="about-detail-title">{detail.title}</span>
            </div>
            <p>{detail.description}</p>
          </article>
        ))}
      </div>
      <div className="about-objectives">
        <div className="objectives-heading reveal">
          <span>{content.objectivesLabel}</span>
          <h3>{content.objectivesHeading}</h3>
        </div>
        <div className="objectives-grid">
          {content.objectives.map((objective) => (
            <article className="objective-card reveal" key={objective}>
              <span className="objective-mark" aria-hidden="true">↗</span>
              <p>{objective}</p>
            </article>
          ))}
        </div>
      </div>
      <div className="target-audience reveal">
        <div className="target-audience-copy">
          <span>{content.targetAudience.label}</span>
          <h3>{content.targetAudience.description}</h3>
        </div>
        <div className="target-audience-areas">
          {content.targetAudience.areas.map((area) => (
            <span className="audience-chip" key={area}><i aria-hidden="true" />{area}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function SessionCountdown({ session, ui }) {
  const target = getSessionTarget(session);
  const [remaining, setRemaining] = useState(null);

  useEffect(() => {
    if (!target) {
      setRemaining(null);
      return undefined;
    }

    const targetTime = new Date(target).getTime();
    if (!Number.isFinite(targetTime)) {
      setRemaining(null);
      return undefined;
    }

    const update = () => setRemaining(Math.max(0, targetTime - Date.now()));
    update();
    const timerId = window.setInterval(update, 1000);
    return () => window.clearInterval(timerId);
  }, [target]);

  if (!target || remaining === null) {
    return <span className="session-countdown is-pending">{ui.sessionDatePendingLabel}</span>;
  }
  if (remaining === 0) {
    return <span className="session-countdown is-passed">{ui.eventPassedLabel}</span>;
  }

  const { days, hours, minutes, seconds } = getCountdownParts(remaining);
  return (
    <span className="session-countdown" aria-live="off">
      <small>{ui.sessionStartsInLabel}</small>
      <b>{days}d {String(hours).padStart(2, '0')}h {String(minutes).padStart(2, '0')}m {String(seconds).padStart(2, '0')}s</b>
    </span>
  );
}

function SessionCard({ session, ui, labels }) {
  const isFinal = session.type === 'in-person-final-session';
  const platform = session.platform || (isFinal
    ? labels.inPersonPlatform
    : session.joinUrl ? labels.zoomPlatform : ui.toBeAnnounced);
  const placeLabel = isFinal ? labels.venue : labels.platform;
  const placeValue = isFinal ? session.venue : platform;
  const eventFacts = [
    { label: labels.date, value: session.date || ui.toBeAnnounced },
    { label: labels.time, value: [session.startTime, session.timezone].filter(Boolean).join(' ') || ui.toBeAnnounced },
    { label: placeLabel, value: placeValue || ui.toBeAnnounced },
  ];
  const cardFacts = eventFacts;
  const cardClass = `timeline-item reveal-3d${isFinal ? ' timeline-final' : ''}`;
  const dialogRef = useRef(null);
  const dialogId = `session-details-${session.number}`;

  const closeDialog = () => dialogRef.current?.close();

  return (
    <article className={cardClass}>
      <div className="timeline-marker" aria-label={`${session.number} ${session.title}`}>
        <span>{session.number}</span>
      </div>
      <div className="session-card">
        <div className="session-top">
          <span className="session-type">
            <i /> {isFinal ? ui.inPersonFinalLabel : ui.onlineSessionLabel}
          </span>
          {!isFinal && <SessionCountdown session={session} ui={ui} />}
        </div>

        <div className="session-content">
          <div className="session-overview">
            <h3>{session.title || ui.sessionFallbackTitle}</h3>
            <p>{session.summary || session.description || ui.sessionFallbackDescription}</p>
          </div>
          {cardFacts.length > 0 && (
            <div className="session-facts">
              {cardFacts.map((fact) => (
                <span key={fact.label}><b>{fact.label}</b><time>{fact.value}</time></span>
              ))}
            </div>
          )}
          <div className="session-actions">
            {session.type === 'online-session' && session.joinUrl && (
              <a className="session-join-button" href={session.joinUrl} target="_blank" rel="noreferrer">
                <svg className="zoom-logo" viewBox="0 0 32 32" aria-hidden="true">
                  <rect x="1" y="3" width="22" height="26" rx="7" />
                  <rect x="7" y="10" width="9" height="12" rx="2" />
                  <path d="m18 13 9-5v16l-9-5z" />
                </svg>
                {labels.joinZoomMeeting} <span aria-hidden="true">↗</span>
              </a>
            )}
            {isFinal && session.locationUrl && (
              <a className="session-location-button" href={session.locationUrl} target="_blank" rel="noreferrer">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.3" /></svg>
                {labels.googleLocation} <span aria-hidden="true">↗</span>
              </a>
            )}
            <button className="session-discover-button" type="button" aria-haspopup="dialog" aria-controls={dialogId} onClick={() => dialogRef.current?.showModal()}>
              {labels.discoverMore} <span aria-hidden="true">↗</span>
            </button>
          </div>
        </div>
      </div>

      <dialog
        className="roadmap-dialog"
        id={dialogId}
        ref={dialogRef}
        aria-labelledby={`${dialogId}-title`}
        onClick={(event) => { if (event.target === event.currentTarget) closeDialog(); }}
      >
        <div className="roadmap-dialog-content">
          <div className="roadmap-dialog-header">
            <span className="session-type"><i /> {isFinal ? ui.inPersonFinalLabel : ui.onlineSessionLabel}</span>
            <button className="roadmap-dialog-close" type="button" aria-label={labels.closeDialogLabel} onClick={closeDialog}>×</button>
          </div>
          <h3 id={`${dialogId}-title`}>{session.title || ui.sessionFallbackTitle}</h3>
          {cardFacts.length > 0 && (
            <div className="session-facts roadmap-dialog-facts">
              {cardFacts.map((fact) => (
                <span key={fact.label}><b>{fact.label}</b><time>{fact.value}</time></span>
              ))}
            </div>
          )}
          <p className="roadmap-dialog-description">{session.description || ui.sessionFallbackDescription}</p>
          <section className="session-highlights">
            <h4>{labels.highlights}</h4>
            <ul>
              {session.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
            </ul>
          </section>
          <section className="session-outcome">
            <h4>{labels.outcome}</h4>
            <p>{session.outcome}</p>
          </section>
        </div>
      </dialog>
    </article>
  );
}

export function Journey({ timelineRef, timelineProgressRef, program, ui }) {
  return (
    <section className="journey section-pad" id="roadmap">
      <SectionKicker first={program.kicker} second={program.tagline} />
      <div className="journey-heading reveal">
        <h2>
          {program.heading[0]}
          <br />
          <em>{program.heading[1]}</em>
        </h2>
        <p>{program.description}</p>
      </div>

      <div className="timeline" ref={timelineRef}>
        <div className="timeline-rail" aria-hidden="true">
          <span ref={timelineProgressRef} />
        </div>
        {program.sequence.map((session, index) => (
          <SessionCard
            key={session.title}
            session={{ ...session, number: session.number || String(index + 1).padStart(2, '0') }}
            ui={ui}
            labels={program.labels}
          />
        ))}
      </div>
    </section>
  );
}

export function Mindset({ content, visualIdentity }) {
  return (
    <section className="manifesto section-pad" id="guideline">
      <div className="manifesto-art reveal-3d">
        <img
          src={resolvePublicAsset(visualIdentity.guidelineAsset || visualIdentity.heroAsset)}
          alt={visualIdentity.guidelineAlt || visualIdentity.heroAlt}
        />
      </div>
      <div className="manifesto-copy">
        <SectionKicker first={content.kicker} second={content.tagline} />
        <h2 className="reveal">
          {content.heading[0]}
          <br />
          <em>{content.heading[1]}</em>
        </h2>
        <p className="reveal">{content.description}</p>
        <div className="manifesto-points">
          {content.guidelines.map((guideline) => (
            <div className="manifesto-point reveal" key={guideline}>
              <span className="point-dot" aria-hidden="true" />
              <b>{guideline}</b>
              <span className="point-mark">↗</span>
            </div>
          ))}
        </div>
        <aside className="guideline-important reveal">
          <span className="guideline-important-mark" aria-hidden="true">!</span>
          <div>
            <b>{content.importantLabel}</b>
            <p>{content.importantNotice}</p>
          </div>
        </aside>
        {content.delegateBookUrl ? (
          <a className="delegate-book-button" href={content.delegateBookUrl} target="_blank" rel="noreferrer">
            {content.delegateBookLabel} <span aria-hidden="true">↗</span>
          </a>
        ) : (
          <button className="delegate-book-button is-unavailable" type="button" disabled title={content.delegateBookUnavailableLabel}>
            {content.delegateBookLabel} <span aria-hidden="true">↗</span>
          </button>
        )}
      </div>
    </section>
  );
}

function PartnerRail({ partners, ui }) {
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const [isOverflowing, setIsOverflowing] = useState(false);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return undefined;

    const measure = () => setIsOverflowing(track.scrollWidth > viewport.clientWidth + 1);
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(track);
    measure();
    return () => observer.disconnect();
  }, [partners]);

  const renderPartner = (partner, index, duplicate = false) => {
    const content = (
      <>
        {partner.logo ? (
          <img className="partner-logo" src={resolvePartnerLogo(partner.logo)} alt={ui.partnerLogoAlt.replace('{name}', partner.name)} />
        ) : (
          <span className="partner-name">{partner.name}</span>
        )}
        <span className="partner-title">{partner.category}</span>
      </>
    );
    const key = `${duplicate ? 'duplicate-' : ''}${partner.name}-${index}`;

    if (partner.url) {
      return (
        <a className="partner-item" href={partner.url} key={key} target="_blank" rel="noreferrer" tabIndex={duplicate ? -1 : undefined} aria-hidden={duplicate || undefined}>
          {content}
        </a>
      );
    }
    return <div className="partner-item" key={key} aria-hidden={duplicate || undefined}>{content}</div>;
  };

  return (
    <div className={`partner-rail${isOverflowing ? ' is-overflowing' : ''}`} ref={viewportRef}>
      <div className="partner-track" ref={trackRef}>
        <div className="partner-set">{partners.map((partner, index) => renderPartner(partner, index))}</div>
        {isOverflowing && (
          <div className="partner-set" aria-hidden="true">
            {partners.map((partner, index) => renderPartner(partner, index, true))}
          </div>
        )}
      </div>
    </div>
  );
}

export function SponsorsPartners({ content, partners = [], ui, contactEmail }) {
  return (
    <section className="partners-section section-pad" id="sponsors">
      <SectionKicker first={content.kicker} second={content.tagline} />
      <div className="partners-heading reveal">
        <h2>
          {content.heading[0]}
          <br />
          <em>{content.heading[1]}</em>
        </h2>
        <p>{content.description}</p>
      </div>

      {partners.length > 0 && (
        <h3 className="partner-list-heading reveal">{content.logoHeading}</h3>
      )}

      {partners.length > 0 && (
        <div className="reveal"><PartnerRail partners={partners} ui={ui} /></div>
      )}

      <aside className="sponsor-cta reveal">
        <div>
          <span className="sponsor-cta-kicker">{content.sponsorCta.kicker}</span>
          <h3>{content.sponsorCta.heading}</h3>
          <p>{content.sponsorCta.description}</p>
        </div>
        <a className="button button-primary" href={content.sponsorCta.href || (contactEmail ? `mailto:${contactEmail}` : '#contact')}>
          {content.sponsorCta.buttonLabel} <span>↗</span>
        </a>
      </aside>
    </section>
  );
}

function ContactIcon({ type }) {
  if (type === 'linkedin') {
    return (
      <svg className="contact-icon-linkedin" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.28 2.38 4.28 5.48v6.26ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
      </svg>
    );
  }

  if (type === 'email') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 3h3l2 5-2.5 2a15 15 0 0 0 4.5 4.5l2-2.5 5 2v3c0 1.1-.9 2-2 2C10 19 5 14 5 5c0-1.1.9-2 2-2Z" />
    </svg>
  );
}

function ContactCard({ contact, eventName, ui }) {
  const displayEvent = contact.eventName || eventName;
  const photo = resolveContactPhoto(contact.photo);
  const initials = contact.name
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
  const phoneLink = contact.phone
    ? `tel:${String(contact.phone).replace(/[^\d+]/g, '')}`
    : null;

  return (
    <article className="contact-card reveal">
      <div className="contact-photo-frame">
        {photo ? (
          <img className="contact-photo" src={photo} alt={ui.contactPhotoAlt.replace('{name}', contact.name)} />
        ) : (
          <span className="contact-photo-placeholder" aria-hidden="true">{initials}</span>
        )}
      </div>
      <div className="contact-identity">
        <h3>{contact.name}</h3>
        <p>{contact.position}</p>
        <span>{displayEvent}</span>
      </div>
      <div className="contact-links" role="group" aria-label={ui.contactLinksLabel.replace('{name}', contact.name)}>
        {contact.linkedin && (
          <a href={contact.linkedin} aria-label={ui.linkedinLabel.replace('{name}', contact.name)} target="_blank" rel="noreferrer">
            <ContactIcon type="linkedin" />
          </a>
        )}
        {contact.email && (
          <a href={`mailto:${contact.email}`} aria-label={ui.emailLabel.replace('{name}', contact.name)}>
            <ContactIcon type="email" />
          </a>
        )}
        {phoneLink && (
          <a href={phoneLink} aria-label={ui.phoneLabel.replace('{name}', contact.name)}>
            <ContactIcon type="phone" />
          </a>
        )}
      </div>
    </article>
  );
}

function ClubContactIcon({ type }) {
  if (type === 'location') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
        <circle cx="12" cy="10" r="2.3" />
      </svg>
    );
  }
  if (type === 'email') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M16 8v5a2 2 0 1 1-2-2h2m0 0V6m0 6a2 2 0 1 0 2 2" />
    </svg>
  );
}

function ClubContactInfo({ content }) {
  return (
    <div className="club-contact-block reveal">
      <div className="club-contact-heading"><h3>{content.name}</h3></div>
      <div className="club-contact-grid">
        <article className="club-contact-item">
          <span className="club-contact-icon"><ClubContactIcon type="location" /></span>
          <h4>{content.addressTitle}</h4>
          <address>{content.addressLines.map((line) => <span key={line}>{line}</span>)}</address>
        </article>
        <article className="club-contact-item">
          <span className="club-contact-icon"><ClubContactIcon type="email" /></span>
          <h4>{content.emailTitle}</h4>
          <div className="club-contact-emails">
            {content.emails.map((email) => <a key={email} href={`mailto:${email}`}>{email}</a>)}
          </div>
        </article>
        <article className="club-contact-item">
          <span className="club-contact-icon"><ClubContactIcon type="social" /></span>
          <h4>{content.socialTitle}</h4>
          <span className="club-social-handle">{content.socialHandle}</span>
          <span className="club-social-hashtag">{content.hashtag}</span>
        </article>
      </div>
    </div>
  );
}

export function Contact({ content, contacts = [], eventName, ui }) {
  return (
    <section className="contact-section section-pad" id="contact">
      <SectionKicker first={content.kicker} second={content.tagline} />
      <div className="contact-heading reveal">
        <h2>
          {content.heading[0]}
          <br />
          <em>{content.heading[1]}</em>
        </h2>
        <p>{content.description}</p>
      </div>

      {content.clubContacts && <ClubContactInfo content={content.clubContacts} />}
      <h3 className="contact-team-heading reveal">{content.teamHeading}</h3>
      {contacts.length > 0 && (
        <div className="contact-grid">
          {contacts.map((contact) => (
            <ContactCard key={contact.email || contact.name} contact={contact} eventName={eventName} ui={ui} />
          ))}
        </div>
      )}
    </section>
  );
}

export function Registration({ content, registrationUrl }) {
  return (
    <section className="cta-section section-pad" id="register">
      <div className="cta-ambient" aria-hidden="true" />
      <div className="cta-content reveal">
        <span className="cta-kicker">
          <span className="status-pulse" /> {content.kicker}
        </span>
        <h2>
          {content.headline[0]}
          <br />
          <em>{content.headline[1]}</em>
        </h2>
        <p>{content.description}</p>
        <a
          className="button button-light"
          href={registrationUrl || '#register'}
          aria-disabled={!registrationUrl}
        >
          {content.button} <span>↗</span>
        </a>
        <small>{content.note}</small>
      </div>
    </section>
  );
}

export function FAQ({ section, items }) {
  return (
    <section className="faq section-pad" id="faq">
      <div className="faq-heading reveal">
        <div className="section-kicker">
          <span>{section.kicker}</span>
          <span>{section.tagline}</span>
        </div>
        <h2>
          {section.heading[0]}
          <br />
          <em>{section.heading[1]}</em>
        </h2>
      </div>
      <div className="faq-list">
        {items.map(({ question, answer }) => (
          <details className="faq-item reveal" key={question}>
            <summary>
              <span>{question}</span>
              <i />
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Footer({ copyright, tagline }) {
  return (
    <footer className="site-footer">
      <span className="copyright">{copyright}</span>
      <span className="footer-note">{tagline}</span>
    </footer>
  );
}
