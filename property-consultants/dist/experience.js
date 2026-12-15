const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const all = selector => [...document.querySelectorAll(selector)];
const cards = all('.journey article');
const chapters = all('.journey nav a');
const sea = document.querySelector('.tide');
const cover = document.querySelector('.vista img');
if (sea) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 1440 380');
  svg.setAttribute('preserveAspectRatio','none');
  svg.setAttribute('aria-hidden','true');
  svg.classList.add('contours');
  const curves = Array.from({length:innerWidth < 760 ? 12 : 30}, (_,i) => {
    const curve = document.createElementNS(svg.namespaceURI,'path');
    curve.setAttribute('fill','none');
    curve.setAttribute('stroke',i%5 ? '#00abed' : '#ffffff');
    curve.setAttribute('opacity',i%5 ? '.42' : '.29');
    svg.append(curve);
    return curve;
  });
  sea.append(svg);
  let target = 0, drift = 0, phase = 0, last = 0;
  sea.addEventListener('pointermove',event => target = event.clientX/innerWidth - .5);
  function paint(now) {
    const paused = reduced.matches || sea.querySelector('button')?.textContent.includes('Play');
    if (!last || (!paused && scrollY < sea.offsetHeight && now-last > 40)) {
      phase += .018;
      drift += (target-drift)*.06;
      last = now;
      curves.forEach((curve,i) => {
        const t = i/curves.length;
        const y = 180 + 174*t;
        const crest = 55*Math.sin(phase+t*3)+drift*140;
        curve.setAttribute('d',`M-50 ${y} C380 ${435-t*130} 610 ${90+crest+t*300} 900 ${y-50} S1200 ${crest+t*305} 1500 ${100+t*280}`);
      });
    }
    requestAnimationFrame(paint);
  }

  requestAnimationFrame(paint);
}
function scrollScene() {
  const distance = Math.min(scrollY, innerHeight);
  const animate = !reduced.matches && innerWidth > 760;
  if (sea) {
    sea.style.transform = animate ? 'translateY(' + distance * .16 + 'px)' : '';
    cover.style.transform = animate ? 'translateY(' + distance * .08 + 'px)' : '';
  }
  let active = 0;
  cards.forEach((card,i) => {
    const top = card.getBoundingClientRect().top;
    if (top < innerHeight * .55) active = i;
    card.querySelector('img').style.transform = animate ? 'translateY(' + Math.max(-14,Math.min(14,top * .025)) + 'px)' : '';
  });
  chapters.forEach((link,i) => link.setAttribute('aria-current',i === active ? 'step' : 'false'));
}
scrollScene();
addEventListener('scroll',scrollScene,{passive:true});
reduced.addEventListener('change',scrollScene);
try {
  if (!sessionStorage.getItem('shore-intro')) {
    document.querySelector('header .logo').classList.add('assemble');
    sessionStorage.setItem('shore-intro','seen');
  }
} catch {}
for (const el of all('.expand,.pill,.paths a,.journey article')) {
  el.onpointermove = event => {
    if (reduced.matches || event.pointerType !== 'mouse') return;
    const box = el.getBoundingClientRect();
    const x = (event.clientX-box.left)/box.width;
    const y = (event.clientY-box.top)/box.height;
    el.style.setProperty('--spot',x*100+'% '+y*100+'%');
    if (el.matches('.expand')) el.style.transform = 'perspective(850px) rotateX('+(0.5-y)*7+'deg) rotateY('+(x-.5)*7+'deg)';
    if (el.matches('.pill')) el.style.transform = 'translate('+(x-.5)*9+'px,'+(y-.5)*7+'px)';
  };
  el.onpointerleave = () => {
    el.style.transform = '';
    el.style.removeProperty('--spot');
  };
}
const lightbox = document.querySelector('#lightbox');
const pictures = all('.expand img');
if (lightbox) {
  let selected = 0;
  function showImage(i) {
    selected = (i+pictures.length)%pictures.length;
    const image = lightbox.querySelector('img');
    image.src = pictures[selected].src;
    image.alt = pictures[selected].alt;
    lightbox.querySelector('span').textContent = image.alt;
    if (!lightbox.open) lightbox.showModal();
  }
  lightbox.insertAdjacentHTML('beforeend','<div class="controls"><button aria-label="Previous room">‹</button><span aria-live="polite"></span><button aria-label="Next room">›</button></div>');
  const controls = lightbox.querySelectorAll('.controls button');
  controls[0].onclick = () => showImage(selected-1);
  controls[1].onclick = () => showImage(selected+1);
  lightbox.onkeydown = e => {
    if (e.key === 'ArrowRight') showImage(selected+1);
    if (e.key === 'ArrowLeft') showImage(selected-1);
  };
  pictures.forEach((image,i) => image.parentElement.onclick = () => showImage(i));
}
const slider = document.querySelector('.slider input');
if (slider) slider.oninput = () => slider.parentElement.style.setProperty('--split',slider.value+'%');
if (location.search.includes('type=professional') && document.querySelector('#purpose')) {
  document.querySelector('#purpose').textContent = 'Ask for a professional referral call. Give your own contact details and a safe time to talk. We’ll agree a secure way to share case information.';
}
for (const details of all('details')) {
  details.ontoggle = () => {
    if (details.open && !reduced.matches) details.querySelector('p').animate([{opacity:0,transform:'translateY(-6px)'},{opacity:1,transform:'none'}],{duration:320});
  };
}

