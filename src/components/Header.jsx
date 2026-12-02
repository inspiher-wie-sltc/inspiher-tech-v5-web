import React, { useEffect, useState } from 'react';
import Brand from './Brand.jsx';

export default function Header({ eventName, links, ui }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  useEffect(() => {
    const updateActiveSection = () => {
      const marker = window.scrollY + (document.querySelector('.site-header')?.offsetHeight || 0) + 32;
      let currentHref = links[0]?.href || '#home';

      links.forEach(({ href }) => {
        const section = document.getElementById(href.slice(1));
        if (section && section.getBoundingClientRect().top + window.scrollY <= marker) {
          currentHref = href;
        }
      });

      setActiveHref(currentHref);
    };

    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);
    updateActiveSection();
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, [links]);

  const closeMenu = () => setMenuOpen(false);
  const navClass = `main-nav${menuOpen ? ' is-open' : ''}`;

  return (
    <header className="site-header">
      <Brand eventName={eventName} homeLabel={ui.homeLabel} />

      <button
        className="menu-toggle"
        aria-expanded={menuOpen}
        aria-controls="main-nav"
        aria-label={menuOpen ? ui.closeMenuLabel : ui.openMenuLabel}
        onClick={() => setMenuOpen((isOpen) => !isOpen)}
      >
        <i />
        <i />
      </button>

      <nav className={navClass} id="main-nav" aria-label={ui.mainNavigationLabel}>
        {links.map(({ href, label }) => (
          <a
            href={href}
            onClick={() => { setActiveHref(href); closeMenu(); }}
            aria-current={activeHref === href ? 'location' : undefined}
            key={href}
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
