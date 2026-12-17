// Swayform mobile-drawer behaviour on top of the native disclosure.
const menu = document.querySelector<HTMLDetailsElement>('.menu');
if (menu) {
  const summary = menu.querySelector('summary');
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      summary?.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (event.target instanceof Element && (!menu.contains(event.target) || event.target.closest('a'))) {
      menu.open = false;
    }
  });
  document.addEventListener('focusin', (event) => {
    if (event.target instanceof Node && !menu.contains(event.target)) menu.open = false;
  });
}

// Swayform chapter-spy adapted to the page's own anchor links.
for (const topics of document.querySelectorAll<HTMLElement>('.topic-links')) {
  const links = Array.from(topics.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'));
  if (!links.length) continue;
  const headings = links.map(link => document.getElementById(link.hash.slice(1)));
  function markSection() {
    const index = headings.findLastIndex(heading => heading && heading.getBoundingClientRect().top <= Math.min(128, innerHeight / 4));
    for (const [position, link] of links.entries()) {
      if (index === position) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  document.addEventListener('scroll', markSection, { passive: true });
  window.addEventListener('resize', markSection);
  markSection();
}

// The native link targets remain usable when enhancements are unavailable.
const returnButton = document.querySelector<HTMLButtonElement>('[data-fx="studio-footer"] button');
if (returnButton) {
  window.addEventListener('DOMContentLoaded', () => {
    if (returnButton.onclick) returnButton.hidden = false;
  });
}

// FORMA Echo Tap gives feedback at the point of contact.
if (typeof Element.prototype.animate === "function") {
  for (const button of document.querySelectorAll<HTMLElement>('.button, .gallery-controls button')) {
    button.addEventListener('click', event => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const bounds = button.getBoundingClientRect();
      const ring = document.createElement('span');
      ring.setAttribute('aria-hidden', 'true');
      ring.style.cssText = 'position:absolute;border-radius:50%;width:16px;height:16px;background:currentColor;pointer-events:none';
      ring.style.left = (event.detail ? event.clientX - bounds.left : bounds.width / 2) - 8 + 'px';
      ring.style.top = (event.detail ? event.clientY - bounds.top : bounds.height / 2) - 8 + 'px';
      button.appendChild(ring);
      const animation = ring.animate([{opacity: .3}, {opacity: 0, transform: 'scale(18)'}], {duration: 480});
      animation.onfinish = () => ring.remove();
    });
  }
}
