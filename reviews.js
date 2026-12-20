import { base, bi, club, esc, external, icon, openDialog } from './shop-ui.js?v=16';
import { textReviews, screenReviews, prizeReviews } from './review-data.js?v=10';

// The first pair combines a relevant customer quote with a photo. These IDs
// refer to the unedited captions and photographs in review-data.js.
const topics = {
  plants: {
    text: ['33', '39', '44', '89', 'm12', 'm14'],
    screen: ['35', '36', '60', 'm1', 'm18', 'm28'],
  },
  gift: {
    text: ['8', '46'],
    screen: ['m3', '49', '1', '91'],
  },
  pots: {
    text: ['m11', '83'],
    screen: ['12', '27', '7', '13', '9', '3'],
  },
  spaces: {
    text: ['45', '94'],
    screen: ['22', '27', '79', '90', '43', '76'],
  },
};

function currentTopic() {
  const page = document.body.dataset.page;
  return page === 'plants' && new URLSearchParams(location.search).get('mode') === 'gift' ? 'gift' : page;
}

// Keep the original text/screenshot balance. Show giveaway prizes late and
// explicitly label them so they cannot be mistaken for purchases.
const layout = [
  'text',
  'screen',
  'text',
  'screen',
  'text',
  'screen',
  'screen',
  'text',
  'screen',
  'text',
  'screen',
  'text',
  'prize',
  'screen',
  'prize',
];
const storageKey = 'tsvetochnyy-ugolok:reviews:v2:';

function read(storage, topic) {
  try {
    return JSON.parse(window[storage].getItem(storageKey + topic)) || {};
  } catch {
    return {};
  }
}
function save(storage, topic, value) {
  try {
    window[storage].setItem(storageKey + topic, JSON.stringify(value));
  } catch {
    // When storage is disabled the current page can still show the full carousel.
  }
}

function shuffled(items) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// A queue per pool rotates the archive without repeating the previous session.
function draw(ids, count, previous) {
  const known = (list) => (Array.isArray(list) ? [...new Set(list.filter((id) => ids.includes(id)))] : []);
  const last = known(previous?.last);
  const queue = known(previous?.queue);
  if (queue.length < count) {
    const fresh = shuffled(ids.filter((id) => !queue.includes(id) && !last.includes(id)));
    const fill = fresh.splice(0, count - queue.length);
    queue.push(...fill, ...shuffled([...fresh, ...last.filter((id) => !queue.includes(id))]));
  }
  const picked = queue.splice(0, count);
  return { last: picked, queue };
}

function selection(topic) {
  const priority = topics[topic] || {};
  // On the pots page two captions about pots lead as text, still with their
  // original screenshot. The office case (18) is already on the spaces page.
  const groups = {
    text: textReviews
      .filter((r) => topic !== 'spaces' || r.id !== '18')
      .concat(screenReviews.filter((r) => priority.text?.includes(r.id))),
    screen: screenReviews.filter((r) => !priority.text?.includes(r.id)),
    prize: prizeReviews,
  };
  let { ids } = read('sessionStorage', topic);
  const valid =
    Array.isArray(ids) &&
    ids.length === layout.length &&
    new Set(ids).size === layout.length &&
    layout.every((group, i) => groups[group].some((r) => r.id === ids[i]));
  if (!valid) {
    const history = read('localStorage', topic);
    const next = {};
    const picks = {};
    for (const [group, reviews] of Object.entries(groups)) {
      const pool = reviews.map((r) => r.id);
      const matching = pool.filter((id) => priority[group]?.includes(id));
      // A single eligible review cannot rotate. Leave it in the main pool.
      const other = matching.length < 2 ? pool : pool.filter((id) => !matching.includes(id));
      const count = layout.filter((g) => g === group).length;
      const leadCount = Math.min(2, Math.floor(matching.length / 2));
      const lead = draw(matching, leadCount, history[group]?.lead);
      const rest = draw(other, count - leadCount, history[group]?.rest);
      next[group] = { lead, rest };
      picks[group] = [...lead.last, ...rest.last];
    }
    if (!priority.text) {
      const lead = picks.text.findIndex((id) =>
        groups.text.some((r) => r.id === id && r.image && r.quote.length >= 65),
      );
      if (lead > 0) picks.text.unshift(...picks.text.splice(lead, 1));
    }
    ids = layout.map((group) => picks[group].shift());
    save('sessionStorage', topic, { ids });
    save('localStorage', topic, next);
  }
  return ids.map((id, i) => ({
    ...groups[layout[i]].find((r) => r.id === id),
    format: layout[i],
  }));
}

