// FORMA T187 (Tile Fall) distance field, with T191's staggered image strips.
// The thumbnail and final photo are real links/images, even if animation fails.
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
function expand(stage: HTMLElement, photo: HTMLImageElement, source: HTMLImageElement, event: MouseEvent) {
  if (reduced.matches || !stage.animate || !source.complete || !source.naturalWidth) return;
  const from = source.getBoundingClientRect();
  const to = stage.getBoundingClientRect();
  if (!from.width || !to.width) return;
  const x = event.clientX - from.left;
  const y = event.clientY - from.top;
  const hit = event.detail && x >= 0 && y >= 0 && x <= from.width && y <= from.height;
  const ox = hit ? x : from.width / 2;
  const oy = hit ? y : from.height / 2;
  const cols = from.width > 480 ? 5 : 3;
  const rows = 3;
  const w = to.width / cols;
  const h = to.height / rows;
  const animations: Animation[] = [];
  const tiles = document.createElement('div');
  tiles.setAttribute('aria-hidden', 'true');
  stage.appendChild(tiles);
  for (let col = 0; col < cols; col++) {
    for (let row = 0; row < rows; row++) {
      const tx = col * from.width / cols;
      const ty = row * from.height / rows;
      const distance = Math.hypot(tx + from.width / cols / 2 - ox, ty + from.height / rows / 2 - oy)
        / Math.hypot(from.width, from.height);
      const tile = document.createElement('div');
      tile.className = 'slice';
      Object.assign(tile.style, {
        width: w + .5 + 'px', height: h + .5 + 'px',
        left: col * w + 'px', top: row * h + 'px',
        backgroundImage: 'url("' + source.currentSrc + '")',
        backgroundSize: to.width + 'px ' + to.height + 'px',
        backgroundPosition: -col * w + 'px ' + -row * h + 'px',
      });
      tiles.appendChild(tile);
      const dx = from.left - to.left + tx - col * w;
      const dy = from.top - to.top + ty - row * h;
      animations.push(tile.animate([
        { transform: `translate(${dx}px,${dy}px) scale(${from.width / to.width},${from.height / to.height})`, opacity: .65 },
        { transform: `translate(${(col - (cols-1)/2)*6}px,${(row-1)*6}px) scale(.987)`, opacity: 1, offset: .74 },
        { transform: 'translate(0,0) scale(1)' },
      ], { duration: 460, delay: distance * 150 + col * 11, fill: 'both', easing: 'cubic-bezier(.22,.66,.28,1)' }));
    }
  }
  photo.style.visibility = 'hidden';
  const finish = () => {
    photo.style.visibility = '';
    tiles.remove();
    reduced.removeEventListener('change', finish);
  };
  reduced.addEventListener('change', finish);
  Promise.allSettled(animations.map(a => a.finished)).then(finish);
}

// FORMA Cube Turn (T181). The two photos share an edge. Using their actual
// widths as depth keeps portrait and landscape faces uncropped.
function turn(from: HTMLElement, to: HTMLElement, direction: number, duration: number) {
  const front = to.offsetWidth / 2;
  const side = from.offsetWidth / 2;
  const radius = Math.hypot(front, side);
  const options = { duration, easing: 'cubic-bezier(.32,.04,.19,1)', fill: 'both' as const };
  function face(element: HTMLElement, incoming: boolean) {
    // Ease the cube away from the viewer so both edges fit on small screens.
    const frames = Array.from({ length: 13 }, (_, i) => {
      const t = i / 12;
      const radians = t * Math.PI / 2;
      const depth = front * Math.cos(radians) + side * Math.sin(radians)
        + radius * 1.15 * Math.sin(Math.PI * t);
      const angle = direction * (Number(incoming) - t) * 90;
      return {
        transform: `perspective(${radius * 4}px) translateZ(${-depth}px) rotateY(${angle}deg) translateZ(${incoming ? side : front}px)`,
        filter: `brightness(${1 - Math.abs(angle) / 200})`,
      };
    });
    return element.animate(frames, options);
  }
  return [face(from, false), face(to, true)];
}

// FORMA Press Bloom. Keep the label visible under a translucent cyan pulse.
for (const button of document.querySelectorAll<HTMLElement>('.room-view button, .street-controls > button, .gallery-controls button')) {
  button.addEventListener('click', event => {
    if (reduced.matches || !button.animate) return;
    const rect = button.getBoundingClientRect();
    const bloom = document.createElement('span');
    bloom.ariaHidden = 'true';
    Object.assign(bloom.style, {
      position: 'absolute', pointerEvents: 'none', borderRadius: '50%', background: 'var(--cyan)',
      width: '230%', aspectRatio: '1', translate: '-50% -50%',
      left: event.detail ? event.clientX - rect.left + 'px' : '50%',
      top: event.detail ? event.clientY - rect.top + 'px' : '50%',
    });
    button.appendChild(bloom);
    const pulse = bloom.animate([{ scale: '0', opacity: .42 }, { scale: '1', opacity: 0 }],
      { duration: 430, easing: 'ease-out' });
    pulse.finished.finally(() => bloom.remove());
  });
}

