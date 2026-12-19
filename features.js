import { language } from './i18n.js?v=6';
import { base, bi, channel, club, instagram, photo, icon, fmt, draft, external } from './shop-ui.js?v=6';

export function certificate() {
  return `<button type="button" id="cert-widget" data-cert aria-haspopup="dialog" aria-label="${bi('Подарочный сертификат — выбрать номинал', 'Sovg‘a sertifikati miqdorini tanlang')}">
    <img src="${base}/assets/store/350.webp" alt="" width="800" height="533"></button>
    <dialog id="certificate" aria-labelledby="cert-heading">
    <button class="dialog-close" aria-label="${bi('Закрыть', 'Yopish')}">${icon('close')}</button>
    <img class="cert-art" alt="" width="800" height="533">
    <img class="cert-art cert-back" src="${base}/assets/store/back.webp" hidden loading="lazy" alt="${bi('Оборотная сторона сертификата', 'Sertifikat orqa tomoni')}" width="800" height="533">
    <button class="text-link cert-flip" type="button" aria-pressed="false">${bi('Оборотная сторона', 'Orqa tomoni')}</button>
    <h2 id="cert-heading">${bi('Подарочный сертификат', 'Sovg‘a sertifikati')}</h2>
    <p>${bi('Пусть близкий человек сам выберет растение, кашпо или средства для ухода. Сертификат действует два месяца с даты покупки.', 'Yaqin insoningiz o‘simlik, kashpo yoki parvarish vositasini o‘zi tanlasin. Sertifikat xarid kunidan boshlab ikki oy amal qiladi.')}</p>
    <label>${bi('Номинал', 'Miqdori')}<select>${[350000, 500000, 700000, 1000000].map((n) => `<option value="${n}">${fmt(n)}</option>`).join('')}</select></label>
    ${external('https://t.me/RM_3112', bi('Заказать у Раны', 'Ranadan buyurtma berish'), 'button cert-order')}
    </dialog>`;
}