const imageURL = (story) => `${base}/assets/reviews/${story.image}`;
const original = bi('Оригинал', 'Asl nusxa');
const enlarge = bi('Увеличить', 'Kattalashtirish');
const quote = (story) => `<blockquote lang="${story.lang}">«${esc(story.quote)}»</blockquote>`;
const screenshot = (story) => `<img loading="lazy" decoding="async" lang="${story.lang}"
  src="${imageURL(story)}" alt="${esc(story.quote)}">`;

function card(story, index) {
  const text = story.format === 'text';
  const date = story.date.split('-').reverse().join('.');
  const action = text ? original : enlarge;
  const source = story.format === 'prize' ? bi('Выигрыш', 'Yutuq') : 'Telegram';
  return `<figure class="customer-story" data-review="${story.id}" data-format="${story.format}">
    ${text ? quote(story) : `<div class="review-image">${screenshot(story)}</div>`}
    <figcaption>
      <span>${source} <span class="date-separator">·</span> <time title="${bi('Дата публикации в Telegram', 'Telegramda e’lon qilingan sana')}" datetime="${story.date}">${date}</time></span>
      ${
        story.image
          ? `<button type="button" class="review-open" data-index="${index}" aria-haspopup="dialog"
      aria-label="${action} · ${bi('отзыв', 'fikr')} ${index + 1}">${icon('plus')}${action}</button>`
          : ''
      }
    </figcaption>
  </figure>`;
}

function initViewer(grid, storyAt) {
  const dialog = document.createElement('dialog');
  dialog.className = 'review-viewer';
  dialog.setAttribute('aria-label', bi('Отзыв из Telegram', 'Telegramdagi fikr'));
  dialog.innerHTML = `<button type="button" class="dialog-close" aria-label="${bi('Закрыть', 'Yopish')}">${icon('close')}</button><img alt="">`;
  document.body.append(dialog);
  const image = dialog.querySelector('img');
  grid.addEventListener('click', (e) => {
    const target = e.target.closest('.review-image, .review-open');
    if (!target) return;
    const trigger = target.closest('figure').querySelector('.review-open');
    const story = storyAt(Number(trigger.dataset.index));
    dialog.style.removeProperty('--aspect');
    image.onload = () => dialog.style.setProperty('--aspect', image.naturalWidth / image.naturalHeight);
    image.lang = story.lang;
    image.alt = story.quote;
    image.src = imageURL(story);
    openDialog(dialog, trigger);
  });
}

