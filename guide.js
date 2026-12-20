import { products } from './catalog-data.js?v=15';
import { displayPlant } from './catalog.js?v=17';
import { bi, esc, icon, registerProduct, updateQuery } from './shop-ui.js?v=16';
import { guideConditions } from './plant-selection.js?v=17';

// Keep the advice readable even if a particular example leaves the shop.
const byId = new Map(products.map(p => [p.id, p]));
function plant(id, ru, uz, withPhoto = true) {
  const name = esc(bi(ru, uz));
  const product = byId.get(id);
  if (!product) return name;
  const image = withPhoto
    ? `<img src="${esc(product.image)}" width="${product.width}" height="${product.height}" alt="" loading="lazy" decoding="async">`
    : '';
  return `<a class="guide-choice" href="/plants/?item=${encodeURIComponent(id)}#catalog"
    data-choice="${esc(id)}" aria-haspopup="dialog">${name}${image}</a>`;
}

// Care notes from t.me/s/svetochniy_ugolok, post numbers next to each example.
// Sizes refer to the specific listings in catalog-data.js.
const raven = plant('plant-129', '«Блэк Равен» высотой 65 см', '«Black Raven»', false);
const steps = [
  {
    key: 'light', field: 'need',
    title: bi('Освещение', 'Yorug‘lik'),
    question: bi('Сколько света там, где будет стоять растение?', 'O‘simlik turadigan joy qanchalik yorug‘?'),
    intro: bi(
      'В ясный день проверьте это место утром, в полдень и вечером. Иногда солнце освещает подоконник, а до соседней полки лучи уже не доходят.',
      'Ochiq kunda tanlagan joyingizni ertalab, tushda va kechga yaqin kuzating. Quyosh deraza tokchasiga tushsa ham, yonidagi javongacha yetib bormasligi mumkin.',
    ),
    examples: [
      ['sun', p => bi(
        `Если солнце подолгу светит прямо на подоконник, присмотритесь к ${p}. Между поливами дайте грунту полностью просохнуть.`,
        `Deraza tokchasiga uzoq vaqt quyosh tushsa, ${p} mos kelishi mumkin. Keyingi sug‘orishgacha tuproq to‘liq qurisin.`,
      ), plant('shop-p39', 'эхеверии', 'exeveriya')], // 6422
      ['indirect', p => bi(
        `Свет, который проходит через лёгкую занавеску, называют рассеянным. Такое освещение подойдёт для ${p}.`,
        `Yupqa parda orqali o‘tgan nur tarqoq yorug‘lik deyiladi. Bunday yorug‘lik ${p} uchun qulay.`,
      ), plant('shop-p29', 'аглаонемы', 'aglaonema')], // 15435
      ['partial', p => bi(
        `На полку с мягким дневным светом можно поставить ${p}. Если даже днём нужна лампа, поищите место ближе к окну.`,
        `Tokchaga mayin kunduzgi yorug‘lik tushsa, u yerga ${p} qo‘yish mumkin. Kunduzi ham chiroq yoqishga to‘g‘ri kelsa, derazaga yaqinroq joy tanlang.`,
      ), plant('shop-p59', 'хамедорею', 'xamedoreya')], // 5562
    ],
  },
  {
    key: 'size', field: 'space',
    title: bi('Размер', 'O‘lcham'),
    question: bi('Сколько места есть для горшка и листьев?', 'Tuvak va barglar uchun qancha joy bor?'),
    intro: bi(
      'Измерьте ширину и глубину места для горшка. Листья могут выходить за его края. У окна проверьте, не заденет ли их створка, когда вы будете проветривать комнату.',
      'Tuvak turadigan joyning eni va chuqurligini o‘lchang. Barglar tuvak chetidan chiqib turishi mumkin. Xonani shamollatish uchun derazani ochganda barglarga tegmasligini tekshiring.',
    ),
    examples: [
      ['sill', p => bi(
        `Сравните глубину подоконника с диаметром горшка. Например, у ${p} диаметр кашпо 15 см, а общая высота с растением 45 см.`,
        `Avval tuvakning tagi sig‘ishini tekshiring. ${p} uchun kashpo diametri 15 sm, gul bilan birga balandligi 45 sm.`,
      ), plant('plant-041', 'антуриума в кашпо «Серда»', '«Serda» kashposidagi anturium')],
      ['shelf', p => bi(
        `Между полками 60 см? ${raven} не поместится. Посмотрите на ${p} и уточните, учтён ли горшок в этом размере.`,
        `Tokchalar orasida 60 sm bo‘lsa, bo‘yi 65 sm bo‘lgan ${raven} sig‘maydi. ${p} tanlasangiz, balandligi tuvak bilan birga o‘lchanganini aniqlang.`,
      ), plant('shop-p33', 'замиокулькаса высотой 50 см', '50 sm li zamiokulkasni')],
      ['floor', p => bi(
        `Отмерьте от пола полтора метра. Так вы представите высоту ${p}. Оставьте место для листьев, чтобы они не мешали проходу.`,
        `Poldan bir yarim metr balandlikni o‘lchab ko‘ring. ${p} shunday balandlikda bo‘ladi. Barglar yo‘lakni to‘sib qo‘ymasligi uchun yon tomondan ham joy qoldiring.`,
      ), plant('plant-141', 'напольного замиокулькаса', 'Polga qo‘yiladigan zamiokulkas')],
    ],
  },
  {
    key: 'care', field: 'care',
    title: bi('Уход', 'Parvarish'),
    question: bi('Какой уход вам удобен?', 'Qaysi parvarish usuli sizga qulay?'),
    intro: bi(
      'При выборе подумайте, как часто вы бываете дома. Одни растения пора поливать, как только подсохнет верхний слой земли. Другим нужно дать время, чтобы грунт просох и в глубине.',
      'Uyda qanchalik tez-tez bo‘lishingizni o‘ylab ko‘ring. Ayrim o‘simliklarni tuproqning ustki qatlami qurishi bilan sug‘orish kerak. Boshqalariga esa tuproq ichkarigacha qurishi uchun ko‘proq vaqt kerak.',
    ),
    examples: [
      ['rare', p => bi(
        `Если вы часто уезжаете на несколько дней, присмотритесь к ${p}. Дождитесь, пока грунт просохнет. Избыток воды ей вредит.`,
        `Tez-tez bir necha kunga safarga chiqsangiz, ${p} mos kelishi mumkin. Tuproq quriguncha kuting. Ortiqcha suv unga zarar yetkazadi.`,
      ), plant('shop-p76', 'сансевиерии', 'sansevieriya')], // 13261
      ['regular', p => bi(
        `На светлой полке без прямого солнца можно поставить ${p}. Проверьте землю пальцем. Если верхний слой подсох, пора полить растение.`,
        `${p} tanlashingiz mumkin. Tuproqni barmog‘ingiz bilan tekshiring va ustki qatlami quriganda sug‘oring. Uni yorug‘, quyosh tik tushmaydigan tokchaga qo‘ying.`,
      ), plant('shop-p80', 'эпипремнум золотистый', 'Oltin epipremnumni')], // 13262, 15091
      ['air', p => bi(
        `${p} получает влагу через листья. Её нужно регулярно опрыскивать или замачивать, а затем давать ей полностью высохнуть в проветриваемом месте.`,
        `${p} namlikni barglari orqali oladi. Unga muntazam suv purkang yoki suvga botirib oling. Keyin havo yaxshi aylanadigan joyda to‘liq quriting.`,
      ), plant('shop-p84', 'Тилландсия', 'Tillandsiya')], // 15419
    ],
  },
];

