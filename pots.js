import { progressiveRows, openDialog, bi, icon, draft } from './shop-ui.js?v=6';
import { pots } from './pots-data.js?v=3';
import { language, updateLanguageLinks } from './i18n.js?v=6';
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
export function selectPots({ category = 'all', query = '', budget = '', sort = 'source' } = {}) {
  let list = pots.filter(
    (p) =>
      (category === 'all' || p.category === category) &&
      (!query || p.name.toLocaleLowerCase('ru').includes(query.trim().toLocaleLowerCase('ru'))) &&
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
        model_name_not_present_in_source:
          'Название модели не указано в источнике. Уточните по фотографии.',
      }[flag] || 'В источнике название указано не полностью. Уточните модель по фотографии.',
    ),
  );
const picture = (p, i = 0) =>
  `<img src="${p.images[i].src}" alt="${e(p.name)}" width="${p.images[i].width}" height="${p.images[i].height}" loading="lazy" decoding="async">`;
const card = (p) =>
  `<article class="plant-card pot-card"><button class="plant-image-button" data-pot="${p.id}" aria-label="${potText('Подробнее')}: ${e(p.name)}">${picture(p)}<span class="image-open">${icon('out')}</span></button><div class="plant-card-title"><h3 lang="ru"><button data-pot="${p.id}">${e(p.name)}</button></h3></div><p class="source-price">${price(p)}</p><button class="plant-price" data-pot="${p.id}">${potText('Подробнее')}${icon('arrow')}</button></article>`;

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
   .map(
     ([id, label]) => `<button data-pot-filter="${id}" aria-pressed="false">${potText(label)}</button>`,
   )
   .join(
     '',
   )}</div><form class="catalog-controls" role="search"><label>${potText('Поиск по названию')}<input name="potQuery" type="search" maxlength="100" placeholder="${potText('Название модели на русском')}"></label><label>${potText('Цена до')}<select name="potBudget"><option value="">${potText('Любая')}</option>${[50000, 100000, 150000, 200000].map((v) => `<option value="${v}">${price({ price: v })}</option>`).join('')}</select></label><label>${potText('Порядок')}<select name="potSort">${[
   ['source', 'Как в подборке'],
   ['new', 'Сначала новые'],
   ['price', 'По возрастанию цены'],
 ]
   .map(([v, l]) => `<option value="${v}">${potText(l)}</option>`)
   .join(
     '',
   )}</select></label><button type="reset" class="text-link">${potText('Сбросить')}</button></form><p class="pots-count" aria-live="polite"></p><div class="catalog-grid pots-grid" id="pot-grid"></div><p class="pots-empty" hidden>${potText('Ничего не найдено. Попробуйте другой запрос или сбросьте фильтры.')}</p></section>`,
  );
  const section = document.querySelector('#pots'),
    form = section.querySelector('form'),
    params = new URLSearchParams(location.search);
  let category = ['all', 'pot_planter', 'vase', 'rooting_cup'].includes(params.get('potType'))
    ? params.get('potType')
    : 'all';
  form.elements.potQuery.value = params.get('potQ') || '';
  form.elements.potBudget.value = ['50000', '100000', '150000', '200000'].includes(
    params.get('potBudget'),
  )
    ? params.get('potBudget')
    : '';
  form.elements.potSort.value = ['source', 'new', 'price'].includes(params.get('potSort'))
    ? params.get('potSort')
    : 'source';
  const showPots = progressiveRows(section, section.querySelector('.pots-grid'), card);
  function render() {
    const query = form.elements.potQuery.value,
      budget = form.elements.potBudget.value,
      sort = form.elements.potSort.value;
    const list = selectPots({ category, query, budget, sort });
    showPots(list);
    section.querySelector('.pots-count').textContent =
      language === 'uz' ? `${list.length} ta taklif` : `Предложений: ${list.length}`;
    section.querySelector('.pots-empty').hidden = !!list.length;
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
    history.replaceState(null, '', url.pathname + url.search + url.hash);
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
  catalog.addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-pot]');
    if (!b) return;
    const p = pots.find((x) => x.id === b.dataset.pot);
    if (!p) return;
    const selected = Number(b.dataset.photo || 0);
    active = p;
    dialog.dataset.activeCatalog = 'pots';
    document.querySelector('#product-details').innerHTML =
      `<div class="pot-gallery"><div class="dialog-photo pot-main-photo">${picture(p, selected)}</div><div class="pot-thumbnails" role="group" aria-label="${potText('Фотографии предложения')}">${p.images.map((im, i) => `<button type="button" data-pot-photo="${i}" aria-label="${potText('Фотографии предложения')} ${i + 1}" aria-pressed="${i === selected}"><img src="${im.src}" alt="" width="${im.width}" height="${im.height}" loading="lazy"></button>`).join('')}</div></div><div class="dialog-copy"><h2 id="product-title" lang="ru">${e(p.name)}</h2><p class="source-price">${price(p)}</p><p class="source-status">${potText('Цена по публикации')} · ${date(p)}</p><p>${bi('Изготовим на заказ. Рана поможет подобрать размер и цвет, уточнит стоимость и срок. Растение в цену не входит, если в описании не указано иное.', 'Buyurtma asosida tayyorlaymiz. Rana o‘lcham va rang tanlashda yordam beradi, narx va muddatni aniqlaydi. Tavsifda ko‘rsatilmagan bo‘lsa, o‘simlik narxga kirmaydi.')}</p><a class="button button-gold" href="${draft(`Здравствуйте! Интересует ${p.name} из публикации от ${date(p)}. Подскажите, какие цвета и размеры есть и сколько займёт изготовление?`, `Assalomu alaykum! ${date(p)} sanadagi ${p.name} modeli qiziqtiryapti. Ranglari, o‘lchamlari va tayyorlash muddatini ayta olasizmi?`)}" target="_blank" rel="noopener noreferrer">${potText('Уточнить у Раны')}${icon('out')}</a><small>${bi('Откроется черновик в Telegram.', 'Telegramda xabar qoralamasi ochiladi.')}</small>
 <details><summary>${potText('Описание из публикации')}</summary><p class="source-description-full" lang="ru">${e(p.description)}</p>
 ${potReviewNotes(p)
   .map((n) => `<p class="catalog-review-note">${n}</p>`)
   .join('')}</details></div>`;
    openDialog(dialog, b);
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