export function initReviews() {
  let topic = currentTopic();
  let stories = selection(topic);
  const byTopic = new Map([[topic, stories]]);
  const controls = bi('Управление отзывами', 'Fikrlarni boshqarish');
  const html = `<section class="customer-stories section" id="reviews" aria-label="${bi('Отзывы покупателей', 'Xaridorlar fikrlari')}"><div class="wrap">
    <div class="stories-heading"><h2>${bi('Отзывы <em>покупателей.</em>', 'Xaridorlar <em>fikrlari.</em>')}</h2>
      <div role="group" aria-label="${controls}"><button data-prev aria-label="${bi('Предыдущий отзыв', 'Oldingi fikr')}">${icon('prev')}</button>
      <span class="counter"></span><button data-next aria-label="${bi('Следующий отзыв', 'Keyingi fikr')}">${icon('next')}</button><button data-pause></button></div>
    </div><div class="customer-story-grid" aria-atomic="true"></div>
    ${external(club, bi('Ещё в Telegram', 'Telegramda yana'))}</div></section>`;
  const after = document.querySelector('#supplies, #pots, #guide-next');
  if (after) after.insertAdjacentHTML('afterend', html);
  else document.querySelector('main .contact-band').insertAdjacentHTML('beforebegin', html);
  const section = document.querySelector('#reviews');
  const grid = section.querySelector('.customer-story-grid');
  const pause = section.querySelector('[data-pause]');
  const mobile = matchMedia('(max-width: 760px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let stopped = reduced.matches;
  let position = 0;
  initViewer(grid, (index) => stories[index]);
  grid.addEventListener('click', () => setPaused(true));

  function setPaused(value) {
    stopped = value;
    grid.setAttribute('aria-live', stopped ? 'polite' : 'off');
    pause.innerHTML = icon(stopped ? 'play' : 'pause');
    pause.setAttribute(
      'aria-label',
      stopped
        ? bi('Включить смену отзывов', 'Almashishni boshlash')
        : bi('Остановить смену отзывов', 'Almashishni to‘xtatish'),
    );
  }
  function paint() {
    grid.innerHTML = Array.from({ length: mobile.matches ? 1 : 2 }, (_, offset) => {
      const index = (position + offset) % stories.length;
      return card(stories[index], index);
    }).join('');
    section.querySelector('.counter').textContent = `${position + 1} / ${stories.length}`;
  }
  function change(step, manual = true) {
    if (manual) setPaused(true);
    position = (position + step + stories.length) % stories.length;
    paint();
  }
  section.querySelector('[data-prev]').onclick = () => change(-1);
  section.querySelector('[data-next]').onclick = () => change(1);
  pause.onclick = () => setPaused(!stopped);
  grid.addEventListener('focusin', () => setPaused(true));
  section.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'ArrowRight';
    if (grid.contains(event.target))
      section.querySelector(next ? '[data-next]' : '[data-prev]').focus({ preventScroll: true });
    change(next ? 1 : -1);
  });
  document.addEventListener('catalog:change', () => {
    const next = currentTopic();
    if (topic === next) return;
    topic = next;
    if (!byTopic.has(topic)) byTopic.set(topic, selection(topic));
    stories = byTopic.get(topic);
    position = 0;
    paint();
  });
  mobile.addEventListener('change', paint);
  reduced.addEventListener('change', () => setPaused(reduced.matches));

  let start;
  grid.addEventListener(
    'touchstart',
    (e) => {
      start = e.touches.length === 1 ? { point: e.touches[0], time: e.timeStamp } : null;
    },
    { passive: true },
  );
  grid.addEventListener('touchcancel', () => {
    start = null;
  });
  grid.addEventListener(
    'touchend',
    (e) => {
      if (!start) return;
      const { point, time } = start;
      start = null;
      const end = e.changedTouches[0];
      const dx = end.clientX - point.clientX;
      const dy = end.clientY - point.clientY;
      if (Math.abs(dx) > 55 && Math.abs(dy) < 48) {
        change(dx < 0 ? 1 : -1);
      } else if (e.cancelable && Math.hypot(dx, dy) < 8 && e.timeStamp - time < 400) {
        // Some touch browsers suppress a click just after a swipe. Activate
        // the same button on a short stationary image tap, exactly once.
        const photo = e.target.closest('.review-image');
        if (photo) {
          e.preventDefault();
          photo.closest('figure').querySelector('.review-open').click();
        }
      }
    },
    { passive: false },
  );
  let visible = false;
  new IntersectionObserver(([entry]) => (visible = entry.isIntersecting)).observe(grid);
  const pointer = matchMedia('(hover:hover)');
  setInterval(() => {
    if (
      visible &&
      !stopped &&
      !start &&
      !document.hidden &&
      !(pointer.matches && grid.matches(':hover')) &&
      !document.querySelector('dialog[open]')
    )
      change(1, false);
  }, 8500);
  setPaused(stopped);
  paint();
}
