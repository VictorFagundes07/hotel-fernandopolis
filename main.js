const header = document.querySelector('.site-header');
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.primary-nav');
const compact = window.matchMedia('(max-width: 1180px)');
const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
const menuLabel = menu.querySelector('span');

function isPlainClick(event) {
  return !event.defaultPrevented && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

function setMenu(open) {
  header.toggleAttribute('data-menu-open', open);
  menu.setAttribute('aria-expanded', String(open));
  menuLabel.textContent = open ? 'Fechar' : 'Menu';
}

document.documentElement.classList.add('enhanced');
menu.hidden = false;
menu.addEventListener('click', () => setMenu(!header.hasAttribute('data-menu-open')));
compact.addEventListener('change', () => setMenu(false));

header.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!header.hasAttribute('data-menu-open') || !link || !isPlainClick(event)) return;
  setMenu(false);
});

document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || link.matches('.skip-link') || !isPlainClick(event) || !motion.matches) return;

  const target = document.getElementById(link.hash.slice(1));
  if (!target || Math.abs(target.getBoundingClientRect().top - header.offsetHeight) > window.innerHeight * 1.6) return;

  if (location.hash !== link.hash) history.pushState(null, '', link.hash);
  event.preventDefault();
  target.focus({ preventScroll: true });
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !header.hasAttribute('data-menu-open')) return;
  setMenu(false);
  menu.focus();
});

document.addEventListener('pointerdown', (event) => {
  if (header.hasAttribute('data-menu-open') && !header.contains(event.target)) setMenu(false);
});

document.addEventListener('focusin', (event) => {
  if (header.hasAttribute('data-menu-open') && !header.contains(event.target)) setMenu(false);
});

const viewPicker = document.querySelector('.hero-views');
const views = [...viewPicker.querySelectorAll('button')];
const heroPhotos = new Map([...document.querySelectorAll('.hero-photo')].map((photo) => [photo.dataset.view, photo]));
let activeView = views.find((button) => button.getAttribute('aria-pressed') === 'true');
let requestedView = activeView;

viewPicker.hidden = false;
viewPicker.addEventListener('click', async (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  requestedView = button;
  if (button === activeView) return;

  const photo = heroPhotos.get(button.dataset.show);
  try {
    await photo.decode();
  } catch {
    return;
  }
  if (button !== requestedView || button === activeView) return;

  activeView.setAttribute('aria-pressed', 'false');
  heroPhotos.get(activeView.dataset.show).classList.remove('is-current');
  button.setAttribute('aria-pressed', 'true');
  photo.classList.add('is-current');
  activeView = button;
});

const navLinks = new Map([...nav.querySelectorAll('a[href^="#"]')].map((link) => [link.hash.slice(1), link]));
const navSections = [...document.querySelectorAll('main > section[id]')].filter((section) => navLinks.has(section.id));
let currentNavLink;
let navFrame = 0;

function updateCurrentSection() {
  navFrame = 0;
  const guide = header.offsetHeight + Math.min(120, window.innerHeight * .16);
  let visibleLink = navLinks.get(navSections[0]?.id);
  for (const section of navSections) {
    if (section.getBoundingClientRect().top > guide) break;
    visibleLink = navLinks.get(section.id);
  }

  if (visibleLink === currentNavLink) return;
  currentNavLink?.removeAttribute('aria-current');
  visibleLink?.setAttribute('aria-current', 'location');
  currentNavLink = visibleLink;
}

function scheduleCurrentSection() {
  if (!navFrame) navFrame = requestAnimationFrame(updateCurrentSection);
}

window.addEventListener('scroll', scheduleCurrentSection, { passive: true });
window.addEventListener('resize', scheduleCurrentSection);
scheduleCurrentSection();

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    const entering = entries.filter((entry) => entry.isIntersecting);
    for (const [index, { target }] of entering.entries()) {
      target.style.setProperty('--reveal-delay', `${Math.min(index, 3) * 45}ms`);
      target.classList.replace('reveal-pending', 'reveal-visible');
      observer.unobserve(target);
    }
  });

  const belowFold = [...document.querySelectorAll('[data-reveal]')]
    .filter((item) => item.getBoundingClientRect().top >= window.innerHeight);
  for (const item of belowFold) {
    item.classList.add('reveal-pending');
    revealObserver.observe(item);
  }
}

function setupCarousel(carousel) {
  const track = carousel.querySelector('.carousel-track');
  const slides = [...track.querySelectorAll('.carousel-slide')];
  const controls = carousel.querySelector('.carousel-controls');
  const previous = controls.querySelector('[data-carousel-prev]');
  const next = controls.querySelector('[data-carousel-next]');
  const count = controls.querySelector('[data-carousel-count]');
  const title = controls.querySelector('[data-carousel-title]');
  const last = slides.length - 1;
  let current = -1;
  let frame = 0;

  function update() {
    frame = 0;
    const position = Math.max(0, Math.min(last, track.scrollLeft / track.clientWidth));

    // A sobreposição de escala mantém as bordas cobertas durante o deslocamento.
    for (const [index, slide] of slides.entries()) {
      const offset = motion.matches ? Math.max(-1, Math.min(1, position - index)) : 0;
      const distance = Math.abs(offset);
      slide.style.setProperty('--frame-pan', `${offset * 6}%`);
      slide.style.setProperty('--frame-zoom', 1 + distance * .16);
      slide.style.setProperty('--frame-opacity', 1 - distance * .30);
    }

    const active = Math.round(position);
    if (active === current) return;
    const oldSlide = slides[current];
    current = active;
    slides.forEach((slide, index) => { slide.tabIndex = index === current ? 0 : -1; });
    if (oldSlide && document.activeElement === oldSlide) slides[current].focus({ preventScroll: true });

    previous.setAttribute('aria-disabled', String(current === 0));
    next.setAttribute('aria-disabled', String(current === last));
    count.textContent = `${String(current + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    title.textContent = slides[current].dataset.gallery;
  }

  function scheduleUpdate() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  function goTo(index) {
    if (index < 0 || index > last || index === current) return;
    track.scrollTo({ left: index * track.clientWidth, behavior: motion.matches ? 'smooth' : 'instant' });
  }

  track.addEventListener('scroll', scheduleUpdate, { passive: true });
  track.addEventListener('keydown', (event) => {
    const destinations = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: last };
    if (!Object.hasOwn(destinations, event.key)) return;
    event.preventDefault();
    goTo(destinations[event.key]);
  });
  previous.addEventListener('click', () => goTo(current - 1));
  next.addEventListener('click', () => goTo(current + 1));
  motion.addEventListener('change', scheduleUpdate);
  new ResizeObserver(scheduleUpdate).observe(track);

  carousel.dataset.ready = '';
  controls.hidden = false;
  update();
}

document.querySelectorAll('[data-carousel]').forEach(setupCarousel);

const lightbox = document.querySelector('.lightbox');

if (typeof lightbox.showModal === 'function') {
  const image = lightbox.querySelector('img');
  const title = lightbox.querySelector('h2');
  let opener;

  document.querySelectorAll('.gallery-link').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || lightbox.open) return;
      event.preventDefault();
      opener = link;
      title.textContent = link.dataset.gallery;
      image.alt = link.querySelector('img').alt;
      image.src = link.href;
      image.hidden = false;
      lightbox.showModal();
    });
  });

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) lightbox.close();
  });

  lightbox.addEventListener('close', () => {
    if (lightbox.open) return;
    image.hidden = true;
    image.removeAttribute('src');
    opener?.focus({ preventScroll: true });
  });
}
