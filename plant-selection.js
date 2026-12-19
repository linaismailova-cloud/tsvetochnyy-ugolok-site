import { bi, draft, icon, packaging, packSelect, photo } from './shop-ui.js?v=6';

const lightOptions = {
  unknown: ['Пока не знаю', 'Hozircha bilmayman'],
  bright: ['Много прямого солнца', 'Quyosh nuri to‘g‘ridan to‘g‘ri tushadi'],
  indirect: ['Светло, без прямого солнца', 'Yorug‘, lekin quyosh tik tushmaydi'],
  low: ['Мало естественного света', 'Tabiiy yorug‘lik kam'],
};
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
        `<label><input type="radio" name="${name}" value="${key}" ${index === 0 ? 'checked' : ''}><span>${bi(...label)}</span></label>`,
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
        <label data-purpose="self">${bi('Сколько света там, где будет стоять растение?', 'O‘simlik turadigan joy qanchalik yorug‘?')}
          <select name="light">${Object.entries(lightOptions)
            .map(([value, label]) => `<option value="${value}">${bi(...label)}</option>`)
            .join('')}</select>
        </label>
        <fieldset data-purpose="gift" hidden>
          <legend>Кому выбираете подарок?</legend>
          <div class="option-row">${choices('recipient', recipients)}</div>
        </fieldset>
        ${packSelect('gift-pack', 'advice')}
        <label class="field-label" for="gift-budget">Ваш бюджет, сум <span>необязательно</span></label>
        <input id="gift-budget" name="budget" type="text" inputmode="numeric" placeholder="Например, 250 000" maxlength="20">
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
  ];
  if (gift) {
    lines.push(bi('Получатель — ', 'Kimga — ') + bi(...recipients[fields.recipient.value]) + '.');
    lines.push(bi('Оформление — ', 'Bezatish — ') + bi(...packaging[fields.pack.value]) + '.');
  } else {
    lines.push(bi('Освещение — ', 'Yorug‘lik — ') + bi(...lightOptions[fields.light.value]) + '.');
  }
  const budget = fields.budget.value.trim();
  const note = fields.note.value.trim();
  if (budget) lines.push(bi(`Бюджет до ${budget} сум.`, `Budjetim ${budget} so‘mgacha.`));
  if (note) lines.push(note);
  lines.push(
    gift
      ? bi(
          'Подскажите варианты и что входит в комплект.',
          'Variantlar va to‘plam tarkibini aytib bering.',
        )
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
  const clearPreview = () => {
    preview.hidden = true;
    link.removeAttribute('href');
    form.querySelector('#gift-message').textContent = '';
  };
  function setPurpose(purpose) {
    fields.purpose.value = purpose;
    const gift = purpose === 'gift';
    form.querySelector('[data-purpose="self"]').hidden = fields.light.disabled = gift;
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
  const catalogPurpose = () =>
    catalog.querySelector('[data-scenario][aria-pressed="true"]').dataset.scenario;
  catalog.addEventListener('click', (event) => {
    if (event.target.closest('[data-scenario], #gift-link')) setPurpose(catalogPurpose());
  });
  form.addEventListener('input', (event) => {
    if (event.target.name === 'purpose') setPurpose(event.target.value);
    else clearPreview();
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = requestText(fields);
    form.querySelector('#gift-message').textContent = text;
    link.href = draft(text, text);
    preview.hidden = false;
    preview.scrollIntoView({ block: 'nearest' });
  });

  // Preserve the draft only while navigating between the two languages.
  document.querySelectorAll('[data-language]').forEach((a) =>
    a.addEventListener('click', () => {
      try {
        const values = Object.fromEntries(new FormData(form));
        sessionStorage.setItem(key, JSON.stringify({ values, preview: !preview.hidden }));
      } catch {
        /* The form also works without storage. */
      }
    }),
  );
  setPurpose(catalogPurpose());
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
    fields.budget.value = String(values.budget || '').slice(0, 20);
    fields.note.value = String(values.note || '').slice(0, 600);
    if (state.preview) form.requestSubmit();
  } catch {
    /* Ignore unavailable storage or an invalid temporary draft. */
  }
}
