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
    const index = headings.findLastIndex(heading => heading && heading.getBoundingClientRect().top <= innerHeight / 3);
    for (const [position, link] of links.entries()) {
      if (index === position) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  document.addEventListener('scroll', markSection, { passive: true });
  markSection();
}
