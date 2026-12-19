import { localizeCatalog, catalogText } from './catalog-i18n.js?v=6';
import { checkedAt } from './stock.js?v=3';
import { products } from './catalog-data.js?v=4';
import { t } from './i18n.js?v=6';
import {
  bi,
  icon,
  esc,
  fmt,
  draft,
  photo,
  packSelect,
  packaging,
  progressiveRows,
  updateQuery,
  openDialog,
  external,
  club,
} from './shop-ui.js?v=6';

const multi = (p) => p.review.includes('multiple_prices_or_variants');
export const priceLabel = (p) =>
  multi(p)
    ? 'Цена и комплектация требуют уточнения'
    : p.price == null
      ? 'Цена по запросу'
      : p.price.toLocaleString('ru-RU') + ' сум';
export const reviewNotes = (p) =>
  p.review
    .filter((f) => f !== 'low_resolution_preview')
    .map(
      (f) =>
        ({
          multiple_prices_or_variants:
            'В публикации несколько цен или вариантов. Состав и итоговую цену подтвердим перед заказом.',
          ambiguous_dimensions_in_source:
            'Размер в исходной публикации неоднозначен. Уточните высоту конкретного растения.',
        })[f] || 'Данные требуют уточнения.',
    );
const wrapped = (p) => p.tags.includes('wrapped') || /упаковк|подарочн[а-яё]*.*корзин/iu.test(p.name);
const easy = (p) => /сансев|сансевь|замиокулькас|эпипремнум/iu.test(p.name);
const types = [
  ['all', 'Все растения'],
  ['easy', 'Для начинающих'],
  ['wrapped', bi('В упаковке', 'O‘ramda')],
  ['flowering', 'Цветущие'],
  ['large', 'Крупные'],
  ['planter', 'В авторских кашпо'],
];
const rank = (p) => (multi(p) ? Infinity : (p.price ?? Infinity));
export function selectProducts({
  category = 'all',
  query = '',
  budget = '',
  sort = 'source',
  scenario = 'self',
} = {}) {
  const needle = query.trim().toLocaleLowerCase('ru').replace(/ё/g, 'е');
  const list = products.filter((p) => {
    const fits =
      category === 'all' ||
      (category === 'easy' ? easy(p) : category === 'wrapped' ? wrapped(p) : p.tags.includes(category));
    return (
      fits &&
      (!needle ||
        (p.name + ' ' + p.description).toLocaleLowerCase('ru').replace(/ё/g, 'е').includes(needle)) &&
      (!budget || rank(p) <= Number(budget))
    );
  });
  const forGift = (p) =>
    wrapped(p) ? 3 : p.tags.includes('planter') ? 2 : p.tags.includes('flowering') ? 1 : 0;
  if (sort === 'price') list.sort((a, b) => rank(a) - rank(b));
  else if (sort === 'new') list.sort((a, b) => b.date.localeCompare(a.date));
  else if (scenario === 'gift') list.sort((a, b) => forGift(b) - forGift(a));
  return list;
}
function productImage(p) {
  return `<img src="${p.image}" alt="${esc(p.name)}" width="${p.width}" height="${p.height}" loading="lazy" decoding="async">`;
}
function card(p) {
  return `<article class="plant-card source-product">
    <button class="plant-image-button" data-catalog-product="${p.id}" aria-label="${bi('Подробнее', 'Batafsil')} · ${esc(p.name)}">${productImage(p)}<span class="image-open">${icon('out')}</span></button>
    <h3 lang="ru" data-source-copy><button data-catalog-product="${p.id}">${esc(p.name)}</button></h3>
    <p class="source-price">${priceLabel(p)}</p>
    <button class="plant-price" data-catalog-product="${p.id}">${bi('Подробнее', 'Batafsil')}${icon('arrow')}</button>
  </article>`;
}
export function initCatalog() {
  const section = document.querySelector('#catalog');
  const params = new URLSearchParams(location.search);
  let scenario = params.get('mode') === 'gift' ? 'gift' : 'self';
  let category = types.some(([id]) => id === params.get('category')) ? params.get('category') : 'all';
  section.innerHTML = `<nav class="other-catalog" aria-label="${bi('Разделы каталога', 'Katalog bo‘limlari')}">
    <a href="#catalog" aria-current="page">${bi('Растения', 'O‘simliklar')}</a>
    <a href="#supplies">${bi('Удобрения и аксессуары', 'O‘g‘it va aksessuarlar')}</a></nav>
    <div class="catalog-heading"><h2>${catalogText('Найдите своё растение.')}</h2>
      <div class="scenario-switch" role="group" aria-label="${t('Для кого выбираете растение')}">
      <button data-scenario="self">${t('Для себя')}</button><button data-scenario="gift">${t('В подарок')}</button></div>
    </div>
    <div class="catalog-hint"><p id="scenario-note"></p><a class="text-link" id="gift-link" href="#gift-builder"><span></span>${icon('down')}</a></div>
    <div class="gift-collections" role="group" aria-label="${bi('Подборки подарков', 'Sovg‘a to‘plamlari')}" hidden>
      ${[
        ['flowering', 'p72', 'Цветущие', 'Gullaydiganlar'],
        ['large', 'monstera', 'Большие', 'Yirik'],
        ['wrapped', 'p52', 'В упаковке', 'O‘ramda'],
      ]
        .map(
          ([key, img, ru, uz]) =>
            `<button data-filter="${key}" aria-pressed="false">${photo(img, '')}<span>${bi(ru, uz)}</span></button>`,
        )
        .join('')}
    </div>
    <div class="filter-list" role="group" aria-label="${t('Подборки растений')}">
      ${types.map(([id, label]) => `<button data-filter="${id}" aria-pressed="false">${t(label)}</button>`).join('')}
    </div>
    <form class="catalog-controls" role="search">
      <label>Поиск по названию<input type="search" name="query" placeholder="Например, антуриум" maxlength="100"></label>
      <label>Цена до<select name="budget"><option value="">Любая</option>
      ${[100000, 200000, 500000, 1000000].map((v) => `<option value="${v}">${fmt(v)}</option>`).join('')}</select></label>
      <label>Порядок<select name="sort"><option value="source">${bi('Рекомендуем', 'Tavsiya qilamiz')}</option><option value="new">Сначала новые</option><option value="price">По возрастанию цены</option></select></label>
      <button type="reset" class="text-link">Сбросить</button>
    </form>
    <p class="catalog-budget-note" hidden>В фильтре по цене не показаны позиции с несколькими ценами или неуказанной стоимостью.</p>
    <div class="count-line"><p id="catalog-count" aria-live="polite"></p>
      ${external(club + '/15581', bi('Наличие в Telegram', 'Telegramda mavjudligi'))}</div>
    <div class="catalog-grid" id="plant-grid"></div>
    <div id="catalog-empty" class="catalog-empty" hidden><h3>Ничего не найдено.</h3>
    <p>Попробуйте другое название или сбросьте фильтры. Поможем подобрать растение лично.</p>
    <button class="text-link" data-clear>${bi('Сбросить фильтры', 'Filtrlarni tozalash')}</button></div>
    <p class="catalog-note">${bi('Сверено с каталогом Раны', 'Rana katalogi bilan solishtirildi')} <time datetime="${checkedAt}">${checkedAt.split('-').reverse().join('.')}</time>. ${bi('Наличие и итоговую стоимость уточните перед заказом.', 'Buyurtma oldidan mavjudlik va narxni aniqlang. Nomlar rus tilida.')}</p>`;
  localizeCatalog(section);
  const form = section.querySelector('form');
  const row = progressiveRows(section, section.querySelector('#plant-grid'), card, localizeCatalog);
  for (const [name, param] of [
    ['query', 'q'],
    ['sort', 'sort'],
    ['budget', 'budget'],
  ]) {
    const f = form.elements[name],
      v = params.get(param);
    if (v && (!f.options || [...f.options].some((o) => o.value === v))) f.value = v.slice(0, 100);
  }
  function render() {
    const { query, budget, sort } = Object.fromEntries(new FormData(form));
    const list = selectProducts({ category, query, budget, sort, scenario });
    const gift = scenario === 'gift';
    section.querySelector('#scenario-note').textContent = gift
      ? bi(
          'Выберите подборку. Оформление можно изменить в карточке растения.',
          'To‘plamni tanlang. Bezatish turini o‘simlik sahifasida o‘zgartirish mumkin.',
        )
      : bi(
          'Выберите растение по опыту ухода, размеру или бюджету.',
          'Tajribangiz, o‘lcham va budjetga qarab o‘simlik tanlang.',
        );
    section.querySelector('#gift-link span').textContent = gift
      ? t('Подобрать подарок')
      : bi('Помогите выбрать', 'Tanlashga yordam bering');
    section.querySelector('#catalog-count').textContent =
      bi('Найдено растений — ', 'Topilgan o‘simliklar — ') + list.length;
    section.querySelector('#catalog-empty').hidden = !!list.length;
    section.querySelector('.catalog-budget-note').hidden = !budget;
    section.querySelector('.gift-collections').hidden = !gift;
    section.querySelectorAll('[data-filter]').forEach((b) => {
      const key = b.dataset.filter;
      b.setAttribute('aria-pressed', String(key === category));
      if (b.closest('.filter-list')) b.hidden = gift && ['flowering', 'large', 'wrapped'].includes(key);
    });
    section
      .querySelectorAll('[data-scenario]')
      .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.scenario === scenario)));
    row(list);
    updateQuery({
      category: category === 'all' ? '' : category,
      mode: gift ? 'gift' : '',
      q: query,
      budget,
      sort: sort === 'source' ? '' : sort,
    });
  }
  form.addEventListener('submit', (e) => e.preventDefault());
  form.addEventListener('input', render);
  form.addEventListener('reset', (e) => {
    e.preventDefault();
    category = 'all';
    form.elements.query.value = '';
    form.elements.budget.value = '';
    form.elements.sort.value = 'source';
    render();
  });
  const dialog = document.querySelector('#product-dialog');
  section.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    const { filter, scenario: mode, catalogProduct: id } = button.dataset;
    if (filter) {
      category = category === filter ? 'all' : filter;
      if (category === 'all') {
        form.elements.query.value = '';
        form.elements.budget.value = '';
      }
      render();
    }
    if (mode && mode !== scenario) {
      scenario = mode;
      form.reset();
    }
    if (button.hasAttribute('data-clear')) {
      form.reset();
      form.elements.query.focus();
    }
    if (!id) return;
    const p = products.find((product) => product.id === id);
    const target = document.querySelector('#product-details');
    const chosen = wrapped(p)
      ? /корзин/i.test(p.name)
        ? 'basket'
        : 'wrap'
      : scenario === 'gift'
        ? 'advice'
        : 'plain';
    target.innerHTML = `<div class="dialog-photo">${productImage(p)}</div><div class="dialog-copy">
      <h2 id="product-title" data-source-copy lang="ru">${esc(p.name)}</h2>
      <p class="source-price">${priceLabel(p)}</p>
      <p class="source-status">${bi('Публикация от ', 'E’lon sanasi ')}${p.date.split('-').reverse().join('.')}</p>
      ${p.description === p.name + '.' ? '' : `<p class="source-description-full" data-source-copy lang="ru">${esc(p.description.replace(p.name + '. ', ''))}</p>`}
      ${reviewNotes(p)
        .map((n) => `<p class="catalog-review-note">${n}</p>`)
        .join('')}
      ${packSelect('product-pack', chosen)}
      <a class="button button-gold" target="_blank" rel="noopener noreferrer">${bi('Уточнить у Раны', 'Ranadan so‘rash')}${icon('out')}</a>
      <small>${bi('Откроется черновик в Telegram. Наличие и итоговую цену уточним до заказа.', 'Telegramda xabar qoralamasi ochiladi. Buyurtmadan oldin narx va mavjudlikni aniqlaymiz.')}</small></div>`;
    localizeCatalog(target);
    const pack = target.querySelector('select');
    const update = () => {
      const [ru, uz] = packaging[pack.value];
      const purpose = scenario === 'gift';
      target.querySelector('a').href = draft(
        `Здравствуйте! Выбираю ${purpose ? 'в подарок' : 'для себя'} — ${p.name}. Цена в каталоге: ${priceLabel(p)}. Оформление: ${ru}. Подскажите наличие, размер, состав и итоговую стоимость с доставкой.`,
        `Assalomu alaykum! ${purpose ? 'Sovg‘aga' : 'O‘zimga'} ${p.name} tanlamoqchiman. Katalog narxi: ${catalogText(priceLabel(p), 'uz')}. Bezatish: ${uz}. Mavjudligi, o‘lchami, tarkibi va yetkazish bilan narxini ayting.`,
      );
    };
    pack.onchange = update;
    update();
    openDialog(dialog, button);
  });
  render();
}
