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

// Native dialog enhancement of FORMA Essentials lightbox.
for (const dialog of document.querySelectorAll<HTMLDialogElement>('.room-view')) {
  if (typeof dialog.showModal !== 'function') continue;
  const stage = dialog.querySelector<HTMLElement>('.exposure')!;
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-rooms] a, [data-gallery] .enlarge'));
  const caption = dialog.querySelector('figcaption')!;
  let active = 0;
  function show(index: number, event?: MouseEvent) {
    active = (index + links.length) % links.length;
    const link = links[active];
    const source = link.matches('.previewing') && matchMedia('(min-width:56rem)').matches
      ? document.querySelector<HTMLImageElement>('.area-preview img')!
      : link.closest('li')!.querySelector('img')!;
    const photo = new Image();
    photo.alt = source.alt;
    photo.src = link.href;
    stage.style.setProperty('--aspect', String(Number(source.getAttribute('width')) / Number(source.getAttribute('height'))));
    stage.replaceChildren(photo);
    const name = link.closest('li')!.querySelector('figcaption, .prop-index__title')!.textContent;
    caption.textContent = name + ' · ' + (active + 1) + ' of ' + links.length;
    if (!dialog.open) dialog.showModal();
    if (event) expand(stage, photo, source, event);
    else if (!reduced.matches) photo.animate([{ opacity: .3 }, { opacity: 1 }], { duration: 240 });
  }
  links.forEach((link, i) => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.onclick = event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.defaultPrevented) return;
      event.preventDefault();
      link.focus({ preventScroll: true });
      show(i, event);
    };
  });
  dialog.querySelector<HTMLButtonElement>('[data-close]')!.onclick = () => dialog.close();
  dialog.querySelector<HTMLElement>('.browse')!.hidden = links.length < 2;
  dialog.querySelector<HTMLButtonElement>('[data-forward]')!.onclick = () => show(active + 1);
  dialog.querySelector<HTMLButtonElement>('[data-back]')!.onclick = () => show(active - 1);
  dialog.onkeydown = e => {
    if (e.key === 'ArrowRight') show(active + 1);
    if (e.key === 'ArrowLeft') show(active - 1);
  };
  dialog.onclick = event => { if (event.target === dialog) dialog.close(); };
  dialog.onclose = () => { if (!dialog.open) stage.replaceChildren(); };
}
