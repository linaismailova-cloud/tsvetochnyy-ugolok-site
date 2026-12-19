import { progressiveRows, openDialog, registerProduct, productURL, bi, icon, draft } from './shop-ui.js?v=10';
import { pots } from './pots-data.js?v=10';
import { products } from './catalog-data.js?v=10';
import { language, languagePath, updateLanguageLinks } from './i18n.js?v=10';
const copy = {
  'Авторские горшки и кашпо': 'Mualliflik tuvaklari va kashpolar',
  Растения: 'O‘simliklar',
  'КАТАЛОГ · 47 ПРЕДЛОЖЕНИЙ': 'KATALOG · 47 TA TAKLIF',
  'Форма для вашего зелёного уголка.': 'Yashil burchagingiz uchun shakl.',
  'Горшки, кашпо и вазы из мастерской. Цены из публикаций, сверены 4 ноября 2026 года.':
    'Ustaxonadan tuvaklar, kashpolar va vazalar. E’lonlardagi narxlar 2026-yil 4-noyabrda tekshirilgan.',
  'Изготовление под заказ. Срок, цвет, размер и итоговую цену нужно подтвердить. Растения на фотографиях не включены в указанную цену автоматически.':
    'Buyurtma asosida tayyorlanadi. Muddat, rang, o‘lcham va yakuniy narxni tasdiqlash kerak. Suratlardagi o‘simliklar ko‘rsatilgan narxga avtomatik ravishda kirmaydi.',
  'Названия моделей и описания сохранены на русском языке источника.':
    'Model nomlari va tavsiflari manbaning rus tilida saqlangan.',
  'Все предложения': 'Barcha takliflar',
  'Горшки и кашпо': 'Tuvaklar va kashpolar',
  Вазы: 'Vazalar',
  'Для укоренения': 'Ildiz ottirish uchun',
  'Поиск по названию': 'Nomi bo‘yicha qidirish',
  'Название модели на русском': 'Modelning ruscha nomi',
  'Цена до': 'Eng yuqori narx',
  Любая: 'Istalgan',
  Порядок: 'Tartib',
  'Как в подборке': 'To‘plamdagi tartib',
  'Сначала новые': 'Avval yangilari',
  'По возрастанию цены': 'Narx o‘sishi bo‘yicha',
  Сбросить: 'Tozalash',
  'Под заказ · срок уточняется': 'Buyurtma asosida · muddat aniqlashtiriladi',
  Подробнее: 'Batafsil',
  'Ничего не найдено. Попробуйте другой запрос или сбросьте фильтры.':
    'Hech narsa topilmadi. Boshqa so‘rovni kiriting yoki filtrlarni tozalang.',
  'Цена по публикации': 'E’londagi narx',
  'Описание из публикации': 'E’londagi tavsif',
  'Вариант по публикации от': 'E’lon sanasi bo‘yicha variant:',
  'Под таким названием есть несколько публикаций. Это может быть повтор или другой размер. Сравните фото и уточните вариант перед заказом.':
    'Bu nom bilan bir nechta e’lon bor. Bu takror yoki boshqa o‘lcham bo‘lishi mumkin. Buyurtmadan oldin suratlarni solishtiring va variantni aniqlashtiring.',
  'В источнике название указано не полностью. Уточните модель по фотографии.':
    'Manbada nom to‘liq ko‘rsatilmagan. Modelni surat orqali aniqlashtiring.',
  'Название модели не указано в источнике. Уточните по фотографии.':
    'Manbada model nomi ko‘rsatilmagan. Surat orqali aniqlashtiring.',
  'В старой публикации отмечалось наличие. Текущие остатки не подтверждены.':
    'Eski e’londa mahsulot mavjudligi ko‘rsatilgan. Hozirgi qoldiqlar tasdiqlanmagan.',
  'Представленные цвета и варианты согласуем перед изготовлением. Размер, материал и срок не указаны, если их нет в описании.':
    'Ko‘rsatilgan rang va variantlarni tayyorlashdan oldin kelishamiz. Tavsifda bo‘lmasa, o‘lcham, material va muddat ko‘rsatilmagan.',
  'Уточнить у Раны': 'Ranadan aniqlashtirish',
  'Ссылка только открывает Telegram. Сообщение не отправляется, заказ не оформляется.':
    'Havola faqat Telegramni ochadi. Xabar yuborilmaydi, buyurtma rasmiylashtirilmaydi.',
  'Фотографии предложения': 'Taklif suratlari',
  'Цена по запросу': 'Narx so‘rov bo‘yicha',
};
export const potText = (value, target = language) => (target === 'uz' ? (copy[value] ?? value) : value);
const e = (v) =>
  String(v ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const price = (p) =>
  p.price == null
    ? potText('Цена по запросу')
    : new Intl.NumberFormat('ru-RU').format(p.price) + (language === 'uz' ? ' so‘m' : ' сум');
const date = (p) => p.date.split('-').reverse().join('.');
// Alternate spellings and the Uzbek labels used in the storefront. Keep the
// publication title intact so that Rana can match a request to the model.
const aliases = {
  сова: 'boyqush boyqushcha',
  совушка: 'boyqush boyqushcha сова',
  совенок: 'boyqush bolasi boyqushcha сова',
  зайчик: 'quyon quyoncha заяц',
  милаш: 'yoqimtoy',
  узор: 'naqsh',
  розы: 'atirgul atirgullar',
  'bubble gum': 'bubblegum бабл гам',
  leaves: 'barg barglar листья',
  кошечка: 'mushuk mushukcha кошка',
  спящая: 'uxlayotgan uyqudagi',
  сердца: 'yurak yuraklar сердце',
  котик: 'mushuk mushukcha кот',
  деревянные: 'yog‘och',
  тюлень: 'tyulen',
  волны: 'to‘lqin to‘lqinlar',
  'цветочные руки': 'gul qo‘llar',
  эклер: 'ekler',
  дюна: 'dyuna',
  scale: 'скейл',
  рыбка: 'baliq baliqcha',
  кот: 'mushuk',
  'чешуя дракона': 'ajdar tangachalari',
  сфера: 'shar',
  дракончик: 'ajdar ajdarho',
  лапки: 'panja panjalar',
  рука: 'qo‘l',
  нуар: 'noir',
  дракон: 'ajdar ajdarho',
  cellform: 'cell form селлформ',
  каллы: 'kalla gullari',
  лисичка: 'tulki tulkicha лиса',
  лиса: 'tulki',
  лежачий: 'yotgan',
  'для укоренения': 'ildiz ottirish uchun stakan',
};
const latin = {
  а: 'a',
  б: 'b',
  в: 'v',
  г: 'g',
  д: 'd',
  е: 'e',
  ж: 'j',
  з: 'z',
  и: 'i',
  й: 'y',
  к: 'k',
  л: 'l',
  м: 'm',
  н: 'n',
  о: 'o',
  п: 'p',
  р: 'r',
  с: 's',
  т: 't',
  у: 'u',
  ф: 'f',
  х: 'x',
  ц: 'ts',
  ч: 'ch',
  ш: 'sh',
  щ: 'sh',
  ы: 'i',
  ь: '',
  ъ: '',
  э: 'e',
  ю: 'yu',
  я: 'ya',
};
function normalize(s) {
  return s
    .toLowerCase()
    .replace(/ё/g, 'е')
    .replace(/['’‘ʻʼ`]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}
function searchTerms(p) {
  const title = normalize(p.name);
  const words = Object.entries(aliases)
    .filter(([name]) => (' ' + title + ' ').includes(' ' + name + ' '))
    .map(([, alternative]) => alternative);
  const type = p.category === 'vase' ? 'vaza' : p.category === 'pot_planter' ? 'tuvak kashpo' : '';
  return normalize([title, title.replace(/[а-я]/g, (c) => latin[c] ?? c), type, ...words].join(' '));
}
const potIndex = new Map(pots.map((p) => [p.id, searchTerms(p)]));

// Only dimensions explicitly given by the shop. The last size is printed on
// pot-047-1.webp. The other Cellform offer has no published dimensions.
const measurements = {
  'pot-006': { diameter: 5 },
  'pot-007': { diameter: 10 },
  'pot-008': { diameter: 15 },
  'pot-009': { diameter: 5 },
  'pot-010': { diameter: 10 },
  'pot-011': { diameter: 10 },
  'pot-018': { volume: 2 },
  'pot-026': { volume: 2 },
  'pot-030': { diameter: 7, height: 6 },
  'pot-036': { diameter: 10, height: 11 },
  'pot-038': { diameter: 10 },
  'pot-039': { diameter: 9, height: 15 },
  'pot-043': { diameter: 15, height: 22 },
  'pot-044': { diameter: 14 },
  'pot-045': { diameter: 11 },
  'pot-046': { diameter: 11 },
  'pot-047': { diameter: 10 },
};
function dimensions(p) {
  const { diameter, height, volume } = measurements[p.id] || {};
  const cm = bi('см', 'sm');
  return [
    diameter && 'Ø ' + diameter + ' ' + cm,
    height && bi('высота ', 'balandligi ') + height + ' ' + cm,
    volume && volume + bi(' л', ' l'),
  ]
    .filter(Boolean)
    .join(' · ');
}

const colors = {
  белый: ['Белый', 'Oq'],
  чёрный: ['Чёрный', 'Qora'],
  'светло-зелёный': ['Светло-зелёный', 'Och yashil'],
  серый: ['Серый', 'Kulrang'],
  'зеленый (хаки)': ['Зелёный (хаки)', 'Yashil (xaki)'],
  розовый: ['Розовый', 'Pushti'],
  'вишневый (темно розовый)': ['Вишнёвый (тёмно-розовый)', 'Olcha rangi (to‘q pushti)'],
  'серый светлый': ['Светло-серый', 'Och kulrang'],
};
function chooseColor(p) {
  if (!p.colors.length) return '';
  return `<label class="pot-color">${bi('Цвет', 'Rang')}
    <select name="potColor">
      <option value="">${bi('Выбрать вместе с Раной', 'Rana bilan birga tanlash')}</option>
      ${p.colors.map((c) => `<option value="${e(c)}">${e(colors[c] ? bi(...colors[c]) : c)}</option>`).join('')}
    </select>
  </label>`;
}

// Prices are for the published combination, never the sum of two listings.
const pairings = [
  { pot: 'Салир', id: 'shop-p22', name: ['Сансевиерия Цилиндрика', 'Sansevieriya Silindrika'] },
  { pot: 'Cellform', id: 'plant-075', name: ['Сингониум Пинк', 'Singonium Pink'] },
  { pot: 'Колибри', id: 'plant-068', name: ['Кактус', 'Kaktus'] },
]
  .map((pair) => ({ ...pair, plant: products.find((item) => item.id === pair.id) }))
  .filter(({ plant }) => plant?.price && !plant.review.includes('multiple_prices_or_variants'));

function pairLink({ pot, name, plant }) {
  const href = languagePath('/plants/?item=' + encodeURIComponent(plant.id) + '#catalog');
  return `<a class="pot-pair" href="${href}">
    <img src="${plant.image}" width="${plant.width}" height="${plant.height}" loading="lazy" decoding="async" alt="">
    <span>${bi(...name)} + <span lang="ru">«${e(pot)}»</span><strong>${price(plant)}</strong></span>${icon('arrow')}
  </a>`;
}
function examples() {
  if (!pairings.length) return '';
  return `<div class="pot-combos">
    <h3>${bi('Вместе с растением', 'O‘simlik bilan birga')}</h3>
    <p>${bi('Здесь цена за комплект из растения и горшка.', 'Bu yerda narx o‘simlik va tuvak uchun birgalikda ko‘rsatilgan.')}</p>
    <div>${pairings.map(pairLink).join('')}</div>
  </div>`;
}

export function selectPots({ category = 'all', query = '', budget = '', sort = 'source' } = {}) {
  const words = normalize(query).split(' ');
  const list = pots.filter(
    (p) =>
      (category === 'all' || p.category === category) &&
      words.every((word) => potIndex.get(p.id).includes(word)) &&
      (!budget || (p.price != null && p.price <= Number(budget))),
  );
  if (sort === 'price') list.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
  if (sort === 'new') list.sort((a, b) => b.date.localeCompare(a.date));
  return list;
}
export const potReviewNotes = (p) =>
  p.review.map((flag) =>
    potText(
      {
        same_name_multiple_posts_compare_dimensions_and_photos:
          'Под таким названием есть несколько публикаций. Это может быть повтор или другой размер. Сравните фото и уточните вариант перед заказом.',
        incomplete_quote_in_source_name:
          'В источнике название указано не полностью. Уточните модель по фотографии.',
        model_name_not_present_in_source: 'Название модели не указано в источнике. Уточните по фотографии.',
      }[flag] || 'В источнике название указано не полностью. Уточните модель по фотографии.',
    ),
  );
const picture = (p, i = 0) =>
  `<img src="${p.images[i].src}" alt="${e(p.name)}" width="${p.images[i].width}" height="${p.images[i].height}" loading="lazy" decoding="async">`;
const card = (p) =>
  `<article class="plant-card pot-card"><button class="plant-image-button" data-pot="${p.id}" aria-label="${potText('Подробнее')}: ${e(p.name)}">${picture(p)}<span class="image-open">${icon('out')}</span></button><div class="plant-card-title"><h3 lang="ru"><button data-pot="${p.id}">${e(p.name)}</button></h3></div><p class="pot-size">${[dimensions(p), bi(p.colors.length + (p.colors.length === 3 ? ' цвета' : ' цветов'), p.colors.length + ' xil rang')].filter(Boolean).join(' · ')}</p><p class="source-price">${price(p)}</p><button class="plant-price" data-pot="${p.id}">${potText('Подробнее')}${icon('arrow')}</button></article>`;

function featuredPot(id, index, label, alt) {
  const item = pots.find((p) => p.id === id);
  const image = item?.images[index];
  if (!image) return '';
  return `<button type="button" class="featured-pot" data-pot="${id}" data-photo="${index}" aria-haspopup="dialog">
    <img src="${image.src}" width="${image.width}" height="${image.height}" alt="${alt}" decoding="async">
    <span>${label}${icon('out')}</span>
  </button>`;
}

function potsHero() {
  const enquiry = draft(
    'Здравствуйте, Рана! Хочу заказать горшок или кашпо для своего растения. Поможете выбрать модель, размер и цвет? Подскажите, какие фото и замеры вам нужны.',
    'Assalomu alaykum, Rana! O‘simligim uchun tuvak yoki kashpo buyurtma qilmoqchiman. Modeli, o‘lchami va rangini tanlashga yordam berasizmi? Qanday surat va o‘lchamlar kerak?',
  );
  return `<div class="section-backdrop backdrop-hero">
    <section class="hero pots-hero wrap">
      <div class="hero-copy">
        <h1>${bi('Каждому растению —<br><em>своё кашпо.</em>', 'Har bir o‘simlikka<br><em>o‘ziga mos kashpo.</em>')}</h1>
        <p class="hero-description">${bi(
          'Рана сама делает горшки и кашпо на заказ. Она поможет подобрать размер для растения, а форму и цвет — для вашего интерьера.',
          'Rana tuvak va kashpolarni buyurtma asosida o‘zi tayyorlaydi. U bilan birga o‘simligingizga mos o‘lchamni, xonangizga mos shakl va rangni tanlaysiz.',
        )}</p>
        <div class="hero-actions">
          <a class="button button-gold" href="#pots">${bi('Выбрать модель', 'Model tanlash')}${icon('down')}</a>
          <a class="button button-outline" href="${enquiry}" target="_blank" rel="noopener noreferrer">${bi('Обсудить с Раной', 'Rana bilan maslahatlashish')}${icon('telegram')}</a>
        </div>
      </div>
      <div class="pot-examples">
        ${featuredPot('pot-027', 1, bi('«Салир»', '«Salir»'), bi('Оливковый горшок с рельефным узором в руке', 'Qo‘lda ushlab turilgan zaytun rangli, naqshli tuvak'))}
        ${featuredPot('pot-009', 0, bi('«Кошечка»', '«Mushukcha»'), bi('Кактус в белом кашпо в форме кошки', 'Mushuk shaklidagi oq kashpoda kaktus'))}
      </div>
    </section>
  </div>`;
}

export function initPots() {
  const catalog = document.querySelector('#pot-root');
  if (!catalog) return;
  catalog.insertAdjacentHTML(
    'afterbegin',
    `${potsHero()}<section class="catalog-section pots-section section wrap" id="pots"><div class="catalog-heading"><h2>${potText('Авторские горшки и кашпо')}</h2></div>
 <p class="catalog-source-note">${bi('Срок и цену согласуем до начала работы. Растения оплачиваются отдельно, если в описании не указано иное.', 'Ishni boshlashdan oldin muddat va narxni kelishamiz. Tavsifda boshqacha ko‘rsatilmagan bo‘lsa, o‘simliklar alohida to‘lanadi. Model nomlari rus tilida.')}</p><div class="filter-list" role="group" aria-label="${potText('Все предложения')}">${[
   ['all', 'Все предложения'],
   ['pot_planter', 'Горшки и кашпо'],
   ['vase', 'Вазы'],
   ['rooting_cup', 'Для укоренения'],
 ]
   .map(([id, label]) => `<button data-pot-filter="${id}" aria-pressed="false">${potText(label)}</button>`)
   .join(
     '',
   )}</div><form class="catalog-controls" role="search"><label>${potText('Поиск по названию')}<input name="potQuery" type="search" maxlength="100" placeholder="${bi('«Салир» или Salir', 'Salir yoki Mushukcha')}"></label><label>${potText('Цена до')}<select name="potBudget"><option value="">${potText('Любая')}</option>${[50000, 100000, 150000, 200000].map((v) => `<option value="${v}">${price({ price: v })}</option>`).join('')}</select></label><label>${potText('Порядок')}<select name="potSort">${[
   ['source', 'Как в подборке'],
   ['new', 'Сначала новые'],
   ['price', 'По возрастанию цены'],
 ]
   .map(([v, l]) => `<option value="${v}">${potText(l)}</option>`)
   .join(
     '',
   )}</select></label><button type="reset" class="text-link">${potText('Сбросить')}</button></form><p class="pots-count" aria-live="polite"></p><div class="catalog-grid pots-grid" id="pot-grid"></div><div class="pots-empty" hidden><p>${bi('По этим условиям моделей нет. Рана поможет подобрать форму и размер по фото растения.', 'Bu mezonlarga mos model yo‘q. Rana o‘simlik suratiga qarab shakl va o‘lcham tanlashga yordam beradi.')}</p><div class="actions"><button type="button" class="text-link" data-pot-clear>${bi('Сбросить фильтры', 'Filtrlarni tozalash')}</button><a class="text-link" target="_blank" rel="noopener noreferrer">${bi('Спросить у Раны', 'Ranadan so‘rash')}${icon('telegram')}</a></div></div>${examples()}</section>`,
  );
  const section = document.querySelector('#pots'),
    form = section.querySelector('form'),
    params = new URLSearchParams(location.search);
  let category = ['all', 'pot_planter', 'vase', 'rooting_cup'].includes(params.get('potType'))
    ? params.get('potType')
    : 'all';
  form.elements.potQuery.value = (params.get('potQ') || '').slice(0, 100);
  form.elements.potBudget.value = ['50000', '100000', '150000', '200000'].includes(params.get('potBudget'))
    ? params.get('potBudget')
    : '';
  form.elements.potSort.value = ['source', 'new', 'price'].includes(params.get('potSort'))
    ? params.get('potSort')
    : 'source';
  const showPots = progressiveRows(section, section.querySelector('.pots-grid'), card);
  section.querySelector('[data-pot-clear]').onclick = () => form.reset();
  const examplesBlock = section.querySelector('.pot-combos');
  const contact = section.querySelector('.pots-empty a');
  function render() {
    const query = form.elements.potQuery.value,
      budget = form.elements.potBudget.value,
      sort = form.elements.potSort.value;
    const list = selectPots({ category, query, budget, sort });
    showPots(list);
    section.querySelector('.pots-count').textContent =
      language === 'uz' ? `${list.length} ta taklif` : `Предложений: ${list.length}`;
    section.querySelector('.pots-empty').hidden = !!list.length;
    if (examplesBlock)
      examplesBlock.hidden = !!(query || budget || !['all', 'pot_planter'].includes(category));
    if (!list.length) {
      const need = query.trim() || section.querySelector('[data-pot-filter="' + category + '"]').textContent;
      const limit = budget ? price({ price: Number(budget) }) : '';
      contact.href = draft(
        `Здравствуйте! Ищу модель в мастерской. Мой запрос — ${need}.${limit ? ' Бюджет до ' + limit + '.' : ''} Подскажите, какие варианты можно заказать?`,
        `Assalomu alaykum! Ustaxonadan model izlayapman. So‘rovim — ${need}.${limit ? ' Budjetim ' + limit + 'gacha.' : ''} Nimalarga buyurtma berishim mumkin?`,
      );
    }
    section
      .querySelectorAll('[data-pot-filter]')
      .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.potFilter === category)));
    const url = new URL(location.href);
    for (const [k, v] of Object.entries({
      potType: category === 'all' ? '' : category,
      potQ: query,
      potBudget: budget,
      potSort: sort === 'source' ? '' : sort,
    })) {
      if (v) url.searchParams.set(k, v);
      else url.searchParams.delete(k);
    }
    history.replaceState(history.state, '', url.pathname + url.search + url.hash);
    updateLanguageLinks();
  }
  form.addEventListener('submit', (ev) => ev.preventDefault());
  form.addEventListener('input', render);
  form.addEventListener('reset', (ev) => {
    ev.preventDefault();
    category = 'all';
    form.elements.potQuery.value = '';
    form.elements.potBudget.value = '';
    form.elements.potSort.value = 'source';
    render();
  });
  section.querySelectorAll('[data-pot-filter]').forEach((b) =>
    b.addEventListener('click', () => {
      category = b.dataset.potFilter;
      render();
    }),
  );
  const dialog = document.querySelector('#product-dialog');
  let active;
  function openProduct(id, trigger = null) {
    const p = pots.find((x) => x.id === id);
    if (!p) return false;
    const selected = Number(trigger?.dataset.photo || 0);
    active = p;
    dialog.dataset.activeCatalog = 'pots';
    const size = dimensions(p);
    const pairing = pairings.find(({ pot }) => p.name.includes('«' + pot + '»'));
    const sizeNote =
      p.id === 'pot-047'
        ? bi('Другой диаметр можно заказать.', 'Boshqa diametrga buyurtma berish mumkin.')
        : p.id === 'pot-039'
          ? bi('Между горшком и птицей 4 см.', 'Tuvak va qush orasida 4 sm.')
          : '';
    document.querySelector('#product-details').innerHTML = `
      <div class="pot-gallery">
        <div class="dialog-photo pot-main-photo">${picture(p, selected)}</div>
        ${
          p.images.length === 1
            ? ''
            : `<div class="pot-thumbnails" role="group" aria-label="${potText('Фотографии предложения')}">
          ${p.images.map((im, i) => `<button type="button" data-pot-photo="${i}" aria-label="${potText('Фотографии предложения')} ${i + 1}" aria-pressed="${i === selected}"><img src="${im.src}" alt="" width="${im.width}" height="${im.height}" loading="lazy"></button>`).join('')}
        </div>`
        }
      </div>
      <div class="dialog-copy pot-copy">
        <h2 id="product-title" lang="ru">${e(p.name)}</h2>
        <p class="source-price">${price(p)}</p>
        <p class="pot-facts">${size ? '<strong>' + size + '</strong> ' + sizeNote : ''}
        ${size ? bi('Срок изготовления уточнит Рана.', 'Tayyorlash muddatini Rana aytadi.') : bi('Размер и срок изготовления уточнит Рана.', 'O‘lcham va tayyorlash muddatini Rana aytadi.')}
        ${bi('Растение оплачивается отдельно.', 'O‘simlik alohida to‘lanadi.')}</p>
        ${chooseColor(p)}
        <a class="button button-gold pot-order" target="_blank" rel="noopener noreferrer">${potText('Уточнить у Раны')}${icon('telegram')}</a>
        <small>${bi('Откроется черновик в Telegram.', 'Telegramda xabar qoralamasi ochiladi.')}</small>
        ${pairing ? `<div class="pot-combo"><strong>${bi('Цена вместе с растением', 'O‘simlik bilan birga narxi')}</strong>${pairLink(pairing)}</div>` : ''}
        <details><summary>${potText('Описание из публикации')} · ${date(p)}</summary>
          <p class="source-description-full" lang="ru">${e(p.description)}</p>
          ${potReviewNotes(p)
            .map((n) => `<p class="catalog-review-note">${n}</p>`)
            .join('')}
        </details>
      </div>`;
    const choice = dialog.querySelector('[name="potColor"]');
    const order = dialog.querySelector('.pot-order');
    function updateOrder() {
      const color = choice?.value ? choice.selectedOptions[0].textContent : '';
      const url = productURL(p.id, 'pots');
      order.href = draft(
        `Здравствуйте! Интересует ${p.name} из публикации от ${date(p)}.${color ? ' Цвет — ' + color + '.' : ''} Уточните, пожалуйста, размер, стоимость и срок изготовления.\n${url}`,
        `Assalomu alaykum! ${date(p)} sanadagi ${p.name} modeli qiziqtiryapti.${color ? ' Rangi — ' + color + '.' : ''} O‘lchami, narxi va tayyorlash muddatini ayta olasizmi?\n${url}`,
      );
    }
    choice?.addEventListener('change', updateOrder);
    updateOrder();
    openDialog(dialog, trigger, p.id);
    return true;
  }
  registerProduct(openProduct);
  catalog.addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-pot]');
    if (b) openProduct(b.dataset.pot, b);
  });
  dialog.addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-pot-photo]');
    if (!b || dialog.dataset.activeCatalog !== 'pots' || !active) return;
    const i = Number(b.dataset.potPhoto);
    if (!active.images[i]) return;
    dialog.querySelector('.pot-main-photo').innerHTML = picture(active, i);
    dialog
      .querySelectorAll('[data-pot-photo]')
      .forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  });
  render();
}
