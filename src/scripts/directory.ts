// Swayform Index Rail. Keep each link usable on the first touch.
for (const list of document.querySelectorAll<HTMLOListElement>('[data-directory], [data-rooms]')) {
  const links = list.querySelectorAll('a');
  const wide = matchMedia('(min-width: 56rem)');
  const preview = document.createElement('figure');
  preview.className = 'area-preview';
  preview.setAttribute('aria-hidden', 'true');
  const directory = document.createElement('div');
  directory.className = 'area-directory';
  list.parentElement!.insertBefore(directory, list);
  directory.appendChild(list);
  directory.appendChild(preview);
  let active: HTMLAnchorElement | undefined;
  function select(link: HTMLAnchorElement) {
    if (!wide.matches || active === link) return;
    active?.classList.remove('previewing');
    active = link;
    link.classList.add('previewing');
    const photo = link.querySelector('.prop-index__photo')!.cloneNode(true) as HTMLElement;
    const image = photo.querySelector('img');
    if (image) image.loading = 'eager';
    const caption = document.createElement('figcaption');
    caption.textContent = link.querySelector('.prop-index__title')!.textContent;
    const frame = document.createElement('div');
    frame.className = 'filmstrip';
    frame.appendChild(photo);
    if (image) frame.appendChild(photo.cloneNode(true));
    preview.replaceChildren(frame, caption);
  }
  for (const link of links) {
    link.addEventListener('focus', () => select(link));
    link.addEventListener('pointermove', event => {
      if (event.pointerType !== 'touch') select(link);
    });
  }
  if (links.length) {
    select(links[0]);
    wide.addEventListener('change', () => select(links[0]));
  }
}
