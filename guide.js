import { products } from './catalog-data.js?v=15';
import { displayPlant } from './catalog.js?v=16';
import { bi, esc, fmt, icon, registerProduct } from './shop-ui.js?v=16';

// Captions describe the corresponding shop photos. Only live catalog entries are linked.
const sections = [
  {
    key: 'anthurium',
    name: bi('Антуриум', 'Anturium'),
    heading: bi('В подарок', 'Sovg‘a uchun'),
    copy: bi(
      'Если дарите цветок сразу после покупки, сравните антуриумы в корзинах. А если хочется, чтобы растение подошло к интерьеру, посмотрите вариант в авторском кашпо. У модели «Серда» общая высота с растением — 45 см, диаметр — 15 см.',
      'Gulni darhol sovg‘a qilmoqchi bo‘lsangiz, savatdagi anturiumlarni solishtiring. Interyerga mos variant qidirsangiz, mualliflik kashposiga e’tibor bering. «Serda» modelining o‘simlik bilan umumiy balandligi 45 sm, diametri 15 sm.',
    ),
    items: [
      ['shop-p52', 'Лили в корзине', 'Savatdagi Lili'],
      ['shop-p47', 'Розовый в корзине', 'Savatdagi pushti anturium'],
      ['plant-041', 'В кашпо «Серда»', '«Serda» kashposida'],
    ],
    link: ['/plants/?category=flowering#catalog', 'Цветущие растения', 'Gullaydigan o‘simliklar'],
  },
  {
    key: 'zamioculcas',
    name: bi('Замиокулькас', 'Zamiokulkas'),
    heading: bi('По высоте', 'Bo‘yiga qarab'),
    copy: bi(
      'Отмерьте высоту от поверхности, на которой будет стоять горшок. Между полками даже 15 см могут решить, поместится ли растение. Здесь можно сравнить два варианта до 65 см и напольный высотой полтора метра. Уточните у нас размер конкретного экземпляра вместе с горшком.',
      'Tuvak turadigan joydan boshlab balandlikni o‘lchang. Tokchalar orasida hatto 15 sm farq ham muhim. Bu yerda bo‘yi 65 sm gacha bo‘lgan ikkita variant va polga qo‘yiladigan bir yarim metrlik o‘simlik bor. Tanlagan o‘simligingizning tuvak bilan balandligini bizdan aniqlashtiring.',
    ),
    items: [
      ['shop-p33', 'Высота 50 см', 'Bo‘yi 50 sm'],
      ['plant-129', 'Блэк Равен, 65 см', 'Black Raven, 65 sm'],
      ['plant-141', 'Высота 150 см', 'Bo‘yi 150 sm'],
    ],
    link: ['/plants/?category=large#catalog', 'Крупные растения', 'Yirik o‘simliklar'],
  },
  {
    key: 'sansevieria',
    name: bi('Сансевиерия', 'Sansevieriya'),
    heading: bi('По форме и объёму', 'Shakli va hajmiga qarab'),
    copy: bi(
      'Две сансевиерии одинаковой высоты могут занимать разное место. Посмотрите, как меняется «Металика», если в один горшок посадить сразу два растения. Если важна форма самого горшка, присмотритесь к «Цилиндрике» в рельефном «Салире».',
      'Bo‘yi bir xil ikkita sansevieriya turlicha joy egallashi mumkin. «Metalika»ni bitta tuvakka ikkita o‘simlik ekilgan variant bilan solishtiring. Tuvakning shakli ham muhim bo‘lsa, naqshli «Salir»dagi «Silindrika»ga e’tibor bering.',
    ),
    items: [
      ['shop-p22', 'Цилиндрика в «Салире»', '«Salir»dagi Silindrika'],
      ['shop-metallica', 'Металика, 1 м', 'Metalika, 1 m'],
      ['shop-p12', 'Двойная Металика, 1 м', 'Qo‘sh Metalika, 1 m'],
    ],
    link: ['/pots/#pots', 'Авторские горшки и кашпо', 'Mualliflik tuvaklari va kashpolar'],
  },
];

const byId = new Map(products.map(p => [p.id, p]));
const route = (href, label) => `<a href="${href}" class="text-link">${label}${icon('arrow')}</a>`;

