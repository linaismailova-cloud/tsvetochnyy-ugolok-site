import { language } from './i18n.js?v=10';
import { textReviews } from './review-data.js?v=10';
import {
  esc,
  openDialog,
  base,
  bi,
  channel,
  club,
  instagram,
  photo,
  icon,
  fmt,
  draft,
  external,
} from './shop-ui.js?v=16';

export function certificate() {
  const label = bi('Подарочный сертификат — выбрать номинал', 'Sovg‘a sertifikati miqdorini tanlang');
  const heading = bi('Подарочный сертификат', 'Sovg‘a sertifikati');
  return `<button type="button" id="cert-widget" data-cert aria-haspopup="dialog" aria-label="${label}">
    ${icon('gift')}
    <span class="cert-preview" aria-hidden="true">
      <img loading="lazy" src="${base}/assets/store/350.webp" alt="" width="800" height="533">
      ${heading}
    </span>
    </button>
    <dialog id="certificate" aria-labelledby="cert-heading">
    <button class="dialog-close" aria-label="${bi('Закрыть', 'Yopish')}">${icon('close')}</button>
    <img class="cert-art" loading="lazy" alt="" width="800" height="533">
    <img class="cert-art cert-back" src="${base}/assets/store/back.webp" hidden loading="lazy" alt="${bi('Оборотная сторона сертификата', 'Sertifikat orqa tomoni')}" width="800" height="533">
    <button class="text-link cert-flip" type="button" aria-pressed="false">${bi('Оборотная сторона', 'Orqa tomoni')}</button>
    <h2 id="cert-heading">${heading}</h2>
    <p>${bi('Пусть близкий человек сам выберет растение, кашпо или средства для ухода. Сертификат действует два месяца с даты покупки.', 'Yaqin insoningiz o‘simlik, kashpo yoki parvarish vositasini o‘zi tanlasin. Sertifikat xarid kunidan boshlab ikki oy amal qiladi.')}</p>
    <label>${bi('Номинал', 'Miqdori')}<select>${[350000, 500000, 700000, 1000000].map((n) => `<option value="${n}">${fmt(n)}</option>`).join('')}</select></label>
    ${external('https://t.me/RM_3112', bi('Заказать у Раны', 'Ranadan buyurtma berish'), 'button cert-order')}
    </dialog>`;
}

export function matcher() {
  return `<div class="picker dark-surface backdrop-steps"><form class="wrap" action="/plants/#catalog" method="get" aria-label="${bi('Подбор растений', 'O‘simlik tanlash')}">
    <input type="hidden" name="picked" value="1">
    <label>${bi('Для кого', 'Kim uchun')}<select name="mode"><option value="self">Для себя</option><option value="gift">В подарок</option></select></label>
    <label>${bi('Какие растения', 'Qanday o‘simliklar')}<select name="category">
      <option value="all">${bi('Все растения', 'Barcha o‘simliklar')}</option>
      <option value="easy">Для начинающих</option><option value="flowering">Цветущие</option>
      <option value="large">Крупные</option><option value="wrapped">${bi('В упаковке', 'O‘ramda')}</option>
    </select></label>
    <label>${bi('Бюджет до', 'Budjet chegarasi')}<select name="budget"><option value="">${bi('Любой', 'Cheklanmagan')}</option>
    ${[100000, 200000, 500000, 1000000].map((n) => `<option value="${n}">${fmt(n)}</option>`).join('')}</select></label>
    <button class="button button-gold">${bi('Подобрать растения', 'O‘simliklarni tanlash')}${icon('arrow')}</button>
  </form></div>`;
}

