import { language, languagePath, updateLanguageLinks } from './i18n.js?v=10';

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
  heart: 'M12 21 3.8 13C-2 7.3 5.2-1 12 6.1 18.8-1 26 7.3 20.2 13Z',
  gift: 'M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8C12 1 4 2 6 6Q7 8 12 8C12 1 20 2 18 6Q17 8 12 8',
  link: 'M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2',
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
  instagram: 'M8 3h8q5 0 5 5v8q0 5-5 5H8q-5 0-5-5V8q0-5 5-5ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M17.5 6.5v.3',
  pause: 'M8 5v14M16 5v14',
  play: 'M7 4v16l12-8z',
  plus: 'M4 12h16M12 4v16',
  up: 'M5 14l7-7 7 7',
  truck: 'M3 16V6h11v10H8m6-7h4l3 4v3h-2M8 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0M19 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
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
export function updateQuery(values) {
  const u = new URL(location.href);
  for (const [k, v] of Object.entries(values)) v ? u.searchParams.set(k, v) : u.searchParams.delete(k);
  history.replaceState(history.state, '', u.pathname + u.search + u.hash);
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
    more.innerHTML = bi('Поиск, цена и сортировка', 'Qidiruv, narx va tartib') + icon(open ? 'up' : 'down');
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
  // Restore expanded rows only for a deliberate language switch, never for a new filter.
  const key = 'flower-corner-grid:' + grid.id;
  let saved;
  try {
    const raw = sessionStorage.getItem(key);
    sessionStorage.removeItem(key);
    if (raw) {
      const state = JSON.parse(raw);
      if (state.href === location.href && Number.isInteger(state.rows) && state.rows > 0) saved = state;
    }
  } catch {
    // Browsers may disable storage.
  }
  document.querySelectorAll('[data-language]').forEach((link) => {
    link.addEventListener('click', () => {
      if (rows < 2) return;
      const top = document.querySelector('.site-header').getBoundingClientRect().bottom;
      const first = Array.from(grid.children).findIndex((el) => el.getBoundingClientRect().bottom > top + 44);
      const offset = grid.children[first]?.getBoundingClientRect().top;
      try {
        sessionStorage.setItem(key, JSON.stringify({ href: link.href, rows, first, offset }));
      } catch {
        // Language changes still work without storage.
      }
    });
  });
  return (list) => {
    const restore = saved;
    saved = null;
    items = list;
    rows = restore?.rows ?? 1;
    grid.replaceChildren();
    paint();
    if (restore && restore.first >= 0 && restore.offset < innerHeight) {
      const target = grid.children[restore.first];
      // The initial anchor scroll runs in the first frame.
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          if (!target?.isConnected) return;
          const top = target.getBoundingClientRect().top - restore.offset;
          window.scrollBy({ top, behavior: 'instant' });
        }),
      );
    }
  };
}
// Canonical URLs never include a customer's free-text search or filter history.
export function productURL(id, page = 'plants', mode = 'self') {
  const url = new URL(languagePath('/' + page + '/'), 'https://linaismailova-cloud.github.io');
  if (page === 'plants' && mode === 'gift') url.searchParams.set('mode', 'gift');
  url.searchParams.set('item', id);
  return url.href;
}

let showProduct;
export function registerProduct(openProduct) {
  showProduct = openProduct;
}

function copyAction(dialog, id) {
  const mode = new URLSearchParams(location.search).get('mode');
  const url = productURL(id, document.body.dataset.page, mode);
  const controls = document.createElement('div');
  controls.className = 'product-link';
  const label = bi('Скопировать ссылку', 'Havolani nusxalash');
  controls.innerHTML = `<button type="button" class="text-link">${icon('link')}${label}</button>
    <span role="status"></span>`;
  const button = controls.querySelector('button');
  const feedback = controls.querySelector('span');
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(url);
      feedback.textContent = bi('Ссылка скопирована', 'Havola nusxalandi');
    } catch {
      feedback.textContent = bi('Скопируйте ссылку', 'Havolani nusxalang');
      const field = document.createElement('input');
      field.type = 'url';
      field.readOnly = true;
      field.value = url;
      field.setAttribute('aria-label', feedback.textContent);
      feedback.append(field);
      field.focus();
      field.select();
    }
  });
  const copy = dialog.querySelector('.dialog-copy');
  copy.append(controls);
}

let returnY;
function setProductEntry(id, trigger) {
  const url = new URL(location.href);
  if (url.searchParams.get('item') === id && history.state?.openedItem === id) {
    returnY = history.state.catalogY;
    return;
  }
  returnY = trigger ? window.scrollY : null;
  if (url.searchParams.has('item')) {
    // Landing on a shared URL needs a catalog entry underneath the dialog too.
    url.searchParams.delete('item');
    if (!url.hash) url.hash = document.body.dataset.page === 'pots' ? 'pots' : 'catalog';
    history.replaceState(null, '', url);
  }
  url.searchParams.set('item', id);
  history.pushState({ openedItem: id, catalogY: returnY }, '', url);
  updateLanguageLinks();
}