function choice([id, ru, uz], group) {
  const product = byId.get(id);
  if (!product) return '';
  const label = bi(ru, uz);
  const price = product.price && !product.review.includes('multiple_prices_or_variants')
    ? fmt(product.price) : bi('Уточнить цену', 'Narxni so‘rash');
  const mode = group.key === 'anthurium' ? 'gift' : 'self';
  return `<a href="/plants/?${mode === 'gift' ? 'mode=gift&amp;' : ''}item=${encodeURIComponent(id)}#catalog" class="guide-choice"
    data-choice="${esc(id)}" data-purpose="${mode}" aria-haspopup="dialog">
    <img src="${esc(product.image)}" width="${product.width}" height="${product.height}" alt="${group.name}" ${group.key === 'anthurium' ? '' : 'loading="lazy"'} decoding="async">
    <span>${label}</span><strong>${price}${icon('out')}</strong>
  </a>`;
}

function compare(group) {
  const [href, ru, uz] = group.link;
  return `<section class="guide-comparison wrap" id="${group.key}">
    <div><p class="guide-note">${group.heading}</p><h2>${group.name}</h2><p>${group.copy}</p>${route(href, bi(ru, uz))}</div>
    <div class="guide-photos">${group.items.map(item => choice(item, group)).join('')}</div>
  </section>`;
}

export function guide() {
  return `<main id="main"><article>
    <div class="section-backdrop backdrop-hero"><div class="guide-intro wrap">
      <a class="text-link" href="/plants/#catalog">${icon('prev')}${bi('К каталогу растений', 'O‘simliklar katalogiga')}</a>
      <h1>${bi('Как выбрать <em>комнатное растение</em>', 'Xona gullarini <em>qanday tanlash mumkin?</em>')}</h1>
      <p>${bi('Начните с места. Сколько там света и свободного пространства? Если выбираете в подарок, подумайте, как будете вручать растение. Сравните три примера из нашего каталога.', 'Avval joyni tanlang. U yerga qancha yorug‘lik tushadi, qancha bo‘sh joy bor? Sovg‘a uchun tanlasangiz, gulni qanday taqdim etishingizni ham o‘ylang. Katalogimizdagi uchta misolni solishtiring.')}</p>
      <nav id="choices" aria-label="${bi('Сравнить растения','O‘simliklarni solishtirish')}">
        ${sections.map(s => `<a class="text-link" href="#${s.key}">${s.name}${icon('down')}</a>`).join('')}
      </nav>
    </div></div>
    ${sections.map(compare).join('')}
    <p class="wrap guide-advice">${bi('Нажмите на фото, чтобы открыть карточку. Наличие, комплектацию и итоговую стоимость с доставкой подтвердим перед заказом.', 'Mahsulot haqida batafsil bilish uchun suratni bosing. Buyurtmadan oldin mavjudligi, to‘plam tarkibi va yetkazib berish bilan yakuniy narxini tasdiqlaymiz.')}</p>
  </article>
  <section class="contact-band section-backdrop backdrop-contact dark-surface"><div class="wrap contact-inner">
    <h2>${bi('Нужна помощь с выбором?', 'Tanlashga yordam kerakmi?')}</h2>
    <p>${bi('Расскажите, куда хотите поставить растение и какой у вас бюджет. Поможем выбрать подходящий вариант и объясним уход.', 'O‘simlikni qayerga qo‘ymoqchi ekaningizni va budjetingizni ayting. Mos variantni tanlashga yordam beramiz va parvarishini tushuntiramiz.')}</p>
    <a class="button button-gold" href="/plants/#gift-builder">${bi('Подобрать растение', 'O‘simlik tanlash')}${icon('arrow')}</a>
  </div></section></main>`;
}

// A real link still opens the catalog when scripts are unavailable or the reader
// chooses a new tab. Normal clicks keep the comparison and its scroll position.
export function initGuide() {
  const links = [...document.querySelectorAll('.guide-choice')];
  const open = (id, trigger = null) => {
    const link = links.find(a => a.dataset.choice === id);
    return link ? displayPlant(id, trigger, link.dataset.purpose) : false;
  };
  registerProduct(open);
  for (const link of links) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      open(link.dataset.choice, link);
    });
  }
}
