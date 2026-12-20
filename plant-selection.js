import { bi, draft, icon, packaging, packSelect, photo } from './shop-ui.js?v=16';

const lightOptions = {
  unknown: ['Пока не знаю', 'Hozircha bilmayman'],
  bright: ['Много прямого солнца', 'Quyosh nuri to‘g‘ridan to‘g‘ri tushadi'],
  indirect: ['Светло, без прямого солнца', 'Yorug‘, lekin quyosh tik tushmaydi'],
  partial: ['Полутень', 'Yarim soya'],
  low: ['Мало естественного света', 'Tabiiy yorug‘lik kam'],
};
// These are the only guide choices that can be copied into an enquiry.
export const guideConditions = {
  need: {
    sun: bi(...lightOptions.bright),
    indirect: bi(...lightOptions.indirect),
    partial: bi(...lightOptions.partial),
  },
  space: {
    sill: bi('Узкий подоконник', 'Tor deraza tokchasi'),
    shelf: bi('Полка с ограничением по высоте', 'Balandligi cheklangan tokcha'),
    floor: bi('Место на полу', 'Polda joy bor'),
  },
  care: {
    rare: bi('Редкий полив', 'Kamdan-kam sug‘orish'),
    regular: bi('Регулярная проверка грунта', 'Tuproqni muntazam tekshirish'),
    air: bi('Уход без грунта', 'Tuproqsiz parvarish'),
  },
};

function guideNote() {
  const params = new URLSearchParams(location.search);
  return ['space', 'care']
    .map(field => {
      const key = params.get(field);
      return Object.hasOwn(guideConditions[field], key) ? guideConditions[field][key] : '';
    })
    .filter(Boolean)
    .join('. ');
}

const recipients = {
  mother: ['Маме', 'Onamga'],
  teacher: ['Преподавателю', 'Ustozimga'],
  partner: ['Любимому человеку', 'Sevgan insonimga'],
  other: ['Другому человеку', 'Boshqa kishiga'],
};

function choices(name, values) {
  return Object.entries(values)
    .map(
      ([key, label], index) =>
        `<label><input type="radio" name="${name}" value="${key}" ${name === 'purpose' && index === 0 ? 'checked' : ''}><span>${bi(...label)}</span></label>`,
    )
    .join('');
}

export function plantSelection() {
  return `<div class="section-backdrop backdrop-gift">
    <section class="gift-section section wrap" id="gift-builder">
      <div>
        <h2>${bi('Поможем выбрать<br><em>растение.</em>', 'O‘simlik tanlashga<br><em>yordam beramiz.</em>')}</h2>
        <p id="selection-intro"></p>
        <div class="gift-photo"></div>
      </div>
      <form id="gift-form" class="enquiry-form">
        <fieldset>
          <legend>${bi('Для кого выбираете растение?', 'O‘simlikni kim uchun tanlayapsiz?')}</legend>
          <div class="option-row selection-purpose">${choices('purpose', {
            self: ['Для себя', 'O‘zim uchun'],
            gift: ['В подарок', 'Sovg‘aga'],
          })}</div>
        </fieldset>
        <input type="hidden" name="category">
        <input type="hidden" name="query" maxlength="100">
        <div class="selection-context" hidden>
          <span></span>
          <button type="button" class="text-link">${bi('Убрать из запроса', 'So‘rovdan olib tashlash')}</button>
        </div>
        <label data-purpose="self">${bi('Сколько света там, где будет стоять растение?', 'O‘simlik turadigan joy qanchalik yorug‘?')}
          <select name="light">${Object.entries(lightOptions)
            .map(([value, label]) => `<option value="${value}">${bi(...label)}</option>`)
            .join('')}</select>
        </label>
        <fieldset data-purpose="gift" hidden>
          <legend class="field-label">Кому выбираете подарок? <span>необязательно</span></legend>
          <div class="option-row">${choices('recipient', recipients)}</div>
        </fieldset>
        ${packSelect('gift-pack', 'advice')}
        <label class="field-label" for="gift-budget">Ваш бюджет, сум <span>необязательно</span></label>
        <input id="gift-budget" name="budget" type="text" inputmode="numeric" placeholder="Например, 250 000" maxlength="20">
        <label class="selection-pets"><input type="checkbox" name="petType">${bi('Дома есть питомцы', 'Uyda hayvonlar bor')}</label>
        <label class="selection-pet-types" hidden>${bi('Какие питомцы живут дома?', 'Uyda qanday hayvonlar bor?')}
          <input name="pets" type="text" maxlength="80" placeholder="${bi('Например, кошка и собака', 'Masalan, mushuk va it')}">
          <small>${bi('Перед покупкой уточните, безопасно ли выбранное растение для ваших питомцев.', 'Xariddan avval tanlangan o‘simlik hayvonlaringiz uchun xavfsizligini aniqlang.')}</small>
        </label>
        <label class="field-label" for="gift-note">Что важно учесть? <span>необязательно</span></label>
        <textarea id="gift-note" name="note" rows="3" maxlength="600"></textarea>
        <p class="form-note">Подготовим текст обращения. Вы сможете отредактировать и отправить его в Telegram.</p>
        <button type="submit" class="button"><span></span>${icon('arrow')}</button>
        <div class="gift-preview" id="gift-preview" hidden>
          <p class="gift-preview-title" role="status">Ваше обращение готово</p>
          <p id="gift-message"></p>
          <a id="gift-telegram" class="text-link" target="_blank" rel="noopener noreferrer">Открыть Telegram</a>
        </div>
      </form>
    </section>
  </div>`;
}