function step({ key, question, intro, examples, field }) {
  return `<section class="guide-step wrap" id="${key}" aria-labelledby="${key}-title">
    <div><h2 id="${key}-title">${question}</h2><p>${intro}</p></div>
    <div class="guide-options" role="group" aria-labelledby="${key}-title">
      ${examples.map(([value, describe, link]) => `<div class="guide-example">
        <label><input type="checkbox" name="${field}" value="${value}">${guideConditions[field][value]}</label>
        <p>${describe(link)}</p>
      </div>`).join('')}
    </div>
  </section>`;
}

export function guide() {
  return `<main id="main"><article>
    <div class="section-backdrop backdrop-hero"><div class="guide-intro wrap">
      <div>
        <a class="text-link" href="/plants/#catalog">${icon('prev')}${bi('К каталогу растений', 'O‘simliklar katalogiga')}</a>
        <h1>${bi('Как выбрать <em>комнатное растение</em>', 'Xona gullarini <em>qanday tanlash mumkin?</em>')}</h1>
        <p>${bi('Для солнечного окна и полки в полутени подойдут разные растения. Нажмите на название, чтобы увидеть фото и цену.', 'Quyosh tushadigan deraza va yarim soyadagi tokchaga turli o‘simliklar mos keladi. Surat va narxni ko‘rish uchun o‘simlik nomini bosing.')}</p>
        <p class="guide-interactive">${bi('Отметьте подходящие условия, и мы перенесём их в форму подбора.', 'Sizga mos sharoitlarni belgilang. Ular tanlov shakliga avtomatik o‘tadi.')}</p>
      </div>
      <nav id="choices" aria-label="${bi('Как выбрать растение','O‘simlik tanlash')}">
        ${steps.map((s, i) => `<a href="#${s.key}"><span>${i+1}.</span> ${s.title}${icon('down')}</a>`).join('')}
      </nav>
    </div></div>
    ${steps.map(step).join('')}
  </article>
  <section id="guide-next" class="contact-band section-backdrop backdrop-contact dark-surface"><div class="wrap contact-inner">
    <h2>${bi('Что подойдёт именно вам?', 'Sizga qaysi o‘simlik mos keladi?')}</h2>
    <p>${bi('Добавьте к пожеланиям размеры места и бюджет. Если дома есть питомцы, расскажите, какие именно. Подберём растение под ваши условия и объясним уход.', 'Joy o‘lchamlari va budjetingizni ko‘rsating. Uy hayvonlaringiz bo‘lsa, qaysi hayvonlar ekanini yozing. O‘simlik tanlashga yordam beramiz va parvarishini tushuntiramiz.')}</p>
    <div class="guide-interactive guide-summary" aria-live="polite"></div>
    <a class="button button-gold" id="guide-selection" href="/plants/#gift-builder">${bi('Подобрать растение', 'O‘simlik tanlash')}${icon('arrow')}</a>
    <button class="guide-interactive text-link" type="button" id="guide-clear" hidden>${bi('Сбросить выбор','Tanlovni bekor qilish')}</button>
  </div></section></main>`;
}

