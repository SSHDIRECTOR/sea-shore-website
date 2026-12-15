const find = selector => document.querySelector(selector);
const menu = find('#menu');
const nav = find('nav');
function toggleMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Close' : 'Menu';
}
menu.onclick = () => toggleMenu(!nav.classList.contains('open'));
nav.onclick = () => toggleMenu(false);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') toggleMenu(false);
});

const rooms = ['Hodge Hill · Shared lounge', 'Hall Green · Bedroom', 'Hall Green · Shared kitchen', 'Harborne · Bedroom', 'Hall Green · Shared lounge'];
const photo = find('#room');
let current = 0;
function changeRoom(step) {
  current = (current + step + rooms.length) % rooms.length;
  photo.src = current + '.jpg';
  photo.alt = find('#caption').textContent = rooms[current];
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    photo.animate([{opacity:.45},{opacity:1}], {duration:420});
  }
}
if (photo) {
find('#next').onclick = () => changeRoom(1);
find('#prev').onclick = () => changeRoom(-1);
let startX;
photo.ontouchstart = event => startX = event.touches[0].clientX;
photo.ontouchend = event => {
  const delta = startX - event.changedTouches[0].clientX;
  if (Math.abs(delta) > 50) changeRoom(Math.sign(delta));
};

}
function enquire(topic) {
  const referral = topic === 'referral';
  const title = referral ? 'Refer someone' : topic === 'room' ? 'Room enquiry' : 'Homes in ' + topic;
  find('#title').textContent = title;
  find('#message').textContent = referral
    ? 'Call us or email your contact details to discuss a referral. Please leave out personal case information.'
    : 'Ask the team about current availability, costs and what support you can get. Tell us a safe time to call you back.';
  find('#email').href = 'mailto:info@seashorehousing.co.uk?subject=' + encodeURIComponent(title);
  find('dialog[aria-labelledby]').showModal();
}
for (const area of ['Acocks Green','Billesley','Hall Green','Harborne','Hodge Hill','Northfield','Tyseley','Ward End']) {
  const button = document.createElement('button');
  button.textContent = area;
  button.onclick = () => enquire(area);
  find('.places')?.append(button);
}
for (const button of document.querySelectorAll('[data-topic]')) {
  button.onclick = () => enquire(button.dataset.topic);
}