const collections = {
  easy: ['Для начинающих', 'Yangi boshlovchilar uchun'],
  flowering: ['Цветущие', 'Gullaydiganlar'],
  large: ['Крупные', 'Yirik o‘simliklar'],
  planter: ['В авторских кашпо', 'Mualliflik kashpolarida'],
  wrapped: ['В упаковке', 'O‘ramda'],
  wick: ['На фитиле', 'Pilikli sug‘orish'],
  soilFree: ['Без грунта', 'Tuproqsiz'],
};

function catalogSelection() {
  const params = new URLSearchParams(location.search);
  const need = params.get('need');
  const category = params.get('category');
  const pack = params.get('pack');
  const budget = params.get('budget');
  return {
    purpose: params.get('mode') === 'gift' ? 'gift' : 'self',
    category: Object.hasOwn(collections, category) ? category : need === 'easy' ? 'easy' : '',
    query: (params.get('q') || '').trim().slice(0, 100),
    budget:
      /^\d{1,12}$/.test(budget) && Number(budget) > 0
        ? Number(budget)
            .toLocaleString('ru-RU')
            .replace(/\u00a0/g, ' ')
        : '',
    pack: Object.hasOwn(packaging, pack) ? pack : category === 'wrapped' ? 'wrap' : 'advice',
    light: need === 'shade' ? 'low' : need === 'sun' ? 'bright'
      : need === 'partial' || need === 'indirect' ? need : 'unknown',
    pets: need === 'pets',
  };
}

function preferences(fields, purpose, product = false) {
  const gift = purpose === 'gift';
  const lines = [];
  if (!product && fields.category.value && !(gift && fields.category.value === 'wrapped'))
    lines.push(bi('Подборка — ', 'To‘plam — ') + bi(...collections[fields.category.value]) + '.');
  if (!product && fields.query.value) lines.push(bi('Ищу — ', 'Izlayapman — ') + fields.query.value + '.');
  if (gift && fields.recipient.value)
    lines.push(bi('Получатель — ', 'Kimga — ') + bi(...recipients[fields.recipient.value]) + '.');
  if (!gift || !fields.light.disabled) {
    if (fields.light.value !== 'unknown')
      lines.push(bi('Освещение — ', 'Yorug‘lik — ') + bi(...lightOptions[fields.light.value]) + '.');
  }
  if (fields.petType.checked) {
    const pets = fields.pets.value.trim();
    lines.push(
      pets
        ? bi(
            `Дома есть питомцы (${pets}). Подскажите, какие растения для них безопасны?`,
            `Uyda hayvonlar bor (${pets}). Ular uchun qaysi o‘simliklar xavfsiz?`,
          )
        : bi(
            'Дома есть питомцы. Давайте уточним, какие именно, и проверим безопасность растения для них.',
            'Uyda hayvonlar bor. Qaysi hayvonlar ekanini aniqlab, o‘simlik ular uchun xavfsizligini tekshirib olaylik.',
          ),
    );
  }
  const budget = fields.budget.value.trim();
  if (budget) lines.push(bi(`Бюджет до ${budget} сум.`, `Budjetim ${budget} so‘mgacha.`));
  const note = fields.note.value.trim();
  if (note && fields.purpose.value === purpose) lines.push(note);
  return lines;
}