// Only fixed options go into the URL. It survives refresh, language changes and product history.
function initConditions() {
  const inputs = [...document.querySelectorAll('.guide-example input')];
  const action = document.querySelector('#guide-selection');
  const clear = document.querySelector('#guide-clear');
  const summary = document.querySelector('.guide-summary');
  const target = new URL(action.href);
  function reflect(write) {
    const choices = {};
    const labels = [];
    for (const {field} of steps) {
      const current = inputs.find(el => el.checked && el.name === field);
      choices[field] = current?.value || '';
      if (current) {
        labels.push(guideConditions[field][current.value]);
        target.searchParams.set(field, current.value);
      } else target.searchParams.delete(field);
    }
    summary.textContent = labels.join(' · ');
    clear.hidden = labels.length === 0;
    action.setAttribute('href', target.pathname + target.search + target.hash);
    if (write) updateQuery(choices);
  }
  function restore() {
    const params = new URLSearchParams(location.search);
    for (const el of inputs) el.checked = el.value === params.get(el.name);
    reflect(false);
  }
  // Each step is optional. Checking a new option replaces only that step's answer.
  for (const el of inputs) {
    el.addEventListener('change', () => {
      if (el.checked) {
        for (const other of inputs) {
          if (other !== el && other.name === el.name) other.checked = false;
        }
      }
      reflect(true);
    });
  }
  clear.addEventListener('click', () => {
    inputs.forEach(el => {el.checked = false;});
    reflect(true);
    action.focus({preventScroll: true});
  });
  restore();
  window.addEventListener('popstate', restore);
}

export function initGuide() {
  initConditions();
  const links = [...document.querySelectorAll('.guide-choice')];
  const open = (id, trigger = null) => byId.has(id) && displayPlant(id, trigger, 'self');
  registerProduct(open);
  for (const link of links) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      open(link.dataset.choice, link);
    });
  }
}
