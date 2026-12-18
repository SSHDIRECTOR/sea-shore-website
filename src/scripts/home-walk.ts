// Positions are measured in scroll units. The third chapter holds three room views.
const stops = [0, 1, 2, 4] as const;
const roomStops = [2, 2.55, 3.1];
const clamp = (n: number) => Math.max(0, Math.min(1, n));
function ramp(start: number, end: number, t: number) {
  const f = clamp((t - start) / (end - start));
  return f * f * (3 - 2 * f);
}

function mount(root: HTMLElement) {
  const one = <T extends HTMLElement = HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
  const all = <T extends HTMLElement = HTMLElement>(selector: string) => [...root.querySelectorAll<T>(selector)];
  const scenes = all('.walk-scene');
  const copies = all('.walk-copy');
  const streetPlate = one('[data-scene="welcome"] .walk-plate');
  const callPlate = one('[data-scene="call"] .walk-plate');
  const street = streetPlate.querySelector<HTMLElement>('.walk-street');
  const door = street?.querySelector<HTMLElement>('.door-leaf');
  const threshold = street?.querySelector<HTMLElement>('.threshold');
  const rooms = all('[data-scene="rooms"] .walk-plate > *');
  const windowPlate = one('[data-scene="next"] .walk-plate');
  const steps = all<HTMLButtonElement>('.walk-steps button');
  const picker = all<HTMLButtonElement>('.room-picker button');
  const prev = one<HTMLButtonElement>('.walk-prev');
  const next = one<HTMLButtonElement>('.walk-next');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const header = document.querySelector<HTMLElement>('.site-header')!;
  const banner = document.querySelector<HTMLElement>('.preview-banner');
  const gallery = document.getElementById('homes-h')!;
  let chapter = -1;
  let start = 0;
  let unit = 1;
  let width = 0;
  let frame = 0;
  let glide = 0;
  let destination: number | undefined;
  let last = -1;

  function draw() {
    frame = 0;
    const t = 4 * clamp((scrollY - start) / (4 * unit));
    if (last === t) return;
    last = t;
    const active = t < .5 ? 0 : t < 1.5 ? 1 : t < 3.55 ? 2 : 3;
    const room = t < 2.275 ? 0 : t < 2.825 ? 1 : 2;
    const still = reduced.matches;
    if (chapter !== active) {
      if (chapter >= 0) root.dataset.moved = '';
      const moveFocus = copies.some(el => el.contains(document.activeElement));
      chapter = active;
      scenes.forEach((scene, i) => {
        scene.inert = i !== active;
        if (i === active) steps[i].setAttribute('aria-current', 'step');
        else steps[i].removeAttribute('aria-current');
      });
      one('.walk-count').textContent = '0' + (active + 1) + ' / 04';
      prev.disabled = active === 0;
      next.setAttribute('aria-label', active === 3 ? 'Go to real photos' : 'Next step');
      if (moveFocus) {
        copies[active].tabIndex = -1;
        copies[active].focus({ preventScroll: true });
      }
    }
    picker.forEach((button, i) => {
      if (button.ariaPressed !== String(i === room)) button.ariaPressed = String(i === room);
    });
    steps.forEach((step, i) => {
      const end = stops[i + 1] ?? 4;
      const f = i < active ? 1 : i > active ? 0 : .24 + .76 * clamp((t - stops[i]) / (end - stops[i] || 1));
      step.style.setProperty('--fill', String(active === 3 ? 1 : f));
    });

    const entry = still ? Number(active > 1) : ramp(1.29, 1.72, t);
    const exit = still ? Number(active === 3) : ramp(3.23, 3.87, t);
    // A standalone call plate can replace the shared street/door composition.
    const call = callPlate.hasAttribute('data-shared-street') ? 0 : still ? Number(active === 1) : ramp(.2, .8, t);
    streetPlate.style.opacity = String((1 - entry) * (1 - call));
    callPlate.style.opacity = String(call * (1 - entry));
    if (street && door && threshold) {
      const open = still ? 0 : ramp(.63, 1.32, t);
      const push = still ? (active ? 1.55 : 1) : 1 + .69 * ramp(0, 1.1, t) + 1.17 * ramp(1, 1.81, t);
      street.style.transform = `translate3d(0,0,0) scale(${push})`;
      door.style.transform = `rotateY(${open * 88}deg)`;
      threshold.style.opacity = String(.48 + open * .52);
    }
    // Composite each incoming layer over the previous opaque layer.
    rooms.forEach((plate, i) => {
      const fade = i === 0 ? entry : ramp(roomStops[i] - .47, roomStops[i] - .08, t);
      const covered = i === 2 ? exit === 1 : t >= roomStops[i + 1];
      plate.style.opacity = String(still ? Number(active === 2 && room === i) : covered ? 0 : fade);
      const depth = clamp((t - roomStops[i] + .5) / 1.2);
      plate.style.transform = still ? '' : `translate3d(${-2 * depth}%,0,0) scale(${1 + depth * .13})`;
    });
    windowPlate.style.opacity = String(exit);
    windowPlate.style.transform = still ? '' : `scale(${1 + .19 * (1 - ramp(3.16, 4, t))})`;
  }

  function measure() {
    const top = header.offsetHeight + (banner?.offsetHeight ?? 0);
    document.documentElement.style.setProperty('--notice', (banner?.offsetHeight ?? 0) + 'px');
    document.documentElement.style.setProperty('--top', top + 'px');
    // Mobile browser bars resize the visible stage without moving the chapter stops.
    if (width !== innerWidth || !matchMedia('(pointer: coarse)').matches) {
      width = innerWidth;
      unit = Math.max(320, Math.round(innerHeight * .79));
    }
    root.style.setProperty('--run', 4 * unit + 'px');
    start = root.getBoundingClientRect().top + scrollY - top;
    last = -1;
    draw();
  }

  function interrupt() {
    cancelAnimationFrame(glide);
    destination = undefined;
  }

  function go(position: number) {
    interrupt();
    const from = scrollY;
    const target = start + position * unit;
    const duration = reduced.matches ? 0 : Math.min(1900, 380 + 610 * Math.abs(target - from) / unit);
    const begin = performance.now();
    destination = position;
    function tick(now: number) {
      const f = duration ? ramp(0, duration, now - begin) : 1;
      window.scrollTo({ top: from + (target - from) * f, behavior: 'instant' });
      if (f < 1) glide = requestAnimationFrame(tick);
      else destination = undefined;
    }
    tick(begin);
  }

  function advance(direction: number) {
    const target = stops.indexOf(destination as typeof stops[number]);
    const i = (target < 0 ? chapter : target) + direction;
    if (i >= stops.length) {
      interrupt();
      gallery.focus({ preventScroll: true });
      gallery.scrollIntoView({ behavior: reduced.matches ? 'instant' : 'smooth' });
    } else if (i >= 0) go(stops[i]);
  }

  root.dataset.ready = '';
  one('.walk-rail').hidden = false;
  one('.room-picker').hidden = false;
  one('a[href="#how-it-works"]').onclick = event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    go(1);
  };
  steps.forEach((button, i) => button.onclick = () => go(stops[i]));
  picker.forEach((button, i) => button.onclick = () => go(roomStops[i]));
  prev.onclick = () => advance(-1);
  next.onclick = () => advance(1);
  root.addEventListener('keydown', e => {
    if (e.altKey || e.metaKey || e.ctrlKey) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      advance(e.key === 'ArrowRight' ? 1 : -1);
    }
  });
  let touch: Touch | undefined;
  root.addEventListener('touchstart', e => { touch = e.touches.length === 1 ? e.touches[0] : undefined; }, { passive: true });
  root.addEventListener('touchcancel', () => { touch = undefined; });
  root.addEventListener('touchend', e => {
    if (!touch) return;
    const dx = e.changedTouches[0].clientX - touch.clientX;
    const dy = e.changedTouches[0].clientY - touch.clientY;
    if (Math.abs(dx) > Math.max(52, Math.abs(dy) * 1.5)) advance(dx < 0 ? 1 : -1);
    touch = undefined;
  }, { passive: true });
  for (const type of ['wheel', 'touchstart', 'pointerdown', 'keydown']) {
    window.addEventListener(type, interrupt, { passive: true, capture: true });
  }
  window.addEventListener('scroll', () => { if (!frame) frame = requestAnimationFrame(draw); }, { passive: true });
  const observer = new ResizeObserver(measure);
  observer.observe(header);
  if (banner) observer.observe(banner);
  window.addEventListener('resize', measure);
  reduced.addEventListener('change', () => { interrupt(); measure(); });
  measure();
  if (location.hash === '#how-it-works') go(1);
  if (location.hash === '#help-start') go(4);
}

const walk = document.querySelector<HTMLElement>('[data-walk]');
if (walk) mount(walk);