// Share the visible preferences with the product dialog, not the free-text
// search that led to a particular item. The dialog supplies its own packaging.
export function selectionPreferences(purpose) {
  const fields = document.querySelector('#gift-form')?.elements;
  return {
    pack: purpose === 'gift' ? fields?.pack.value || 'advice' : 'plain',
    details: fields ? preferences(fields, purpose, true).join('\n') : '',
  };
}

function requestText(fields) {
  const gift = fields.purpose.value === 'gift';
  const lines = [
    gift
      ? bi(
          'Здравствуйте! Хочу подобрать растение в подарок.',
          'Assalomu alaykum! Sovg‘aga o‘simlik tanlamoqchiman.',
        )
      : bi(
          'Здравствуйте! Хочу подобрать растение для себя.',
          'Assalomu alaykum! O‘zim uchun o‘simlik tanlamoqchiman.',
        ),
    ...preferences(fields, fields.purpose.value),
  ];
  if (gift) lines.push(bi('Оформление — ', 'Bezatish — ') + bi(...packaging[fields.pack.value]) + '.');
  lines.push(
    gift
      ? bi('Подскажите варианты и что входит в комплект.', 'Variantlar va to‘plam tarkibini aytib bering.')
      : bi(
          'Какие растения подойдут и как за ними ухаживать?',
          'Qaysi o‘simliklar mos keladi va ularni qanday parvarish qilish kerak?',
        ),
  );
  return lines.join('\n');
}

