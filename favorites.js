import { bi, icon, esc, openDialog, draft, productURL } from './shop-ui.js?v=15';
import { languagePath } from './i18n.js?v=10';
import { products } from './catalog-data.js?v=15';
import { pots } from './pots-data.js?v=10';

const key = 'tsvetochnyy-ugolok:favorites:v1';
// Resolve only live offers. Never keep prices, customer input or draft messages in storage.
const offers = new Map([...products, ...pots].map((p) => [p.id, p]));
let saved = new Set();
let persistent = true;

function readSaved() {
  if (!persistent) return;
  try {
    const raw = localStorage.getItem(key);
    const ids = raw ? JSON.parse(raw) : [];
    saved = new Set(Array.isArray(ids) ? ids.filter((id) => offers.has(id)) : []);
  } catch (error) {
    if (error instanceof SyntaxError) saved.clear();
    else persistent = false;
  }
}

const toggleLabel = (on) =>
  on
    ? bi('Убрать из избранного', 'Sevimlilardan olib tashlash')
    : bi('Добавить в избранное', 'Sevimlilarga qo‘shish');

export function favoriteButton(p) {
  const on = saved.has(p.id);
  return `<button type="button" class="favorite-toggle" data-favorite="${esc(p.id)}"
    title="${toggleLabel(on)}" aria-label="${toggleLabel(on)} · ${esc(p.name)}"
    aria-pressed="${on}">${icon('heart')}</button>`;
}

export function favoritesButton() {
  return `<button type="button" id="favorites-button" aria-controls="favorites-dialog" aria-haspopup="dialog"
    title="${bi('Избранное', 'Sevimlilar')}">${icon('heart')}<span id="favorites-count" hidden></span></button>`;
}

export function favoritesDialog() {
  return `<dialog id="favorites-dialog" aria-labelledby="favorites-title">
    <div class="favorites-head">
      <h2 id="favorites-title">${bi('Избранное', 'Sevimlilar')}</h2>
      <button type="button" class="dialog-close" aria-label="${bi('Закрыть', 'Yopish')}">${icon('close')}</button>
    </div>
    <div class="favorites-body">
      <div id="favorites-empty">
        <p>${bi('Нажмите на сердечко у растения или кашпо, чтобы сохранить его здесь.', 'O‘simlik yoki kashponi shu yerga saqlash uchun yurakchani bosing.')}</p>
        <div class="actions">
          <a class="text-link" href="/plants/#catalog">${bi('Выбрать растение', 'O‘simlik tanlash')}${icon('arrow')}</a>
          <a class="text-link" href="/pots/#pots">${bi('Выбрать кашпо', 'Kashpo tanlash')}${icon('arrow')}</a>
        </div>
      </div>
      <p class="favorites-notice" hidden>${bi('Браузер запретил сохранение. Подборка доступна только на этой странице.', 'Brauzer saqlashni chekladi. Ro‘yxat faqat shu sahifada mavjud.')}</p>
      <ul id="favorites-list"></ul>
    </div>
    <div class="favorites-footer" hidden>
      <details class="request-text"><summary>${bi('Посмотреть текст запроса', 'So‘rov matnini ko‘rish')}</summary><p></p></details>
      <div id="favorites-actions"></div>
      <small>${bi('Откроется черновик в Telegram. Вы сами решаете, когда его отправить.', 'Telegramda qoralama ochiladi. Xabarni o‘zingiz yuborasiz.')}</small>
    </div>
  </dialog>`;
}

const pageOf = (p) => (p.images ? 'pots' : 'plants');
function requests(items, price) {
  const greeting = bi(
    'Здравствуйте! Подскажите, пожалуйста, что из моего избранного есть в наличии и сколько это стоит?',
    'Assalomu alaykum! Sevimlilar ro‘yxatimdan qaysilari mavjud va ularning narxi qancha?',
  );
  // Prefer one draft. For long lists omit links first, then split at item boundaries.
  const lines = items.map((p) => '• ' + p.name + ' — ' + price(p));
  const links = lines.map((line, i) => line + '\n' + productURL(items[i].id, pageOf(items[i])));
  const full = [greeting, ...links].join('\n');
  const fits = (s) => draft(s, s).length <= 4000;
  if (fits(full)) return [full];
  const result = [];
  let message = greeting;
  for (const line of lines) {
    if (!fits(message + '\n' + line)) {
      result.push(message);
      message = greeting;
    }
    message += '\n' + line;
  }
  return [...result, message];
}

