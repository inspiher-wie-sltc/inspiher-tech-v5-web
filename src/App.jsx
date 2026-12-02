import React, { useEffect, useRef, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import { resolvePublicAsset } from './utils/publicAsset.js';
import {
  Challenge,
  FAQ,
  Footer,
  Journey,
  Mindset,
  Contact,
  SponsorsPartners,
  Registration,
} from './components/sections/PageSections.jsx';

const CONTENT_URL = resolvePublicAsset('data/site-content.json');

export default function App() {
  const [siteContent, setSiteContent] = useState(null);
  const [loadError, setLoadError] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const heroRef = useRef(null);
  const timelineRef = useRef(null);
  const timelineProgressRef = useRef(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch(CONTENT_URL, { signal: controller.signal, cache: 'no-store' })
      .then((response) => {
        if (!response.ok) throw new Error('Site content could not be loaded.');
        return response.json();
      })
      .then(setSiteContent)
      .catch((error) => {
        if (error.name !== 'AbortError') setLoadError(true);
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (siteContent?.event?.name) {
      document.title = siteContent.event.pageTitle || siteContent.event.name;
      const description = document.querySelector('meta[name="description"]');
      if (description && siteContent.event.metaDescription) {
        description.setAttribute('content', siteContent.event.metaDescription);
      }
    }
  }, [siteContent]);

  useEffect(() => {
    if (!siteContent) return undefined;

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -35px 0px' });

    document.querySelectorAll('.reveal, .reveal-3d').forEach((element) => {
      revealObserver.observe(element);
    });

    const timelineItems = [...document.querySelectorAll('.timeline-item')];
    let animationFrame = 0;

    const updateScrollEffects = () => {
      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(() => {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
        setScrollProgress(Math.min(1, Math.max(0, progress)));

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (heroRef.current && window.innerWidth > 700 && !reducedMotion) {
          const offset = Math.min(window.scrollY, window.innerHeight) * 0.13;
          heroRef.current.style.transform = `translateY(calc(-45% + ${offset}px))`;
        } else if (heroRef.current) {
          heroRef.current.style.transform = '';
        }

        if (!timelineRef.current || !timelineProgressRef.current) return;

        const timelineBounds = timelineRef.current.getBoundingClientRect();
        const startPoint = window.innerHeight * 0.64;
        const usableHeight = timelineBounds.height - window.innerHeight * 0.29;
        const timelineProgress = Math.min(
          1,
          Math.max(0, (startPoint - timelineBounds.top) / usableHeight),
        );
        timelineProgressRef.current.style.height = `${timelineProgress * 100}%`;

        const focusPoint = window.innerHeight * 0.54;
        timelineItems.forEach((item) => {
          const bounds = item.getBoundingClientRect();
          const isActive = bounds.top < focusPoint && bounds.bottom > focusPoint;
          item.classList.toggle('is-active', isActive);
        });
      });
    };

    window.addEventListener('scroll', updateScrollEffects, { passive: true });
    window.addEventListener('resize', updateScrollEffects);
    updateScrollEffects();

    return () => {
      revealObserver.disconnect();
      window.removeEventListener('scroll', updateScrollEffects);
      window.removeEventListener('resize', updateScrollEffects);
      cancelAnimationFrame(animationFrame);
    };
  }, [siteContent]);

  if (!siteContent) {
    const message = loadError
      ? 'Could not load site-content.json. Check the public/data folder.'
      : 'Loading event content…';
    return <main className="content-state">{message}</main>;
  }

  return (
    <>
      <div className="noise" aria-hidden="true" />
      <div className="scroll-meter" aria-hidden="true">
        <span style={{ width: `${scrollProgress * 100}%` }} />
      </div>

      <Header eventName={siteContent.event.name} links={siteContent.navigation} ui={siteContent.ui} />

      <main>
        <Hero
          heroRef={heroRef}
          content={siteContent.hero}
          program={siteContent.program}
          visualIdentity={siteContent.visualIdentity}
          organizers={siteContent.organizers}
          ui={siteContent.ui}
        />
        <Challenge content={siteContent.challenge} ui={siteContent.ui} />
        <Journey
          timelineRef={timelineRef}
          timelineProgressRef={timelineProgressRef}
          program={siteContent.program}
          ui={siteContent.ui}
        />
        <Mindset content={siteContent.mindset} visualIdentity={siteContent.visualIdentity} />
        <SponsorsPartners
          content={siteContent.sponsorsSection}
          partners={siteContent.partners}
          ui={siteContent.ui}
          contactEmail={siteContent.event.contactEmail}
        />
        <Registration
          content={siteContent.registration}
          registrationUrl={siteContent.event.registrationUrl}
        />
        <FAQ section={siteContent.faqSection} items={siteContent.faqs} />
        <Contact
          content={siteContent.contactSection}
          contacts={siteContent.contacts}
          eventName={siteContent.event.name}
          ui={siteContent.ui}
        />
      </main>

      <Footer copyright={siteContent.event.footerCopyright} tagline={siteContent.event.tagline} />
    </>
  );
}