export function matcher() {
  return `<div class="picker dark-surface backdrop-steps"><form class="wrap" action="/plants/#catalog" method="get" aria-label="${bi('Подбор растений', 'O‘simlik tanlash')}">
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
    <p>${bi('В канале Рана показывает новинки и цены. В тематических чатах можно обсудить уход, посмотреть фото покупателей и наши проекты, выбрать авторское кашпо и поучаствовать в розыгрыше.', 'Rana kanalda yangi o‘simliklar va narxlarni ko‘rsatadi. Guruhda parvarish haqida so‘rang, xaridorlarning suratlari va loyihalarimizni ko‘ring, qo‘lda ishlangan tuvaklarni toping va o‘yinlarda qatnashing.')}</p>
    <div class="actions">${external(channel, bi('Читать канал', 'Kanalni o‘qish'))}${external(club, bi('Все темы сообщества', 'Guruhdagi mavzular'))}</div></article>
    <article><h3>${icon('instagram')}${bi('Блог в Instagram', 'Instagramdagi blog')}</h3>
    <p>${bi('Как будет смотреться монстера в гостиной или кротон у окна? В коротких видео «Цветочного уголка» можно рассмотреть растения вблизи и найти идеи для своего дома.', 'Monstera mehmonxonada, kroton esa deraza yonida qanday ko‘rinadi? «Gullar go‘shasi»ning qisqa videolarida o‘simliklarni yaqindan ko‘rib, uyingiz uchun g‘oyalar topasiz.')}</p>
    ${external(instagram, bi('Смотреть видео в Instagram', 'Instagramda videolarni ko‘rish'))}</article></div>
    <div class="reels" role="region" aria-label="${bi('Видео растений', 'O‘simliklar videolari')}" tabindex="0">${[
      ['monstera', 'Монстера', 'Monstera'],
      ['croton', 'Кротон', 'Kroton'],
      ['metallica', 'Сансевиерия', 'Sansevieriya'],
    ]
      .map(
        ([key, ru, uz]) =>
          `<figure><video controls muted loop playsinline preload="none" poster="${base}/assets/store/${key}.webp" src="${base}/assets/store/${key}.mp4" aria-label="${bi(ru, uz)}"></video><figcaption>${bi(ru, uz)}</figcaption></figure>`,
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
          `<article>${key === 'toy' ? `<img loading="lazy" src="${base}/assets/catalog/plant-064.webp" alt="${bi(ru, uz)}">` : photo(key, bi(ru, uz))}<div><h3>${bi(ru, uz)}</h3><p>${bi(desc, descUz)}</p><strong>${fmt(cost)}</strong>${external(draft(`Здравствуйте! Подскажите, есть ли в наличии ${ru}?`, `Assalomu alaykum! ${uz} bormi?`), bi('Уточнить наличие', 'Mavjudligini so‘rash'))}</div></article>`,
      )
      .join('')}
  </section>`;
}
export function proposal() {
  return `<section class="section wrap proposal" id="proposal"><div>
    <h2>${bi('Коммерческое<br><em>предложение.</em>', 'Tijorat<br><em>taklifi.</em>')}</h2>
    <p>${bi('Выберите помещение и услуги. Мы подготовим текст запроса для Раны. В Telegram вы сможете дополнить его, приложить фотографии и отправить, когда будете готовы.', 'Xona va xizmat turini tanlang. Rana uchun so‘rov matnini tayyorlaymiz. Telegramda matnni tahrirlab, suratlarni qo‘shishingiz va tayyor bo‘lganda yuborishingiz mumkin.')}</p>
    <div class="actions"><a class="text-link" href="${base}/assets/store/offer-${language}.pdf" download>${icon('download')}${bi('Скачать предложение в PDF', 'Taklifni PDF shaklida yuklab olish')}</a>
    ${external(channel, bi('Открыть канал магазина', 'Do‘kon kanalini ochish'))}</div></div>
    <form class="enquiry-form" id="project-form">
    <label>${bi('Где нужны растения?', 'Qayerga o‘simlik kerak?')}<select name="place">
    ${[
      ['Офис', 'Ofis'],
      ['Кафе или ресторан', 'Kafe yoki restoran'],
      ['Салон или студия', 'Salon yoki studiya'],
      ['Дом или квартира', 'Uy yoki kvartira'],
      ['Другое помещение', 'Boshqa xona'],
    ]
      .map((pair) => `<option>${bi(...pair)}</option>`)
      .join('')}</select></label>
    <label>${bi('Что вас интересует?', 'Qaysi xizmat kerak?')}<select name="service">
    ${[
      ['Озеленение под ключ', 'To‘liq ko‘kalamzorlashtirish'],
      ['Регулярный уход', 'Muntazam parvarish'],
      ['Озеленение и уход', 'Ko‘kalamzorlashtirish va parvarish'],
    ]
      .map((pair) => `<option>${bi(...pair)}</option>`)
      .join('')}</select></label>
    <label>${bi('Детали проекта', 'Loyiha tafsilotlari')}<textarea name="details" maxlength="400" rows="2" placeholder="${bi('Площадь, освещение, бюджет или сроки', 'Maydon, yorug‘lik, budjet yoki muddat')}"></textarea></label>
    <details class="request-text"><summary>${bi('Посмотреть текст запроса', 'So‘rov matnini ko‘rish')}</summary><p></p></details>
    <a class="button" id="request-quote" target="_blank" rel="noopener noreferrer">${bi('Запросить КП в Telegram', 'Telegramda taklif so‘rash')}${icon('telegram')}</a>
    <small>${bi('Откроется черновик в личном чате с Раной.', 'Rana bilan shaxsiy chatda xabar qoralamasi ochiladi.')}</small>
    </form></section>`;
}
export function initProposal() {
  const form = document.querySelector('#project-form');
  const box = form.querySelector('.request-text p');
  const link = form.querySelector('#request-quote');
  function prepare() {
    const f = new FormData(form);
    const details = f.get('details').trim();
    const msg =
      bi(
        'Здравствуйте, Рана! Прошу подготовить коммерческое предложение.',
        'Assalomu alaykum, Rana! Tijorat taklifini tayyorlab berishingizni so‘rayman.',
      ) +
      '\n' +
      bi('Помещение: ', 'Joy: ') +
      f.get('place') +
      '\n' +
      bi('Услуга: ', 'Xizmat: ') +
      f.get('service') +
      (details ? '\n' + bi('Детали: ', 'Tafsilotlar: ') + details : '') +
      '\n' +
      bi(
        'Подскажите, пожалуйста, какие фото и размеры нужны для расчёта стоимости и сроков?',
        'Narx va muddatni hisoblash uchun qanday suratlar va o‘lchamlar kerak?',
      );
    box.textContent = msg;
    link.href = 'https://t.me/RM_3112?text=' + encodeURIComponent(msg);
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
}
