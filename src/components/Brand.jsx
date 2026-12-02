import React from 'react';
import logoSrc from '../assets/images/logo.png';

export default function Brand({ footer = false, eventName, homeLabel }) {
  const className = footer ? 'brand footer-brand' : 'brand';

  return (
    <a className={className} href="#home" aria-label={`${eventName} ${homeLabel}`}>
      <span className="brand-logo-wrap">
        <img className="brand-logo" src={logoSrc} alt={eventName} />
      </span>
    </a>
  );
}