export function social() {
  return `<section class="community wrap section" id="community">
    <div><h2>${bi('Загляните в наш<br><em>зелёный уголок.</em>', '<em>Yashil go‘shamizga</em><br>marhamat.')}</h2>
    <article><h3>${icon('telegram')}Telegram</h3>
    <p>${bi('В канале — новинки и цены. В чатах можно спросить об уходе, посмотреть фото покупателей, выбрать кашпо и поучаствовать в розыгрышах.', 'Kanalda yangi o‘simliklar va narxlarni ko‘ring. Guruhlarda parvarish haqida so‘rang, xaridorlar suratlarini ko‘ring, tuvak tanlang va o‘yinlarda qatnashing.')}</p>
    <div class="actions">${external(channel, bi('Читать канал', 'Kanalni o‘qish'))}${external(club, bi('Все темы сообщества', 'Guruhdagi mavzular'))}</div></article>
    <article><h3>${icon('instagram')}${bi('Блог в Instagram', 'Instagramdagi blog')}</h3>
    <p>${bi('Как смотрится монстера в гостиной, а кротон у окна? В коротких видео показываем растения вблизи и в интерьере.', 'Mehmonxonada monstera, deraza yonida esa kroton qanday ko‘rinadi? Qisqa videolarda o‘simliklarni yaqindan va interyerda ko‘rsatamiz.')}</p>
    ${external(instagram, bi('Смотреть видео в Instagram', 'Instagramda videolarni ko‘rish'))}</article></div>
    <div class="reels" role="region" aria-label="${bi('Видео растений', 'O‘simliklar videolari')}" tabindex="0">${[
      ['monstera', 'Монстера', 'Monstera'],
      ['croton', 'Кротон', 'Kroton'],
      ['metallica', 'Сансевиерия', 'Sansevieriya'],
    ]
      .map(
        ([key, ru, uz]) =>
          `<figure><video controls muted loop playsinline preload="none" poster="${base}/assets/store/${key}.webp" src="${base}/assets/store/${key}.mp4" aria-label="${bi(ru, uz)}"></video><figcaption><a class="text-link" href="/plants/?item=shop-${key}#catalog">${bi(ru, uz)}${icon('arrow')}</a></figcaption></figure>`,
      )
      .join('')}</div>
  </section>`;
}

export function supplies() {
  return `<section class="section wrap supplies" id="supplies">
    <div><h2>${bi('Удобрения<br><em>и аксессуары.</em>', 'O‘g‘it va<br><em>aksessuarlar.</em>')}</h2>
    <p>${bi('Для ухода за комнатными растениями. Уточните у Раны, что подойдёт именно вашему растению.', 'Xona o‘simliklari parvarishi uchun. Qaysi vosita mos kelishini Ranadan so‘rang.')}</p>
    ${external(club, bi('Разделы каталога в Telegram', 'Telegramdagi katalog bo‘limlari'))}</div>
    ${[
      [
        'forte',
        'Bona Forte',
        'Bona Forte',
        80000,
        'Для роста и цветения комнатных растений.',
        'Xona o‘simliklarining o‘sishi va gullashi uchun.',
      ],
      [
        'phosphate',
        'Монокалий фосфат',
        'Monokaliy fosfat',
        25000,
        'Для развития корней и формирования бутонов.',
        'Ildizlarning rivojlanishi va g‘unchalar hosil bo‘lishi uchun.',
      ],
      [
        'toy',
        'Игрушка на растение',
        'O‘simlik uchun o‘yinchoq',
        60000,
        'Украшение для растения в подарок.',
        'Sovg‘a uchun o‘simlik bezagi.',
      ],
    ]
      .map(
        ([key, ru, uz, cost, desc, descUz]) =>
          `<article>${key === 'toy' ? `<img loading="lazy" width="600" height="800" src="${base}/assets/catalog/plant-064.webp" alt="${bi(ru, uz)}">` : photo(key, bi(ru, uz))}<div><h3>${bi(ru, uz)}</h3><p>${bi(desc, descUz)}</p><strong>${fmt(cost)}</strong>${external(draft(`Здравствуйте! Подскажите, есть ли в наличии ${ru}?`, `Assalomu alaykum! ${uz} bormi?`), bi('Уточнить наличие', 'Mavjudligini so‘rash'))}</div></article>`,
      )
      .join('')}
  </section>`;
}