function bindProductHistory() {
  const dialog = document.querySelector('#product-dialog');
  if (!dialog || !showProduct) return;
  function sync() {
    const url = new URL(location.href);
    const id = url.searchParams.get('item');
    if (dialog.open && dialog.dataset.item !== id) dialog.close();
    if (!id && returnY != null) {
      // The browser may scroll to the old #catalog anchor after popstate.
      const y = returnY;
      returnY = null;
      requestAnimationFrame(() => window.scrollTo({ top: y, behavior: 'instant' }));
    }
    if (id && !dialog.open && showProduct(id) === false) {
      url.searchParams.delete('item');
      history.replaceState(null, '', url);
      const note = document.createElement('p');
      note.setAttribute('role', 'status');
      note.className = 'catalog-note';
      note.textContent = bi(
        'Этого предложения уже нет. Посмотрите другие варианты в каталоге.',
        'Bu taklif endi mavjud emas. Katalogdagi boshqa variantlarni ko‘ring.',
      );
      (
        document.querySelector('#catalog .other-catalog') || document.querySelector('.catalog-heading')
      )?.after(note);
      note.scrollIntoView({ block: 'center', behavior: 'instant' });
    }
    updateLanguageLinks();
  }
  window.addEventListener('popstate', sync);
  sync();
}

export function openDialog(dialog, trigger, id) {
  if (id) {
    dialog.dataset.item = id;
    setProductEntry(id, trigger);
    copyAction(dialog, id);
  }
  dialog.showModal();
  dialog.scrollTop = 0;
  document.body.classList.add('dialog-open');
  dialog.addEventListener(
    'close',
    () => {
      document.body.classList.remove('dialog-open');
      if (id && history.state?.openedItem === id) history.back();
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
      dialog.querySelectorAll('video').forEach((v) => v.pause());
    },
    { once: true },
  );
}
export function initDialogs() {
  bindProductHistory();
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
    back.textContent = flipped ? bi('Лицевая сторона', 'Old tomoni') : bi('Оборотная сторона', 'Orqa tomoni');
  };
  select.addEventListener('change', () => {
    if (back.getAttribute('aria-pressed') === 'true') back.click();
  });
  positionCertificate(widget);
}

// Retain the full certificate at the bottom right unless it would intercept a
// control. Reserve the right margin first, then the free space in the masthead.
function positionCertificate(widget) {
  widget.insertAdjacentHTML('beforeend', icon('gift'));
  widget.title = widget.getAttribute('aria-label');
  const controls = 'a, button, input, textarea, select, summary, label, video, .review-image, .office-plan p, .office-plan dl, .office-plan figcaption, .office-copy blockquote, .office-copy p, .plant-card .source-price, .plant-card .item-info';
  const compact = matchMedia('(max-width: 1100px)');
  const main = document.querySelector('main');
  const header = document.querySelector('.site-header');
  const visible = new Set();
  let slot;
  let frame;
  function place() {
    frame = null;
    if (!slot) {
      widget.classList.remove('is-compact', 'in-header');
      slot = widget.getBoundingClientRect();
    }
    const compactRight = document.documentElement.clientWidth - 2;
    const compactTop = slot.bottom - 44;
    let shrink = false;
    let dock = false;
    for (const control of visible) {
      const r = control.getBoundingClientRect();
      if (r.right <= slot.left || r.top >= slot.bottom || r.bottom <= slot.top) continue;
      shrink = true;
      if (r.right > compactRight - 44 && r.bottom > compactTop) {
        dock = true;
        break;
      }
    }
    if (dock && compact.matches) {
      const favorites = header.querySelector('#favorites-button').getBoundingClientRect();
      const brand = header.querySelector('.brand').getBoundingClientRect();
      const gap = Math.min(12, (favorites.left - brand.right - 44) / 2);
      dock = gap >= 0;
      const right = document.documentElement.clientWidth - favorites.left + gap;
      widget.style.setProperty('--certificate-inset', right + 'px');
    }
    widget.classList.toggle('is-compact', shrink);
    widget.classList.toggle('in-header', dock && compact.matches);
  }
  function schedule() {
    frame ??= requestAnimationFrame(place);
  }
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting && entry.target.isConnected) visible.add(entry.target);
      else visible.delete(entry.target);
    }
    schedule();
  });
  function track(node, added) {
    if (!(node instanceof Element)) return;
    const watch = (el) => {
      if (added) observer.observe(el);
      else {
        observer.unobserve(el);
        visible.delete(el);
      }
    };
    if (node.matches(controls)) watch(node);
    node.querySelectorAll(controls).forEach(watch);
  }
  track(main, true);
  track(document.querySelector('footer'), true);
  new MutationObserver((changes) => {
    for (const change of changes) {
      change.removedNodes.forEach((node) => track(node, false));
      change.addedNodes.forEach((node) => track(node, true));
    }
    schedule();
  }).observe(main, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
  new ResizeObserver(schedule).observe(document.body);
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', () => {
    slot = null;
    schedule();
  });
  document.fonts.ready.then(schedule);
}
