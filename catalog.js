import { localizeCatalog, catalogText } from './catalog-i18n.js?v=10';
import { plantFacts } from './plant-facts.js?v=10';
import { selectionPreferences } from './plant-selection.js?v=10';
import { checkedAt } from './stock.js?v=10';
import { products } from './catalog-data.js?v=10';
import { t } from './i18n.js?v=10';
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
  registerProduct,
  productURL,
  club,
} from './shop-ui.js?v=10';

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
const planter = (p) => p.tags.includes('planter') || /в авторском (горшке|кашпо)/iu.test(p.name);
const types = [
  ['all', bi('Все растения', 'Barcha o‘simliklar'), () => true],
  ['easy', bi('Для начинающих', 'Yangi boshlovchilar uchun'), easy],
  ['wrapped', bi('В упаковке', 'O‘ramda'), wrapped],
  ['flowering', bi('Цветущие', 'Gullaydiganlar'), (p) => p.tags.includes('flowering')],
  ['large', bi('Крупные', 'Yirik'), (p) => p.tags.includes('large')],
  ['planter', bi('В авторских кашпо', 'Mualliflik tuvaklarida'), planter],
  ['wick', bi('На фитиле', 'Pilikli sug‘orish'), (p) => plantFacts[p.id]?.watering === 'wick'],
  ['soilFree', bi('Без грунта', 'Tuproqsiz'), (p) => plantFacts[p.id]?.soilFree],
];
const typeById = new Map(types.map((type) => [type[0], type]));
const needs = new Map([
  ['shade', bi('Мало света', 'Yorug‘lik kam')],
  ['sun', bi('Солнечное окно', 'Quyoshli deraza')],
  ['pets', bi('Есть питомцы', 'Uy hayvonlari bor')],
]);
const latin = 'a b v g d e j z i y k l m n o p r s t u f x ts ch sh sh _ i _ e yu ya'.split(' ');
function searchKey(value) {
  return value
    .toLocaleLowerCase('ru')
    .replace(/ё/g, 'е')
    .replace(/[а-я]/g, (c) => latin[c.charCodeAt(0) - 1072])
    .replace(/[‘’ʻʼ'\s".,«»_-]+/g, '')
    .replaceAll('kh', 'x')
    .replaceAll('zh', 'j')
    .replaceAll('iya', 'ia');
}
const synonyms = {
  sanseveria: 'sansevieria',
  anthurium: 'anturium',
  cactus: 'kaktus',
  croton: 'kroton',
  zamiyokulkas: 'zamiokulkas',
  zamioculcas: 'zamiokulkas',
  hyacinth: 'giatsint',
  syngonium: 'singonium',
  bamboo: 'bambuk',
  ficus: 'fikus',
  calathea: 'kalatea',
  dracaena: 'dratsena',
};
const searchNames = new Map(products.map((p) => [p.id, searchKey(p.name + ' ' + p.description)]));
function itemInfo(p) {
  const values = [];
  if (!p.review.includes('ambiguous_dimensions_in_source') && !/\d,\d/.test(p.description)) {
    const size = p.description.match(/(?:^|[\s,])(\d{1,3})\s*(см|метр|м)(?![а-яa-z])/i);
    if (size && !p.name.includes(size[0].trim())) {
      values.push(size[1] + ' ' + (size[2] === 'см' ? bi('см', 'sm') : bi('м', 'm')));
    }
  }
  if (p.id === 'shop-p21') values.push(bi('Без пересадки', 'Ko‘chirib ekishsiz'));
  else if (/с горшком|входит горшок/iu.test(p.description))
    values.push(bi('Горшок в цене', 'Tuvak narxga kiradi'));
  else if (p.id === 'shop-p36') values.push(bi('10 стеблей и ваза', '10 ta poya va vaza'));
  else if (planter(p) && !/авторск/iu.test(p.name)) values.push(bi('Авторское кашпо', 'Mualliflik tuvagi'));
  else if (plantFacts[p.id]?.soilFree) values.push(bi('Без грунта', 'Tuproqsiz'));
  else if (plantFacts[p.id]?.watering === 'wick' && !/фитил/iu.test(p.name))
    values.push(bi('На фитиле', 'Pilikli sug‘orish'));
  if (!values.length && easy(p)) values.push(bi('Для начинающих', 'Yangi boshlovchilar uchun'));
  return values.join(' · ');
}
const rank = (p) => (multi(p) ? Infinity : (p.price ?? Infinity));
export function selectProducts({
  category = 'all',
  query = '',
  budget = '',
  sort = 'source',
  scenario = 'self',
} = {}) {
  const key = searchKey(query);
  const needle = Object.hasOwn(synonyms, key) ? synonyms[key] : key;
  const matches = typeById.get(category)?.[2];
  if (!matches) return [];
  const list = products.filter((p) => {
    return (
      matches(p) &&
      (!needle || searchNames.get(p.id).includes(needle)) &&
      (!budget || rank(p) <= Number(budget))
    );
  });
  const forGift = (p) => (wrapped(p) ? 3 : planter(p) ? 2 : p.tags.includes('flowering') ? 1 : 0);
  if (sort === 'price') list.sort((a, b) => rank(a) - rank(b));
  else if (sort === 'new') list.sort((a, b) => b.date.localeCompare(a.date));
  else if (scenario === 'gift') list.sort((a, b) => forGift(b) - forGift(a));
  return list;
}
function productImage(p) {
  return `<img src="${p.image}" alt="${esc(p.name)}" width="${p.width}" height="${p.height}" loading="lazy" decoding="async">`;
}
function card(p) {
  const info = itemInfo(p);
  return `<article class="plant-card source-product">
    <button class="plant-image-button" data-catalog-product="${p.id}" aria-label="${bi('Подробнее', 'Batafsil')} · ${esc(p.name)}">${productImage(p)}<span class="image-open">${icon('out')}</span></button>
    <h3 lang="ru" data-source-copy><button data-catalog-product="${p.id}">${esc(p.name)}</button></h3>
    ${info ? `<p class="item-info">${info}</p>` : ''}
    <p class="source-price">${priceLabel(p)}</p>
    <button class="plant-price" data-catalog-product="${p.id}">${bi('Подробнее', 'Batafsil')}${icon('arrow')}</button>
  </article>`;
}
function counted(n) {
  const suffix = n % 10,
    last = n % 100;
  const word =
    last >= 11 && last <= 14
      ? 'растений'
      : suffix === 1
        ? 'растение'
        : suffix >= 2 && suffix <= 4
          ? 'растения'
          : 'растений';
  return bi(`${n} ${word}`, `${n} ta o‘simlik`);
}
function resultHeading(n) {
  if (!n) return bi('Изменим подбор?', 'Tanlovni o‘zgartiramizmi?');
  const singular = n % 10 === 1 && n % 100 !== 11;
  return bi((singular ? 'Подходит ' : 'Подходят ') + counted(n), `${counted(n)} mos keldi`);
}
export function initCatalog() {
  const section = document.querySelector('#catalog');
  const params = new URLSearchParams(location.search);
  let scenario = params.get('mode') === 'gift' ? 'gift' : 'self';
  let category = typeById.has(params.get('category')) ? params.get('category') : 'all';
  let need = needs.has(params.get('need')) ? params.get('need') : '';
  let compact =
    params.get('picked') === '1' || !!(params.get('q') || params.get('budget') || category !== 'all');
  let editing = false;
  section.innerHTML = `<nav class="other-catalog" aria-label="${bi('Разделы каталога', 'Katalog bo‘limlari')}">
    <a href="#catalog" aria-current="page">${bi('Растения', 'O‘simliklar')}</a>
    <a href="#supplies">${bi('Удобрения и аксессуары', 'O‘g‘it va aksessuarlar')}</a></nav>
    <div id="selection-result" hidden>
      <h2 tabindex="-1" aria-live="polite"></h2>
      <div class="chosen-filters"><p></p><button class="text-link" type="button" aria-controls="catalog-filters" data-edit>${bi('Изменить', 'O‘zgartirish')}</button></div>
    </div>
    <div id="catalog-filters">
    <div class="catalog-heading"><h2>${catalogText('Найдите своё растение.')}</h2>
      <div class="scenario-switch" role="group" aria-label="${t('Для кого выбираете растение')}">
      <button data-scenario="self">${t('Для себя')}</button><button data-scenario="gift">${t('В подарок')}</button></div>
    </div>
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
    <select class="collection-select" aria-label="${bi('Подборка растений', 'O‘simliklar to‘plami')}">
      ${types.map(([id, label]) => `<option value="${id}">${label}</option>`).join('')}
    </select>
    <div class="filter-list" role="group" aria-label="${t('Подборки растений')}">
      ${types.map(([id, label]) => `<button data-filter="${id}" aria-pressed="false">${label}</button>`).join('')}
    </div>
    <form class="catalog-controls" role="search">
      <label>Поиск по названию<input type="search" name="query" placeholder="Например, антуриум" maxlength="100"></label>
      <label>Цена до<select name="budget"><option value="">Любая</option>
      ${[100000, 200000, 500000, 1000000].map((v) => `<option value="${v}">${fmt(v)}</option>`).join('')}</select></label>
      <label>Порядок<select name="sort"><option value="source">${bi('Рекомендуем', 'Tavsiya qilamiz')}</option><option value="new">Сначала новые</option><option value="price">По возрастанию цены</option></select></label>
      <button type="reset" class="text-link">Сбросить</button>
    </form>
    <div class="count-line">
      <p id="catalog-count" aria-live="polite"></p>
      <button class="button" type="button" data-apply>${bi('Показать растения', 'O‘simliklarni ko‘rish')}${icon('down')}</button>
    </div>
    </div>
    <div class="catalog-grid" id="plant-grid"></div>
    <div id="catalog-empty" class="catalog-empty" hidden><h3>${bi('Подходящих растений пока нет', 'Mos o‘simlik topilmadi')}</h3>
      <p></p>
      <div class="actions">
        <button class="button" type="button" data-alternative></button>
        <button class="text-link" type="button" data-clear>${bi('Сбросить фильтры', 'Filtrlarni tozalash')}</button>
      </div>
    </div>
    <div class="catalog-next">
      <a class="button button-outline" id="stock-request" target="_blank" rel="noopener noreferrer">${bi('Уточнить наличие у Раны', 'Ranadan mavjudligini so‘rash')}</a>
      <a class="text-link" id="gift-link" href="#gift-builder"><span></span>${icon('down')}</a>
    </div>
    <div class="need-choice">
      <p>${bi('Подберём с учётом условий дома', 'Uyingiz sharoitiga qarab tanlaymiz')}</p>
      <div>${[...needs].map(([key, label]) => `<a class="text-link" href="#gift-builder" data-need="${key}">${label}${icon('arrow')}</a>`).join('')}</div>
    </div>
    <p class="catalog-budget-note" hidden>${bi('В подборке по бюджету только растения с одной указанной ценой.', 'Budjet bo‘yicha tanlovda faqat bitta narxi ko‘rsatilgan o‘simliklar bor.')}</p>
    <p class="catalog-note"><a class="stock-source" href="${club}/15581" target="_blank" rel="noopener noreferrer">${bi('Наличие в Telegram', 'Telegramdagi assortiment')}</a> · ${bi('Сверено с каталогом Раны', 'Rana katalogi bilan solishtirildi')} <time datetime="${checkedAt}">${checkedAt.split('-').reverse().join('.')}</time>. ${bi('Наличие и итоговую стоимость уточните перед заказом.', 'Buyurtma oldidan mavjudlik va narxni aniqlang. Nomlar rus tilida.')}</p>`;
  localizeCatalog(section);
  const form = section.querySelector('form');
  const filters = section.querySelector('#catalog-filters');
  const result = section.querySelector('#selection-result');
  const empty = section.querySelector('#catalog-empty');
  const collectionSelect = filters.querySelector('.collection-select');
  collectionSelect.addEventListener('change', () => {
    category = collectionSelect.value;
    render();
  });
  const stockRequest = section.querySelector('#stock-request');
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
  const dialog = document.querySelector('#product-dialog');
  function syncURL() {
    const { query, budget, sort } = Object.fromEntries(new FormData(form));
    updateQuery({
      category: category === 'all' ? '' : category,
      mode: scenario === 'gift' ? 'gift' : '',
      q: query.trim(),
      budget,
      need,
      sort: sort === 'source' ? '' : sort,
      picked: compact ? '1' : '',
    });
    document.dispatchEvent(new Event('catalog:change'));
  }
  function showAlternative(budget, query) {
    const match = selectProducts({ scenario, budget });
    const same = selectProducts({ category, scenario, query, sort: 'price' });
    const minimum = same.find((p) => Number.isFinite(rank(p)));
    const offer = empty.querySelector('[data-alternative]');
    const similar = (category !== 'all' || query.trim()) && budget && match.length;
    const message = empty.querySelector('p');
    offer.hidden = !similar && !minimum;
    offer.dataset.alternative = similar ? 'budget' : 'range';
    if (budget && minimum) {
      message.textContent = bi(
        `В этой подборке цены начинаются от ${fmt(minimum.price)}.`,
        `Ushbu to‘plam narxlari ${fmt(minimum.price)}dan boshlanadi.`,
      );
    } else {
      message.textContent = bi(
        'Измените условия или попросите Рану подобрать растение.',
        'Shartlarni o‘zgartiring yoki Ranadan mos o‘simlik tanlashni so‘rang.',
      );
    }
    offer.textContent = similar
      ? bi(
          `Показать ${counted(match.length)} до ${fmt(+budget)}`,
          `${fmt(+budget)}gacha ${counted(match.length)}ni ko‘rish`,
        )
      : bi('Показать без ограничения цены', 'Narx chegarasisiz ko‘rish');
  }
  function render() {
    const { query, budget, sort } = Object.fromEntries(new FormData(form));
    const list = selectProducts({ category, query, budget, sort, scenario });
    const gift = scenario === 'gift';
    const label = typeById.get(category)[1];
    const purpose = gift ? bi('В подарок', 'Sovg‘aga') : bi('Для себя', 'O‘zim uchun');
    const heading =
      category === 'all' && gift
        ? bi('Растения в подарок', 'Sovg‘a uchun o‘simliklar')
        : category === 'flowering' || category === 'large' || category === 'all'
          ? bi(label + ' ' + purpose.toLowerCase(), purpose + ' · ' + label.toLowerCase())
          : purpose + ' · ' + label.toLowerCase();
    const details = [
      heading,
      query.trim() && '«' + query.trim() + '»',
      budget && bi('до ' + fmt(+budget), fmt(+budget) + 'gacha'),
      sort !== 'source' && form.elements.sort.selectedOptions[0].textContent,
    ].filter(Boolean);
    section.classList.toggle('short-selection', compact && list.length > 0 && list.length <= 2);
    collectionSelect.value = category;
    filters.hidden = compact;
    result.hidden = !compact;
    result.querySelector('h2').textContent = resultHeading(list.length);
    result.querySelector('p').textContent = details.join('\n');
    section.querySelector('#gift-link span').textContent = gift
      ? bi('Помогите подобрать подарок', 'Sovg‘a tanlashga yordam bering')
      : bi('Помогите выбрать', 'Tanlashga yordam bering');
    section.querySelector('#catalog-count').textContent =
      bi('Найдено растений — ', 'Topilgan o‘simliklar — ') + list.length;
    section.querySelector('[data-apply]').hidden =
      !list.length || (!editing && !budget && !query && category === 'all' && sort === 'source');
    empty.hidden = !!list.length;
    if (!list.length) showAlternative(budget, query);
    section.querySelector('.catalog-budget-note').hidden = !budget || !list.length;
    section.querySelector('.gift-collections').hidden = !gift;
    section.querySelectorAll('[data-filter]').forEach((b) => {
      const key = b.dataset.filter;
      b.setAttribute('aria-pressed', String(key === category));
      if (b.closest('.filter-list')) b.hidden = gift && ['flowering', 'large', 'wrapped'].includes(key);
    });
    section
      .querySelectorAll('[data-scenario]')
      .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.scenario === scenario)));
    stockRequest.hidden = !list.length;
    const items = list.length <= 4 ? list.map((p) => p.name).join(', ') : '';
    stockRequest.href = draft(
      `Здравствуйте! Подскажите, что сейчас есть в наличии? Мой выбор — ${details.join(', ')}.${items ? ' Интересуют варианты из каталога — ' + items + '.' : ''}`,
      `Assalomu alaykum! Hozir qaysi o‘simliklar mavjud? Tanlovim — ${details.join(', ')}.${items ? ' Katalogdagi variantlar — ' + items + '.' : ''}`,
    );
    row(list);
    syncURL();
  }
  function viewResult(show) {
    compact = show;
    editing = !show;
    render();
    const focus = show ? result.querySelector('h2') : filters.querySelector('h2');
    focus.tabIndex = -1;
    focus.focus({ preventScroll: true });
    section.scrollIntoView({ block: 'start', behavior: 'instant' });
  }
  function reset() {
    category = 'all';
    need = '';
    form.elements.query.value = '';
    form.elements.budget.value = '';
    form.elements.sort.value = 'source';
  }
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    viewResult(true);
  });
  form.addEventListener('input', render);
  form.addEventListener('reset', (event) => {
    event.preventDefault();
    reset();
    render();
  });
  section.addEventListener('click', (event) => {
    const button = event.target.closest('button,a[data-need]');
    if (!button) return;
    const { filter, scenario: mode, catalogProduct: id } = button.dataset;
    if (filter) {
      category = category === filter ? 'all' : filter;
      render();
    } else if (mode && mode !== scenario) {
      scenario = mode;
      render();
    } else if (button.dataset.need) {
      need = button.dataset.need;
      syncURL();
    } else if (button.hasAttribute('data-clear')) {
      reset();
      viewResult(false);
    } else if (button.dataset.alternative) {
      if (button.dataset.alternative === 'budget') {
        category = 'all';
        form.elements.query.value = '';
      } else {
        form.elements.budget.value = '';
        form.elements.sort.value = 'price';
      }
      viewResult(true);
    } else if (button.hasAttribute('data-edit')) viewResult(false);
    else if (button.hasAttribute('data-apply')) viewResult(true);
    else if (id) openProduct(id, button);
  });
  function openProduct(id, trigger = null) {
    const p = products.find((product) => product.id === id);
    if (!p) return false;
    const target = document.querySelector('#product-details');
    const { pack: preferred, details } = selectionPreferences(scenario);
    const fixed = wrapped(p);
    const chosen = fixed ? (/корзин/iu.test(p.name) ? 'basket' : 'wrap') : preferred;
    const info = itemInfo(p);
    const desc = p.description.replace(p.name + '. ', '').trim();
    target.innerHTML = `<div class="dialog-photo">${productImage(p)}</div><div class="dialog-copy">
      <h2 id="product-title" data-source-copy lang="ru">${esc(p.name)}</h2>
      <p class="source-price">${priceLabel(p)}</p>
      ${
        desc === p.name + '.' || desc === p.name || (desc === 'В стоимость входит горшок.' && info)
          ? info
            ? `<p class="item-info">${info}</p>`
            : ''
          : `<p class="source-description-full" data-source-copy lang="ru">${esc(desc)}</p>`
      }
      ${reviewNotes(p)
        .map((n) => `<p class="catalog-review-note">${n}</p>`)
        .join('')}
      ${fixed ? `<p class="included-pack">${bi('В комплекте', 'To‘plamda')} — ${chosen === 'basket' ? bi('подарочная корзина', 'sovg‘a savati') : bi('подарочная упаковка', 'sovg‘a o‘rami')}.</p>` : packSelect('product-pack', chosen)}
      <details class="product-preview"><summary>${bi('Посмотреть текст запроса', 'So‘rov matnini ko‘rish')}</summary><p></p></details>
      <a class="button button-gold" target="_blank" rel="noopener noreferrer">${bi('Уточнить у Раны', 'Ranadan so‘rash')}${icon('out')}</a>
      <small>${bi('Откроется черновик в Telegram. Наличие и итоговую цену уточним до заказа.', 'Telegramda xabar qoralamasi ochiladi. Buyurtmadan oldin narx va mavjudlikni aniqlaymiz.')}</small></div>`;
    localizeCatalog(target);
    const pack = target.querySelector('select');
    const update = () => {
      const [ru, uz] = packaging[pack?.value || chosen];
      const purpose = scenario === 'gift';
      const text = [
        bi(
          `Здравствуйте! Выбираю ${purpose ? 'в подарок' : 'для себя'} — ${p.name}.`,
          `Assalomu alaykum! ${purpose ? 'Sovg‘aga' : 'O‘zimga'} ${p.name} tanlamoqchiman.`,
        ),
        bi(`Цена в каталоге — ${priceLabel(p)}.`, `Katalog narxi — ${catalogText(priceLabel(p), 'uz')}.`),
        fixed ? '' : bi(`Оформление — ${ru}.`, `Bezatish — ${uz}.`),
        details,
        productURL(id, 'plants', scenario),
        bi(
          'Подскажите наличие, размер, состав и итоговую стоимость с доставкой.',
          'Mavjudligi, o‘lchami, tarkibi va yetkazish bilan narxini ayting.',
        ),
      ]
        .filter(Boolean)
        .join('\n');
      target.querySelector('.product-preview p').textContent = text;
      target.querySelector('a').href = draft(text, text);
    };
    if (pack) pack.onchange = update;
    update();
    openDialog(dialog, trigger, id);
  }
  registerProduct(openProduct);
  render();
}
