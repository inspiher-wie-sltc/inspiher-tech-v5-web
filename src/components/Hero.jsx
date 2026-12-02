import React, { useEffect, useState } from 'react';
import { getCountdownParts, getSessionTarget } from '../utils/countdown.js';
import { resolvePublicAsset } from '../utils/publicAsset.js';

const organizerAssets = import.meta.glob([
  '../assets/images/organizers/WIE New Logo white.png',
  '../assets/images/organizers/sb-logo-white.png',
], {
  eager: true,
  query: '?url',
  import: 'default',
});

function resolveOrganizerLogo(logoPath) {
  if (!logoPath || /^(https?:|data:|blob:)/i.test(logoPath)) return logoPath;

  const filename = logoPath.split(/[\\/]/).pop();
  const assetEntry = Object.entries(organizerAssets)
    .find(([path]) => path.endsWith(`/${filename}`));

  return assetEntry?.[1] || logoPath;
}

function formatEventDate(target) {
  if (!target) return null;

  const parsedTarget = new Date(target);
  if (!Number.isFinite(parsedTarget.getTime())) return null;

  // Keep the calendar date exactly as entered in JSON, regardless of the viewer's timezone.
  const datePart = String(target).match(/^\d{4}-\d{2}-\d{2}/)?.[0];
  const dateToFormat = datePart
    ? new Date(`${datePart}T12:00:00Z`)
    : parsedTarget;

  return new Intl.DateTimeFormat('en', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(dateToFormat).toUpperCase();
}

function Countdown({ target, label, ui }) {
  const [remaining, setRemaining] = useState(null);
  const eventDate = formatEventDate(target);

  useEffect(() => {
    const targetTime = target ? new Date(target).getTime() : Number.NaN;
    if (!Number.isFinite(targetTime)) {
      setRemaining(null);
      return undefined;
    }

    const updateCountdown = () => {
      setRemaining(Math.max(0, targetTime - Date.now()));
    };

    updateCountdown();
    const timerId = window.setInterval(updateCountdown, 1000);
    return () => window.clearInterval(timerId);
  }, [target]);

  const parts = remaining === null ? null : getCountdownParts(remaining);
  const units = [
    [ui.countdownUnits.days, parts?.days ?? ui.countdownPlaceholder],
    [ui.countdownUnits.hours, parts?.hours ?? ui.countdownPlaceholder],
    [ui.countdownUnits.minutes, parts?.minutes ?? ui.countdownPlaceholder],
    [ui.countdownUnits.seconds, parts?.seconds ?? ui.countdownPlaceholder],
  ];
  const passed = remaining === 0 && Boolean(target);

  return (
    <div className="hero-countdown" aria-live="off">
      <span className="countdown-label">{label}</span>
      {passed ? (
        <div className="countdown-passed">{ui.eventPassedLabel}</div>
      ) : (
        <div className="countdown-units">
          {units.map(([name, value]) => (
            <div className="countdown-unit" key={name}>
              <b>{typeof value === 'number' ? String(value).padStart(2, '0') : value}</b>
              <span>{name}</span>
            </div>
          ))}
        </div>
      )}
      <div className="countdown-event-date">
        <span>{ui.eventDateLabel}</span>
        <strong>{eventDate || ui.toBeAnnounced}</strong>
      </div>
    </div>
  );
}

export default function Hero({ heroRef, content, program, visualIdentity, organizers = [], ui }) {
  const physicalFinal = program.sequence.find((session) => session.type === 'in-person-final-session');
  const target = getSessionTarget(physicalFinal) || content.countdownTarget;

  return (
    <section className="hero section-shell" id="home" aria-labelledby="hero-title">
      <div className="hero-grid" aria-hidden="true" />

      <div className="hero-copy">
        <h1 id="hero-title">
          {content.headline[0]}
          <br />
          <em>{content.headline[1]}</em>
        </h1>
        <p className="hero-lede">{content.description}</p>
        <Countdown target={target} label={content.countdownLabel} ui={ui} />

        <div className="hero-organizers">
          <span className="organizers-label">{content.organizersLabel}</span>
          <div className="organizer-lockups">
            {organizers.map((organizer) => (
              <div className="organizer-lockup" key={organizer.name}>
                {organizer.logo ? (
                  <img src={resolveOrganizerLogo(organizer.logo)} alt={organizer.name} />
                ) : (
                  <span className="organizer-mark" aria-hidden="true">{organizer.mark}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="hero-art" id="hero-art" ref={heroRef}>
        <div className="art-crosshair crosshair-a" aria-hidden="true">+</div>
        <div className="art-crosshair crosshair-b" aria-hidden="true">+</div>
        <img
          className="hero-portrait"
          src={resolvePublicAsset(visualIdentity.heroAsset)}
          alt={visualIdentity.heroAlt}
          fetchPriority="high"
        />
      </div>

      <a className="scroll-cue" href="#about">
        <span className="scroll-line" />
        {ui.scrollCueLabel}
      </a>
    </section>
  );
}