// Native dialog enhancement of FORMA Essentials lightbox.
for (const dialog of document.querySelectorAll<HTMLDialogElement>('.room-view')) {
  if (typeof dialog.showModal !== 'function') continue;
  const stage = dialog.querySelector<HTMLElement>('.exposure')!;
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-rooms] a, [data-gallery] .enlarge'));
  const caption = dialog.querySelector('figcaption')!;
  const position = dialog.querySelector<HTMLElement>('.position')!;
  position.style.setProperty('--count', String(links.length));
  const queue: number[] = [];
  let active = 0;
  let generation = 0;
  let running = false;

  function makeFace(index: number) {
    const link = links[index];
    const source = link.closest('li')!.querySelector('img')!;
    const photo = new Image();
    photo.alt = source.alt;
    photo.draggable = false;
    photo.src = link.href;
    const face = document.createElement('div');
    face.className = 'face';
    face.style.setProperty('--aspect', String(Number(source.getAttribute('width')) / Number(source.getAttribute('height'))));
    face.appendChild(photo);
    return { face, photo, source };
  }
  function describe() {
    const name = links[active].closest('li')!.querySelector('figcaption, .prop-index__title')!.textContent;
    caption.textContent = name + ' · ' + (active + 1) + ' of ' + links.length;
    position.style.setProperty('--index', String(active));
  }
  function reset() {
    generation++;
    running = false;
    queue.length = 0;
    stage.replaceChildren();
  }
  async function move(direction: number) {
    if (links.length < 2) return;
    queue.push(direction);
    if (running) return;
    running = true;
    const session = generation;
    while (queue.length) {
      const step = queue.shift()!;
      const index = (active + step + links.length) % links.length;
      const { face, photo, source } = makeFace(index);
      const previous = stage.lastElementChild as HTMLElement;
      // Keep the current photo visible while the next full-size image loads.
      try { await photo.decode(); } catch { photo.src = source.currentSrc || source.src; }
      if (session !== generation || !dialog.open) return;
      active = index;
      describe();
      if (!reduced.matches && typeof stage.animate === 'function') {
        previous.ariaHidden = 'true';
        stage.appendChild(face);
        const animations = turn(previous, face, step, queue.length ? 270 : 510);
        await Promise.allSettled(animations.map(a => a.finished));
        animations.forEach(a => a.cancel());
        if (session !== generation || !dialog.open) return;
      }
      stage.replaceChildren(face);
    }
    running = false;
  }
  reduced.addEventListener('change', () => {
    if (reduced.matches) stage.getAnimations({ subtree: true }).forEach(a => a.finish());
  });
  let start: PointerEvent | undefined;
  stage.onpointerdown = event => {
    start = event.isPrimary ? event : undefined;
    if (start) stage.setPointerCapture(event.pointerId);
  };
  stage.onpointerup = event => {
    if (!start || start.pointerId !== event.pointerId) return;
    const dx = event.clientX - start.clientX;
    if (Math.abs(dx) > Math.max(44, Math.abs(event.clientY - start.clientY) * 1.5)) move(dx < 0 ? 1 : -1);
    start = undefined;
  };
  links.forEach((link, i) => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.onclick = event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.defaultPrevented) return;
      event.preventDefault();
      link.focus({ preventScroll: true });
      reset();
      active = i;
      const { face, photo, source } = makeFace(i);
      stage.appendChild(face);
      describe();
      dialog.showModal();
      const preview = link.matches('.previewing') && document.querySelector<HTMLImageElement>('.area-preview img');
      expand(face, photo, preview || source, event);
    };
  });
  dialog.querySelector<HTMLButtonElement>('[data-close]')!.onclick = () => dialog.close();
  dialog.querySelector<HTMLElement>('.browse')!.hidden = links.length < 2;
  dialog.querySelector<HTMLButtonElement>('[data-forward]')!.onclick = () => move(1);
  dialog.querySelector<HTMLButtonElement>('[data-back]')!.onclick = () => move(-1);
  dialog.onkeydown = e => {
    if (e.key === 'ArrowRight') move(1);
    if (e.key === 'ArrowLeft') move(-1);
  };
  dialog.onclick = event => { if (event.target === dialog) dialog.close(); };
  dialog.onclose = () => { if (!dialog.open) reset(); };
}