export function initFavorites(price) {
  const launcher = document.getElementById('favorites-button');
  const count = document.getElementById('favorites-count');
  const dialog = document.getElementById('favorites-dialog');
  const list = dialog.querySelector('#favorites-list');
  const footer = dialog.querySelector('.favorites-footer');

  function renderList() {
    const items = [...saved].map((id) => offers.get(id));
    dialog.querySelector('#favorites-empty').hidden = !!items.length;
    dialog.querySelector('.favorites-notice').hidden = persistent;
    list.innerHTML = items
      .map((p) => {
        const url = languagePath('/' + pageOf(p) + '/?item=' + encodeURIComponent(p.id));
        return `<li class="favorite-item">
        <a href="${esc(url)}"><img src="${p.image || p.images[0].src}" width="72" height="90" loading="lazy" alt="">
          <span><span lang="ru">${esc(p.name)}</span><strong>${esc(price(p))}</strong></span></a>
        <button type="button" data-remove-favorite="${esc(p.id)}" aria-label="${toggleLabel(true)} · ${esc(p.name)}"
          title="${toggleLabel(true)}">${icon('close')}</button>
      </li>`;
      })
      .join('');
    footer.hidden = !items.length;
    const messages = items.length ? requests(items, price) : [];
    footer.querySelector('details').open = false;
    footer.querySelector('p').textContent = messages.join('\n\n');
    footer.querySelector('#favorites-actions').innerHTML = messages
      .map((message, i) => {
        const title =
          messages.length === 1
            ? bi('Уточнить наличие у Раны', 'Ranadan mavjudligini so‘rash')
            : bi('Запрос', 'So‘rov') + ' ' + (i + 1) + ' / ' + messages.length;
        return `<a ${i ? '' : 'id="favorites-request"'} class="button" target="_blank" rel="noopener noreferrer"
        href="${esc(draft(message, message))}">${title}${icon('telegram')}</a>`;
      })
      .join('');
  }

  function sync() {
    count.textContent = saved.size || '';
    count.hidden = !saved.size;
    launcher.setAttribute('aria-label', bi('Избранное', 'Sevimlilar') + ' · ' + saved.size);
    for (const el of document.querySelectorAll('[data-favorite]')) {
      const id = el.dataset.favorite;
      const on = saved.has(id);
      el.setAttribute('aria-pressed', String(on));
      el.title = toggleLabel(on);
      el.setAttribute('aria-label', el.title + ' · ' + offers.get(id).name);
    }
    if (dialog.open) renderList();
  }
  function refresh() {
    readSaved();
    sync();
  }
  function toggle(id, remove) {
    if (!offers.has(id)) return;
    if (remove || saved.has(id)) saved.delete(id);
    else saved.add(id);
    try {
      localStorage.setItem(key, JSON.stringify([...saved]));
    } catch {
      persistent = false;
    }
    sync();
  }
  launcher.onclick = () => {
    renderList();
    openDialog(dialog, launcher);
  };
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-favorite]');
    if (button) toggle(button.dataset.favorite, false);
  });
  list.addEventListener('click', (event) => {
    const remove = event.target.closest('[data-remove-favorite]');
    if (!remove) return;
    const pos = [...list.children].indexOf(remove.closest('li'));
    toggle(remove.dataset.removeFavorite, true);
    const item = list.children[pos] || list.lastElementChild;
    (item?.querySelector('button') || dialog.querySelector('.dialog-close')).focus();
  });
  dialog.addEventListener('click', (event) => {
    if (event.target.closest('#favorites-empty a')) dialog.close();
  });
  window.addEventListener('storage', (event) => {
    if (event.key === key || event.key === null) refresh();
  });
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) refresh();
  });
  refresh();
}
