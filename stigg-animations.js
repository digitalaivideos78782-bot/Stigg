/* Stigg global motion + QA-safe progressive enhancement. Load GSAP and ScrollTrigger before this file. */
(() => {
  'use strict';

  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NAV_OFFSET = 72;

  // Copy command: clipboard API first, with a legacy fallback for non-secure contexts.
  document.addEventListener('click', async (event) => {
    const button = event.target.closest('[data-copy-command]');
    if (!button) return;
    const command = button.getAttribute('data-copy-command') || '';
    const label = button.querySelector('.cta-copy-label');
    const status = button.closest('.cta-terminal')?.querySelector('.cta-copy-status');
    const original = label ? label.textContent : 'Copy';

    const showFeedback = (success) => {
      if (label) label.textContent = success ? 'Copied!' : 'Copy failed';
      if (status) status.textContent = success ? 'Command copied to clipboard.' : 'Unable to copy. Select the command and copy it manually.';
      button.setAttribute('aria-label', success ? 'Command copied' : 'Copy failed');
      window.setTimeout(() => {
        if (label) label.textContent = original;
        button.setAttribute('aria-label', 'Copy install command');
      }, 1800);
    };

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(command);
      } else {
        const field = document.createElement('textarea');
        field.value = command;
        field.setAttribute('readonly', '');
        field.style.position = 'fixed';
        field.style.opacity = '0';
        document.body.appendChild(field);
        field.select();
        const copied = document.execCommand('copy');
        field.remove();
        if (!copied) throw new Error('Copy command failed');
      }
      showFeedback(true);
    } catch (error) {
      showFeedback(false);
    }
  });

  // Anchor scrolling works even when GSAP is unavailable.
  document.addEventListener('click', (event) => {
    const anchor = event.target.closest('a[href^="#"]');
    if (!anchor) return;
    const hash = anchor.getAttribute('href');
    if (!hash || hash === '#') return;
    const target = document.querySelector(hash);
    if (!target) return;
    event.preventDefault();
    const top = target.getBoundingClientRect().top + window.pageYOffset - NAV_OFFSET;
    window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
    if (history.replaceState) history.replaceState(null, '', hash);
  });

  // Progressive enhancement: static content remains visible if either CDN script is unavailable.
  if (reduceMotion || !window.gsap || !window.ScrollTrigger) return;

  try {
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    // Hero entrance — selectors are intentionally tolerant of the existing section markup.
    const heroTargets = document.querySelectorAll(
      '#hero .hero-eyebrow, #hero .hero-title, #hero h1, #hero .hero-copy, #hero .hero-actions, #hero .hero-terminal, #hero .hero-metrics'
    );
    if (heroTargets.length) {
      gsap.fromTo(heroTargets,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.72, stagger: 0.11, ease: 'power2.out', delay: 0.12, clearProps: 'transform,opacity' }
      );
    }

    // Animate each major section once; leave the hero's load-in to the dedicated timeline.
    const sections = document.querySelectorAll(
      'main > section:not(#hero), body > section:not(#hero):not(#final-cta), #product, #features, #integrations, #pricing, #resources, #final-cta'
    );
    sections.forEach((section) => {
      gsap.fromTo(section,
        { y: 24, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.7, ease: 'power2.out', clearProps: 'transform,opacity',
          scrollTrigger: { trigger: section, start: 'top 86%', once: true }
        }
      );
    });

    // Staggered card reveals; once:true prevents reverse-scroll flicker.
    ['.int-card', '.deploy-card', '.metric-item'].forEach((selector) => {
      document.querySelectorAll(selector).forEach((group) => {
        const cards = group.matches(selector) ? [group] : Array.from(group.querySelectorAll(selector));
        gsap.fromTo(cards,
          { y: 24, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.7, stagger: 0.09, ease: 'power2.out', clearProps: 'transform,opacity',
            scrollTrigger: { trigger: group, start: 'top 88%', once: true }
          }
        );
      });
    });

    // A final refresh catches late-loading fonts and images without forcing a layout jump.
    window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
  } catch (error) {
    // Never let motion code take down the landing page.
    console.warn('[Stigg] Motion enhancement skipped:', error);
  }
})();