export function proposal() {
  const options = (pairs) =>
    pairs.map(([key, ru, uz]) => `<option value="${key}">${bi(ru, uz)}</option>`).join('');
  return `<section class="section wrap proposal" id="proposal">
    <div class="proposal-intro">
      <h2>${bi('Расчёт <em>стоимости.</em>', 'Narxni <em>hisoblash.</em>')}</h2>
      <p>${bi('Учтём площадь помещения, освещение и выбранные растения. В предложении отдельно укажем стоимость озеленения и ухода.', 'Xonangizning yoritilishi, maydoni va tanlangan o‘simliklarga qarab narxni hisoblaymiz. Ko‘kalamzorlashtirish va parvarish narxlarini alohida ko‘rsatamiz.')}</p>
    </div>
    <form class="enquiry-form" id="project-form">
      <label>${bi('Помещение', 'Joy')}<select name="place">
        ${options([
          ['office', 'Офис', 'Ofis'],
          ['restaurant', 'Кафе или ресторан', 'Kafe yoki restoran'],
          ['studio', 'Салон или студия', 'Salon yoki studiya'],
          ['home', 'Дом или квартира', 'Uy yoki kvartira'],
          ['other', 'Другое помещение', 'Boshqa xona'],
        ])}
      </select></label>
      <label>${bi('Услуга', 'Xizmat')}<select name="service">
        ${options([
          ['plants', 'Озеленение под ключ', 'To‘liq ko‘kalamzorlashtirish'],
          ['care', 'Регулярный уход', 'Muntazam parvarish'],
          ['both', 'Озеленение и уход', 'Ko‘kalamzorlashtirish va parvarish'],
        ])}
      </select></label>
      <label>${bi('Детали проекта', 'Loyiha tafsilotlari')} <span>${bi('необязательно', 'ixtiyoriy')}</span>
        <textarea name="details" maxlength="400" rows="2"></textarea>
      </label>
      <details class="request-text"><summary>${bi('Посмотреть текст запроса', 'So‘rov matnini ko‘rish')}</summary><p></p></details>
      <a class="button" id="request-quote" target="_blank" rel="noopener noreferrer">${bi('Запросить расчёт', 'Narxni so‘rash')}${icon('telegram')}</a>
      <small>${bi('В Telegram откроется черновик. Добавьте фото и отправьте запрос Ране.', 'Telegramda xabar qoralamasi ochiladi. Suratlarni qo‘shib, so‘rovni Ranaga yuboring.')}</small>
    </form>
    <div class="actions proposal-links">
      ${external(channel, bi('Открыть канал магазина', 'Do‘kon kanalini ochish'))}
    </div>
  </section>`;
}