export function initSelection() {
  const form = document.querySelector('#gift-form');
  const fields = form.elements;
  const preview = form.querySelector('#gift-preview');
  const link = form.querySelector('#gift-telegram');
  const catalog = document.querySelector('#catalog');
  const key = 'flower-corner-selection-draft';
  const preset = guideNote();
  if (preset) fields.note.value = preset;
  const clearPreview = () => {
    preview.hidden = true;
    link.removeAttribute('href');
    form.querySelector('#gift-message').textContent = '';
  };
  function setPurpose(purpose) {
    fields.purpose.value = purpose;
    const gift = purpose === 'gift';
    form.querySelector('[data-purpose="gift"]').hidden = !gift;
    form.querySelector('[data-purpose="gift"]').disabled = !gift;
    form.querySelector('.pack').hidden = fields.pack.disabled = !gift;
    document.querySelector('#selection-intro').textContent = gift
      ? bi(
          'Подберём живой подарок и упаковку. Расскажите, кому и по какому поводу хотите подарить растение.',
          'O‘simlik va unga mos o‘ram tanlaymiz. Kimga va qaysi munosabat bilan sovg‘a qilmoqchisiz?',
        )
      : bi(
          'Расскажите, куда хотите поставить растение. Подскажем, что приживётся у вас дома и сколько ухода понадобится.',
          'O‘simlikni qayerga qo‘ymoqchi ekaningizni ayting. Uyingizga mos o‘simlikni tanlab, parvarishini tushuntiramiz.',
        );
    document.querySelector('#gift-builder .gift-photo').innerHTML = gift
      ? photo('p21', bi('Подарочная корзина с суккулентом', 'Sukkulentli sovg‘a savati'))
      : photo('p83', bi('Радермахера в белом горшке', 'Oq tuvakdagi radermaxera'));
    fields.note.placeholder = gift
      ? bi(
          'Когда нужен подарок, есть ли у получателя опыт с растениями…',
          'Sovg‘a qachon kerak, oluvchining o‘simliklar bilan tajribasi bormi…',
        )
      : bi(
          'Например, для спальни, до 60 см, несложный уход…',
          'Masalan, yotoqxona uchun, bo‘yi 60 sm gacha, parvarishi oson…',
        );
    form.querySelector('[type="submit"] span').textContent = gift
      ? bi('Подобрать подарок', 'Sovg‘a tanlash')
      : bi('Подобрать растение', 'O‘simlik tanlash');
    clearPreview();
  }
  // Filter changes may update suggested values. A manually edited field wins.
  const edited = new Set();
  const context = form.querySelector('.selection-context');
  let previous;
  function showContext() {
    const hideLight = fields.purpose.value === 'gift' && previous?.light === 'unknown';
    form.querySelector('[data-purpose="self"]').hidden = fields.light.disabled = hideLight;
    const category = fields.category.value;
    const items = [];
    if (category && !(fields.purpose.value === 'gift' && category === 'wrapped'))
      items.push(bi(...collections[category]));
    if (fields.query.value) items.push('«' + fields.query.value + '»');
    context.hidden = !items.length;
    context.querySelector('span').textContent = bi('Из каталога — ', 'Katalogdan — ') + items.join(' · ');
    fields.pets.closest('label').hidden = !fields.petType.checked;
  }
  function sync(forcePurpose = false) {
    const picked = catalogSelection();
    if (forcePurpose || picked.purpose !== previous?.purpose) setPurpose(picked.purpose);
    for (const name of ['budget', 'pack', 'light', 'query', 'category']) {
      if (picked[name] !== previous?.[name] && !edited.has(name)) fields[name].value = picked[name];
    }
    if (picked.pets !== previous?.pets && !edited.has('petType')) fields.petType.checked = picked.pets;
    previous = picked;
    showContext();
    clearPreview();
  }
  context.querySelector('button').onclick = () => {
    fields.category.value = fields.query.value = '';
    showContext();
    clearPreview();
  };
  document.addEventListener('catalog:change', () => sync());
  catalog.addEventListener('click', (event) => {
    if (event.target.closest('a[href="#gift-builder"]')) sync(true);
  });
  form.addEventListener('input', (event) => {
    edited.add(event.target.name);
    if (event.target.name === 'purpose') setPurpose(event.target.value);
    showContext();
    clearPreview();
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = requestText(fields);
    form.querySelector('#gift-message').textContent = text;
    link.href = draft(text, text);
    preview.hidden = false;
    preview.scrollIntoView({ block: 'nearest' });
  });

  // Preserve even temporarily disabled controls on a language change. Never
  // put notes, pet names, or other free text in a page URL.
  const names = ['purpose', 'recipient', 'pack', 'light', 'budget', 'note', 'pets', 'category', 'query'];
  document.querySelectorAll('[data-language]').forEach((a) =>
    a.addEventListener('click', () => {
      try {
        const values = Object.fromEntries(names.map((name) => [name, fields[name].value]));
        sessionStorage.setItem(
          key,
          JSON.stringify({
            values,
            petType: fields.petType.checked,
            preview: !preview.hidden,
            edited: [...edited],
          }),
        );
      } catch {
        /* The form also works without storage. */
      }
    }),
  );
  sync();
  try {
    const saved = sessionStorage.getItem(key);
    if (!saved) return;
    sessionStorage.removeItem(key);
    const state = JSON.parse(saved);
    const values = state.values;
    setPurpose(values.purpose === 'gift' ? 'gift' : 'self');
    if (Object.hasOwn(recipients, values.recipient)) fields.recipient.value = values.recipient;
    if (Object.hasOwn(packaging, values.pack)) fields.pack.value = values.pack;
    if (Object.hasOwn(lightOptions, values.light)) fields.light.value = values.light;
    if (values.category === '' || Object.hasOwn(collections, values.category))
      fields.category.value = values.category;
    for (const name of ['budget', 'note', 'pets', 'query']) {
      if (typeof values[name] === 'string')
        fields[name].value = values[name].slice(0, fields[name].maxLength);
    }
    fields.petType.checked = !!state.petType;
    for (const name of state.edited || []) edited.add(name);
    // Translate the suggested note on language change, but never rewrite personal edits.
    if (preset && !edited.has('note')) fields.note.value = preset;
    showContext();
    if (state.preview) form.requestSubmit();
  } catch {
    /* Ignore unavailable storage or an invalid temporary draft. */
  }
}
