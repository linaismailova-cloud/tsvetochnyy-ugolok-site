import { language, languagePath, updateLanguageLinks } from './i18n.js?v=3';

export const bi = (ru, uz) => (language === 'uz' ? uz : ru);
export const channel = 'https://t.me/svetochniy_ugolok';
export const club = 'https://t.me/svetochniyuholok_chat_uz';
export const instagram = 'https://www.instagram.com/svetochniy_ugolok.uzb/';
export const base = '/tsvetochnyy-ugolok-site';
export const picturePath = (name) => `${base}/assets/store/${name}.webp`;
export const esc = (s) =>
  String(s ?? '').replace(
    /[<>"'&]/g,
    (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&#39;', '"': '&quot;' })[c],
  );
export const fmt = (n) => n.toLocaleString('ru-RU') + bi(' сум', ' so‘m');
export const draft = (ru, uz) => 'https://t.me/RM_3112?text=' + encodeURIComponent(bi(ru, uz));
export const external = (url, label, cls = 'text-link') =>
  `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${label}${icon('out')}</a>`;
export const photo = (src, alt, eager = false) =>
  `<img src="${picturePath(src)}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
const strokes = {
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  out: 'M5 19 19 5M6 5h13v13',
  prev: 'm14 5-7 7 7 7',
  next: 'm10 5 7 7-7 7',
  down: 'm6 9 6 6 6-6',
  close: 'M6 6l12 12M6 18 18 6',
  menu: 'M3 6h18M3 12h18M3 18h18',
  water: 'M12 3C9 7 5 11 5 15a7 7 0 0 0 14 0c0-4-4-8-7-12Z',
  sun: 'M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
  scissors: 'M9 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0M9 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0M9 15 21 3M9 9l12 12',
  leaf: 'M20 3C12 3 4 4 4 12a7 7 0 0 0 7 7c8 0 9-9 9-16ZM3 21 14 10',
  telegram: 'm2 10 19-7-4 18-6-5-3 2-1-5 10-7-8 8 2 2M2 10l5 3',
  instagram:
    'M8 3h8q5 0 5 5v8q0 5-5 5H8q-5 0-5-5V8q0-5 5-5ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M17.5 6.5v.3',
  pause: 'M8 5v14M16 5v14',
  play: 'M7 4v16l12-8z',
  plus: 'M4 12h16M12 4v16',
  up: 'M5 14l7-7 7 7',
  truck:
    'M3 16V6h11v10H8m6-7h4l3 4v3h-2M8 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0M19 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
  download: 'M4 16v4h16v-4M12 3v12m-5-5 5 5 5-5',
};
export const icon = (name) =>
  `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${strokes[name]}"/></svg>`;
export const packaging = {
  plain: ['Без упаковки', 'O‘ramsiz'],
  basket: ['В подарочной корзине', 'Sovg‘a savatida'],
  wrap: ['Подарочная упаковка', 'Sovg‘a o‘ramida'],
  advice: ['Помочь с выбором', 'Tanlashda yordam kerak'],
};
export function packSelect(id, selected = 'plain') {
  return `<label class="pack" for="${id}">${bi('Оформление', 'Bezatish')}
    <select name="pack" id="${id}">${Object.entries(packaging)
      .map(([v, n]) => `<option value="${v}" ${selected === v ? 'selected' : ''}>${bi(...n)}</option>`)
      .join('')}</select>
    <small>${bi('Возможность и стоимость оформления уточнит Рана.', 'Bezatish imkoniyati va narxini Rana aniqlab beradi.')}</small></label>`;
}
export function navCatalog(current) {
  return `<nav class="other-catalog" aria-label="${bi('Разделы каталога', 'Katalog bo‘limlari')}">
  ${[
    ['plants', bi('Растения', 'O‘simliklar')],
    ['pots', bi('Горшки и кашпо', 'Tuvak va kashpolar')],
    ['care', bi('Удобрения и аксессуары', 'O‘g‘it va aksessuarlar')],
  ]
    .filter(([key]) => current !== 'plants' || key !== 'pots')
    .map(
      ([k, n]) =>
        `<a href="${languagePath(k === 'care' ? '/plants/#supplies' : `/${k}/#${k === 'plants' ? 'catalog' : 'pots'}`)}" ${k === current ? 'aria-current="page"' : ''}>${n}</a>`,
    )
    .join('')}</nav>`;
}
export function updateQuery(values) {
  const u = new URL(location.href);
  for (const [k, v] of Object.entries(values)) v ? u.searchParams.set(k, v) : u.searchParams.delete(k);
  history.replaceState(null, '', u.pathname + u.search + u.hash);
  updateLanguageLinks();
}

// Keep the number of visible rows as the layout changes.
export function progressiveRows(section, grid, card, translate = () => {}) {
  let items = [],
    rows = 1,
    columns = 0;
  const form = section.querySelector('.catalog-controls');
  const more = document.createElement('button');
  more.type = 'button';
  more.className = 'search-toggle text-link';
  form.id = grid.id + '-settings';
  more.setAttribute('aria-controls', form.id);
  const mobile = matchMedia('(max-width: 580px)');
  const changed = () => [...new FormData(form).values()].some((v) => v && v !== 'source');
  function setOpen(open) {
    more.setAttribute('aria-expanded', String(open));
    more.innerHTML =
      bi('Поиск, цена и сортировка', 'Qidiruv, narx va tartib') + icon(open ? 'up' : 'down');
    form.hidden = !open;
    more.hidden = !mobile.matches;
  }
  form.before(more);
  more.onclick = () => setOpen(form.hidden);
  mobile.addEventListener('change', () => setOpen(!mobile.matches || changed()));
  queueMicrotask(() => setOpen(!mobile.matches || changed()));
  const actions = document.createElement('div');
  actions.className = 'grid-actions';
  grid.after(actions);
  function control(cls, content) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = cls;
    button.setAttribute('aria-controls', grid.id);
    button.innerHTML = content;
    actions.append(button);
    return button;
  }
  const expand = control('button expand-grid', bi('Ещё', 'Yana') + icon('plus'));
  const collapse = control('text-link collapse-grid', bi('Свернуть', 'Yig‘ish') + icon('up'));
  const columnCount = () => getComputedStyle(grid).gridTemplateColumns.split(' ').length;

  function paint() {
    columns = columnCount();
    rows = Math.min(rows, Math.max(1, Math.ceil(items.length / columns)));
    const end = Math.min(rows * columns, items.length);
    while (grid.childElementCount > end) grid.lastElementChild.remove();
    if (grid.childElementCount < end) {
      const batch = document.createElement('template');
      batch.innerHTML = items.slice(grid.childElementCount, end).map(card).join('');
      translate(batch.content);
      grid.append(batch.content);
    }
    actions.hidden = items.length <= columns;
    expand.hidden = end === items.length;
    collapse.hidden = rows === 1;
  }
  function showRow(next) {
    const first = next === 1 ? 0 : grid.childElementCount;
    rows = next;
    paint();
    const target = grid.children[first];
    target?.querySelector('button')?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: 'start', behavior: 'instant' });
  }
  expand.onclick = () => showRow(rows + 1);
  collapse.onclick = () => showRow(1);
  const observer = new ResizeObserver(() => {
    if (columns !== columnCount()) paint();
  });
  observer.observe(grid);
  return (list) => {
    items = list;
    rows = 1;
    grid.replaceChildren();
    paint();
  };
}
export function openDialog(dialog, trigger) {
  dialog.showModal();
  dialog.scrollTop = 0;
  document.body.classList.add('dialog-open');
  dialog.addEventListener(
    'close',
    () => {
      document.body.classList.remove('dialog-open');
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
      dialog.querySelectorAll('video').forEach((v) => v.pause());
    },
    { once: true },
  );
}
export function initDialogs() {
  for (const d of document.querySelectorAll('dialog')) {
    d.querySelector('.dialog-close')?.addEventListener('click', () => d.close());
    d.addEventListener('click', (e) => {
      const r = d.getBoundingClientRect();
      if (
        e.target === d &&
        (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      )
        d.close();
    });
  }
}
export function bindCertificate() {
  const widget = document.querySelector('#cert-widget');
  const dialog = document.querySelector('#certificate');
  const select = dialog.querySelector('select');
  const update = () => {
    const sum = Number(select.value);
    const formatted = sum.toLocaleString('ru-RU');
    const card = dialog.querySelector('.cert-art');
    card.src = picturePath(sum / 1000);
    card.alt = bi('Сертификат на ', 'Sertifikat ') + fmt(sum);
    dialog.querySelector('.cert-order').href = draft(
      `Здравствуйте! Хочу купить подарочный сертификат на ${formatted} сум. Как его получить?`,
      `Assalomu alaykum! ${formatted} so‘mlik sovg‘a sertifikatini olmoqchiman. Uni qanday olsa bo‘ladi?`,
    );
  };
  select.addEventListener('change', update);
  update();
  document.querySelectorAll('[data-cert]').forEach((t) => (t.onclick = () => openDialog(dialog, t)));
  const back = dialog.querySelector('.cert-flip');
  back.onclick = () => {
    const flipped = back.getAttribute('aria-pressed') !== 'true';
    back.setAttribute('aria-pressed', String(flipped));
    dialog.querySelector('.cert-art').hidden = flipped;
    dialog.querySelector('.cert-back').hidden = !flipped;
    back.textContent = flipped
      ? bi('Лицевая сторона', 'Old tomoni')
      : bi('Оборотная сторона', 'Orqa tomoni');
  };
  select.addEventListener('change', () => {
    if (back.getAttribute('aria-pressed') === 'true') back.click();
  });
  // Keep the certificate anchored. Leave room for keyboard focus behind it.
  document.addEventListener('focusin', (event) => {
    if (!event.target.closest('main,footer') || dialog.open) return;
    const rect = event.target.getBoundingClientRect(),
      card = widget.getBoundingClientRect();
    if (
      rect.right >= card.left &&
      rect.bottom >= card.top &&
      rect.top < innerHeight &&
      event.target.matches(':focus-visible')
    )
      event.target.scrollIntoView({ block: 'center', behavior: 'instant' });
  });
}