export function initProposal() {
  const form = document.querySelector('#project-form');
  const { place, service, details } = form.elements;
  const preview = form.querySelector('.request-text');
  const box = preview.querySelector('p');
  const link = form.querySelector('#request-quote');
  const key = 'flower-corner-project-draft';
  // Keep the draft in this tab only while changing languages. Store option IDs, not translated labels.
  document.querySelectorAll('[data-language]').forEach((a) =>
    a.addEventListener('click', (event) => {
      if (a.dataset.language === language || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
        return;
      try {
        sessionStorage.setItem(
          key,
          JSON.stringify({
            place: place.value,
            service: service.value,
            details: details.value,
            open: preview.open,
          }),
        );
      } catch {
        /* The form also works when the browser blocks storage. */
      }
    }),
  );
  try {
    const saved = sessionStorage.getItem(key);
    if (saved) {
      sessionStorage.removeItem(key);
      const state = JSON.parse(saved);
      for (const select of [place, service]) {
        if (Array.from(select.options).some((o) => o.value === state[select.name]))
          select.value = state[select.name];
      }
      if (typeof state.details === 'string') details.value = state.details.slice(0, details.maxLength);
      preview.open = state.open === true;
    }
  } catch {
    /* Ignore unavailable storage or invalid temporary data. */
  }
  function prepare() {
    const care = service.value === 'care';
    details.placeholder = care
      ? bi(
          'Сколько растений, в каком районе и как часто нужен уход?',
          'O‘simliklar soni, tuman va parvarish jadvali',
        )
      : bi('Площадь, освещение, бюджет или сроки', 'Maydon, yorug‘lik, budjet yoki muddat');
    const msg = [
      bi(
        'Здравствуйте, Рана! Прошу подготовить коммерческое предложение.',
        'Assalomu alaykum, Rana! Tijorat taklifini tayyorlab berishingizni so‘rayman.',
      ),
      bi('Помещение: ', 'Joy: ') + place.selectedOptions[0].textContent,
      bi('Услуга: ', 'Xizmat: ') + service.selectedOptions[0].textContent,
      details.value.trim() && bi('Детали: ', 'Tafsilotlar: ') + details.value.trim(),
      care
        ? bi(
            'Подскажите, пожалуйста, график визитов и стоимость ухода в месяц.',
            'Iltimos, tashrif jadvali va oylik parvarish narxini ayting.',
          )
        : bi(
            'Подскажите, пожалуйста, какие фото и размеры нужны для расчёта стоимости и сроков?',
            'Narx va muddatni hisoblash uchun qanday suratlar va o‘lchamlar kerak?',
          ),
    ]
      .filter(Boolean)
      .join('\n');
    box.textContent = msg;
    link.href = draft(msg, msg);
  }
  form.oninput = prepare;
  form.onchange = prepare;
  form.onsubmit = (e) => {
    e.preventDefault();
    prepare();
    link.focus();
  };
  window.addEventListener('pageshow', prepare);
  prepare();

  for (const id of ['office-review', 'office-photo']) {
    const trigger = document.querySelector(`[aria-controls="${id}"]`);
    if (trigger) trigger.onclick = () => openDialog(document.getElementById(id), trigger);
  }
}

export function realProject() {
  // This photo and review belong to a different office from the proposed project.
  const review = textReviews.find((r) => r.id === '94');
  if (!review?.image) return '';
  const src = `${base}/assets/reviews/${review.image}`;
  const alt = bi('Растения у окна и на рабочем столе в кабинете клиента', 'Mijoz xonasidagi deraza yonida va ish stoli ustida turgan o‘simliklar');
  const picture = `<img src="${base}/assets/store/office.webp" width="600" height="800" loading="lazy" alt="${alt}">`;
  const close = `<button type="button" class="dialog-close" aria-label="${bi('Закрыть', 'Yopish')}">${icon('close')}</button>`;
  return `<section class="section wrap real-project" id="office">
    <div class="office-copy">
      <h2>${bi('Офис глазами <em>клиента.</em>', 'Ofis <em>mijoz nigohida.</em>')}</h2>
      <p>${bi('В этом кабинете высокое растение поставили у окна, а для рабочего стола выбрали небольшое деревце в белом горшке.', 'Bu xonada baland o‘simlikni deraza yoniga qo‘yishdi, ish stoli uchun esa oq tuvakdagi kichik daraxtni tanlashdi.')}</p>
      <blockquote lang="ru">«${esc(review.quote)}»</blockquote>
      <button class="text-link office-source" type="button" aria-controls="office-review" aria-haspopup="dialog">
        ${bi('Открыть оригинал отзыва', 'Fikrning asl nusxasini ko‘rish')}${icon('out')}
      </button>
    </div>
    <button class="office-photo" type="button" aria-controls="office-photo" aria-haspopup="dialog">
      ${picture}
      <span class="image-open">${icon('plus')}</span>
    </button>
    <dialog id="office-photo" aria-label="${alt}">${close}${picture}</dialog>
    <dialog id="office-review" aria-label="${bi('Отзыв об озеленении офиса', 'Ofisni ko‘kalamzorlashtirish haqida fikr')}">
      ${close}<img src="${src}" alt="${esc(review.quote)}" width="590" height="271" loading="lazy">
    </dialog>
  </section>`;
}
