import { initPots, potText } from './pots.js?v=5';
import { initCatalog } from './catalog.js?v=5';
import { initReviews } from './reviews.js?v=5';
import {
  t,
  language,
  localize,
  languageSwitcher,
  languagePath,
  updateLanguageLinks,
  saveLanguageDraft,
  restoreLanguageDraft,
} from './i18n.js?v=3';
import {
  bi,
  channel,
  club,
  instagram,
  external,
  icon,
  photo as storePhoto,
  packaging,
  packSelect,
  initDialogs,
  bindCertificate,
} from './shop-ui.js?v=5';
import { certificate, matcher, social, supplies, proposal, initProposal } from './features.js?v=5';
const page = document.body.dataset.page;

const asset = (name) => `/tsvetochnyy-ugolok-site/assets/${name}.webp`;
const photoSizes = {
  hero: [1122, 1402],
  rana: [1100, 1100],
  toma: [1100, 1100],
  'office-meeting': [1448, 1086],
  'catalog/review-4': [600, 800],
};
const defaultRu = 'Здравствуйте! Хочу узнать о растениях и ваших услугах.';
const defaultUz = 'Assalomu alaykum! O‘simliklar va xizmatlaringiz haqida ma’lumot olmoqchiman.';
const uzMessages = new Map([
  [
    'Здравствуйте! Хочу подобрать растения для своего пространства.',
    'Assalomu alaykum! Xonam uchun mos o‘simliklarni tanlamoqchiman.',
  ],
  [
    'Здравствуйте! Хочу выбрать цветущее растение. Покажите, пожалуйста, что сейчас есть.',
    'Assalomu alaykum! Gullaydigan xona o‘simligini tanlamoqchiman. Hozir mavjud variantlarni ko‘rsata olasizmi?',
  ],
  [
    'Здравствуйте! Хочу подобрать крупное растение. Могу прислать фото места и размеры.',
    'Assalomu alaykum! Yirik xona o‘simligini tanlamoqchiman. Joyning surati va o‘lchamlarini yuborishim mumkin.',
  ],
  [
    'Здравствуйте! Помогите, пожалуйста, выбрать растение.',
    'Assalomu alaykum! Iltimos, mos o‘simlikni tanlashga yordam bering.',
  ],
  [
    'Здравствуйте! Интересует регулярный уход за растениями по подписке. Хочу обсудить количество растений, адрес и график визитов.',
    'Assalomu alaykum! O‘simliklarni obuna asosida muntazam parvarish qilish xizmatiga qiziqyapman. O‘simliklar soni, manzil va tashrif jadvalini muhokama qilmoqchiman.',
  ],
  [
    'Здравствуйте! Хочу обсудить озеленение пространства. Могу прислать фото, пожелания и примерный бюджет.',
    'Assalomu alaykum! Xonani o‘simliklar bilan bezatishni muhokama qilmoqchiman. Suratlar, istaklarim va taxminiy budjetni yuborishim mumkin.',
  ],
]);
const messageText = (text = defaultRu, uzText) => bi(text, uzText || uzMessages.get(text) || defaultUz);
const telegram = (text = defaultRu, uzText) =>
  `https://t.me/RM_3112?text=${encodeURIComponent(messageText(text, uzText))}`;
const enquiry = (text, label, cls = 'button') =>
  `<a class="${cls}" href="${telegram(text)}" target="_blank" rel="noopener noreferrer">${label}${icon('arrow')}</a>`;
const route = (url, label, cls = 'button') =>
  `<a href="${url}" class="${cls}">${label}${icon('arrow')}</a>`;
const photo = (name, alt, cls = '', eager = false) =>
  `<img class="${cls}" data-image="${name}" src="${asset(name)}" alt="${alt}" ${photoSizes[name] ? `width="${photoSizes[name][0]}" height="${photoSizes[name][1]}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;

const brand = `<a class="brand" href="/"><span>Цветочный<br>уголок</span><small>ТАШКЕНТ</small></a>`;
const routes = [
  ['home', '/', 'Главная'],
  ['plants', '/plants/', 'Домой и в подарок'],
  ['pots', '/pots/', potText('Горшки и кашпо')],
  ['spaces', '/spaces/', 'Озеленение пространств'],
];
const nav = routes
  .map(([p, url, title]) => `<a href="${url}" ${page === p ? 'aria-current="page"' : ''}>${title}</a>`)
  .join('');
const socials = `<div class="social-links">
  ${external(channel, icon('telegram') + 'Telegram')}
  ${external(instagram, icon('instagram') + 'Instagram')}</div>`;
function header() {
  return `<div class="header-band"><header class="site-header wrap">
  ${brand}<nav class="desktop-nav" aria-label="Основная навигация">${nav}</nav>
  <a class="header-contact" href="${telegram()}" target="_blank" rel="noopener noreferrer">Написать Ране${icon('telegram')}</a>
  ${languageSwitcher()}<button class="menu-button" aria-label="Открыть меню" aria-expanded="false" aria-controls="mobile-menu">${icon('menu')}</button>
  <nav id="mobile-menu" class="mobile-menu" aria-label="Мобильная навигация" hidden>${nav}
    <a href="/plants/#delivery">${bi('Доставка', 'Yetkazib berish')}</a>
    <a href="/plants/#supplies">${bi('Удобрения и аксессуары', 'O‘g‘it va aksessuarlar')}</a>
    <a href="/spaces/#care">Уход по подписке</a>
    <a href="${telegram()}" target="_blank" rel="noopener noreferrer">Написать Ране${icon('telegram')}</a>
    ${socials}
  </nav></header></div>`;
}
function footer() {
  return `<footer class="site-footer"><div class="wrap">
  ${brand}<nav aria-label="Навигация в подвале">${nav}
    <a href="/plants/#delivery">${bi('Доставка', 'Yetkazib berish')}</a>
    <a href="/plants/#supplies">${bi('Удобрения и аксессуары', 'O‘g‘it va aksessuarlar')}</a>
    <a href="/spaces/#care">Уход по подписке</a>
    <button type="button" data-cert>${bi('Сертификаты', 'Sertifikatlar')}</button>
  </nav>
  <div class="footer-contact"><a href="tel:+998909773208">+998 90 977-32-08</a>
  ${socials}${external(club, bi('Сообщество магазина', 'Do‘kon guruhi'))}</div>
</div></footer>`;
}
function contact(
  title = 'Начнём с вашего пространства?',
  text = 'Расскажите, что вам хочется изменить. Рана поможет выбрать растения и ответит на вопросы.',
  msg = 'Здравствуйте! Хочу подобрать растения для своего пространства.',
) {
  return `
<section class="contact-band section-backdrop backdrop-contact dark-surface"><div class="wrap contact-inner"><h2>${title}</h2><p>${text}</p>${enquiry(msg, 'Написать Ране в Telegram', 'button button-gold')}</div></section>
`;
}
function faq(items) {
  return `<div class="faq-list">${items.map(([q, a]) => `<details><summary>${q}${icon('down')}</summary><div class="faq-answer">${a}</div></details>`).join('')}</div>`;
}

function proof() {
  return `<div class="proof wrap">
  <p><span>2 700+</span>${bi('растений продано', 'o‘simlik sotildi')}</p>
  <p><span>30+</span>${bi('проектов реализовано', 'loyiha bajarildi')}</p>
  <p><span>200+</span>${bi('довольных клиентов', 'mamnun mijozlar')}</p></div>`;
}

function team() {
  return `<div class="section-backdrop backdrop-team">
<section class="team-section section wrap" id="team"><div class="team-intro"><h2>Мама и дочь.<br><em>Одно любимое дело.</em></h2><p>Мы — Рана и Тома, дочь и мама. «Цветочный уголок» — наше семейное дело и общая любовь к растениям.</p><p>Помогаем выбрать растение под ваше пространство, объясняем уход и остаёмся на связи после покупки.</p>${route('/plants/#catalog', bi('Выбрать растение', 'O‘simlik tanlash'), 'text-link')}</div><div class="team-portraits"><article><div class="portrait-media">${photo('rana', 'Рана — владелица Цветочного уголка')}</div><h3>Рана</h3><p>Владелица «Цветочного уголка»</p></article><article><div class="portrait-media">${photo('toma', 'Тома — специалист Цветочного уголка, мама Раны')}</div><h3>Тома</h3><p>Специалист «Цветочного уголка»</p></article></div></section>
</div>`;
}

function home() {
  return `<main id="main"><div class="section-backdrop backdrop-hero">
<section class="hero home-hero wrap"><div class="hero-copy"><h1>Растения,<br>с которыми<br><em class="hero-accent">хочется жить.</em></h1><p class="hero-description">Подбираем растения для дома и подарков. Озеленяем пространства и берём заботу о них на себя.</p><div class="hero-actions">${route('/plants/#catalog', 'Выбрать растение', 'button button-gold')}${route('/spaces/', 'Озеленить пространство', 'button button-outline')}</div><p class="hero-small"><span>${bi('Доставка по Ташкенту и в другие города Узбекистана.', 'Toshkent va O‘zbekistonning boshqa shaharlariga yetkazib beramiz.')}</span> <a class="text-link" href="/plants/#delivery">${bi('Условия доставки', 'Yetkazib berish shartlari')}${icon('arrow')}</a></p></div><figure class="hero-media">${photo('hero', 'Крупные растения в светлом домашнем интерьере', '', true)}<figcaption>Идея для вашего интерьера · ИИ-визуализация</figcaption></figure></section>
</div>${proof()}${matcher()}${team()}${social()}<div class="section-backdrop backdrop-services dark-surface">
<section class="service-intro section wrap"><div class="rooms">
   <figure>${photo('office-meeting', 'Вариант размещения крупных растений в переговорной')}<figcaption>Пример размещения · визуализация</figcaption></figure>
   ${storePhoto('home', bi('Зелёный уголок в гостиной', 'Mehmonxonadagi yashil burchak'))}
   ${storePhoto('office', bi('Растения в кабинете', 'Ish xonasidagi o‘simliklar'))}
   ${photo('catalog/review-4', 'Сансевиерия')}
   </div><div class="service-copy"><h2>Ваше пространство<br>может быть зелёным.</h2><p>Офис, ресторан, студия или уютная гостиная. Подберём растения и кашпо под интерьер, освещение и ваш бюджет.</p><div class="service-links"><a href="/spaces/#project"><h3>Озеленение под ключ${icon('arrow')}</h3><p>От подбора растений до готового зелёного пространства.</p></a><a href="/spaces/#care"><h3>Уход по подписке${icon('arrow')}</h3><p>Регулярная забота о растениях, которые у вас уже есть.</p></a></div>${route('/spaces/#proposal', bi('Запросить КП', 'Tijorat taklifini so‘rash'), 'button button-gold')}</div></section>
</div>
<section class="retail-home section-backdrop backdrop-retail" id="for-home"><div class="wrap retail-home-inner"><div class="retail-heading"><h2>Зелёный уголок<br><em>для себя и близких.</em></h2><p>На подоконник, к любимому креслу или в подарок. Найдём растение под ваше место, опыт и бюджет.</p></div><div class="retail-collage">
    ${[
      ['p11', 'Асплениум', 'Asplenium'],
      ['p18', 'Сингониум', 'Singonium'],
      ['p36', 'Бамбук', 'Bambuk'],
      ['p52', 'Антуриум в корзине', 'Savatdagi anturium'],
      ['p84', 'Тилландсия', 'Tillandsiya'],
      ['p21', 'Суккулент в корзине', 'Savatdagi sukkulent'],
    ]
      .map(
        ([img, ru, uz], i) =>
          `<a href="/plants/?mode=${i < 3 ? 'self' : 'gift'}&amp;q=${encodeURIComponent(ru.split(' ')[0])}#catalog" aria-label="${bi(ru, uz)}">${storePhoto(img, bi(ru, uz))}</a>`,
      )
      .join(
        '',
      )}</div><div class="retail-paths"><article class="retail-story retail-self"><div class="retail-story-copy"><h3>Для вашего дома</h3><p>Первое растение или ещё одно любимое? Подберём по освещению и расскажем, как за ним ухаживать.</p><div class="retail-actions">${route('/plants/#catalog', 'Выбрать для дома', 'button')}${route('/plants/#plant-help', 'С чего начать?', 'text-link')}</div></div></article><article class="retail-story retail-gift"><div class="retail-story-copy"><h3>В подарок близким</h3><p>Маме, преподавателю или любимому человеку. Подберём живой подарок под ваш бюджет и опыт получателя.</p>${route('/plants/?mode=gift#catalog', 'Подобрать подарок', 'button button-gold')}</div></article></div></div></section>
<div class="section-backdrop backdrop-steps dark-surface">
<section class="how-home section wrap"><h2>Вы показываете место. <br>Мы подбираем растение. <br>Помогаем с уходом.</h2><ol class="steps-vertical"><li><span>1</span><div><h3>Расскажите о своём пространстве</h3><p>Пришлите фото места, пожелания и примерный бюджет.</p></div></li><li><span>2</span><div><h3>Выберите вместе с нами</h3><p>Предложим растения и кашпо, объясним разницу и согласуем детали.</p></div></li><li><span>3</span><div><h3>Останемся на связи</h3><p>Расскажем об уходе. Для бизнеса можем организовать регулярные выезды.</p></div></li></ol></section>
</div>${contact()}</main>`;
}

function shop() {
  return `<main id="main"><div class="section-backdrop backdrop-hero">
<section class="hero shop-hero wrap"><h1>Зелёный уголок начинается <em>с одного растения.</em></h1><div class="hero-copy"><p class="hero-description">Для своей комнаты, большого интерьера или человека, которого хочется порадовать. Поможем найти ваше растение.</p><div class="hero-actions">
    ${route('#catalog', bi('Смотреть каталог', 'Katalogni ko‘rish'), 'button button-gold')}
    ${route('#delivery', bi('О доставке', 'Yetkazib berish'), 'text-link')}
  </div></div></section>
</div>

<section class="catalog-section wrap section" id="catalog"></section>

  ${supplies()}<div class="section-backdrop backdrop-gift">
<section class="gift-section section wrap" id="gift-builder"><div><h2>${bi('Подберём подарок<br><em>вместе.</em>', 'Sovg‘ani birga<br><em>tanlaymiz.</em>')}</h2><p>Маме, преподавателю, любимому человеку — или просто в знак внимания. Выберите повод, а с растением поможем мы.</p><div class="gift-photo">${storePhoto('p21', bi('Подарочная корзина с суккулентом', 'Sukkulentli sovg‘a savati'))}</div></div><form id="gift-form" class="enquiry-form"><fieldset><legend>Кому выбираете подарок?</legend><div class="option-row">${['Маме', 'Преподавателю', 'Любимому человеку', 'Другому человеку'].map((s, i) => `<label><input type="radio" name="recipient" value="${s}" ${i === 0 ? 'checked' : ''}><span>${s}</span></label>`).join('')}</div></fieldset>${packSelect('gift-pack', 'advice')}<label class="field-label" for="gift-budget">Ваш бюджет, сум <span>необязательно</span></label><input id="gift-budget" name="budget" type="text" inputmode="numeric" placeholder="Например, 250 000" maxlength="20"><label class="field-label" for="gift-note">Что важно учесть? <span>необязательно</span></label><textarea id="gift-note" name="note" rows="3" placeholder="Когда нужен подарок, есть ли у получателя опыт с растениями…" maxlength="600"></textarea><p class="form-note">Подготовим текст обращения. Вы сможете отредактировать и отправить его в Telegram.</p><button type="submit" class="button">Подобрать подарок${icon('arrow')}</button><div class="gift-preview" id="gift-preview" hidden><p class="gift-preview-title" role="status">Ваше обращение готово</p><p id="gift-message"></p><a id="gift-telegram" class="text-link" target="_blank" rel="noopener noreferrer">Открыть Telegram</a></div></form></section>
</div><div class="section-backdrop backdrop-steps dark-surface">
<section class="purchase-section section wrap"><div class="section-heading"><h2>От выбора<br>до вашего дома.</h2><p>Подтвердим растение, состав заказа <br>и итоговую стоимость до оплаты.</p></div><ol class="purchase-steps"><li><span>1</span><h3>Вы выбираете</h3><p>Самостоятельно или вместе с Раной по фотографии вашего пространства.</p></li><li><span>2</span><h3>Мы согласуем</h3><p>Наличие, кашпо, цену и способ доставки. Оплата товара — до отправки.</p></li><li><span>3</span><h3>Вы получаете</h3><p>Растение и рекомендации по уходу. С вопросами можно обратиться к нам.</p></li></ol><div id="delivery" class="delivery-note"><h3>${icon('truck')}${bi('Доставка', 'Yetkazib berish')}</h3><p><strong>По Ташкенту</strong> — через сервисы доставки, за счёт покупателя.</p><p><strong>Другие города Узбекистана</strong> — отправка BTS Post.</p></div></section>
</div>
<section class="faq-section section wrap" id="plant-help"><div><h2>Хорошо знать<br>до покупки.</h2>${external(club, bi('Спросить в сообществе', 'Guruhda so‘rash'))}</div>${faq(
    [
      [
        'Я совсем не разбираюсь в растениях. Поможете выбрать?',
        'Да. Пришлите фото места, расскажите об освещении и бюджете. Рана предложит подходящие варианты и объяснит уход.',
      ],
      [
        'Кашпо входит в стоимость?',
        'Зависит от конкретного предложения. До заказа уточним цену растения, кашпо и подготовки. На фотографии может быть показан вариант оформления.',
      ],
      [
        'Можно ли подарить растение вместо букета?',
        'Да. Подберём размер и сложность ухода под получателя. Готовность комплекта, упаковку и доставку согласуем заранее.',
      ],
      [
        'Что делать, если после покупки возникли вопросы?',
        'Напишите Ране и приложите фотографию растения. Условия гарантии и возможной замены согласуются до покупки.',
      ],
    ],
  )}</section>
${contact('Не уверены,<br>что выбрать?', 'Покажите место или расскажите, кому выбираете подарок. Начнём с простого разговора.', 'Здравствуйте! Помогите, пожалуйста, выбрать растение.')}</main>`;
}

function potsPage() {
  return `<main id="main"><div id="pot-root"></div>${contact('Не уверены,<br>что выбрать?', bi('Пришлите Ране размеры и фото растения. Она поможет выбрать форму и цвет кашпо.', 'Ranaga o‘simlik o‘lchami va suratini yuboring. U kashpo shakli va rangini tanlashda yordam beradi.'))}</main>`;
}
function spaces() {
  return `<main id="main"><div class="section-backdrop backdrop-hero">
<section class="hero spaces-hero wrap"><div class="hero-copy"><h1>Ваш интерьер.<br><em>Живой характер.</em></h1><p class="hero-description">Озеленение офисов, ресторанов и коммерческих пространств в Ташкенте. Подбираем растения под реальные условия и организуем уход.</p><div class="hero-actions">${route('#proposal', bi('Запросить КП', 'Tijorat taklifini so‘rash'), 'button button-gold')}${route('#care', 'Нужен уход за растениями', 'button button-outline')}</div><p class="hero-small">Ресепшен · залы · переговорные<br>Рабочие пространства и зоны ожидания</p></div><figure class="spaces-hero-media">${storePhoto('office', bi('Озеленение кабинета. Фото покупателя', 'Ish xonasi. Xaridor surati'), true)}</figure></section>
</div><div class="section-backdrop backdrop-retail">
<section class="anonymous-project section wrap" id="project"><div class="project-copy"><h2>Зелень становится<br>частью пространства.</h2><p>${bi('Высокое растение у стены, зелёный акцент у окна или пара кашпо у входа. Учитываем свет, оставляем свободными проходы и подбираем размер под комнату.', 'Devor yonida baland o‘simlik, deraza oldida yashil manzara yoki kiraverishda ikkita kashpo. Yorug‘lik va xona o‘lchamini hisobga olib, yo‘laklarni ochiq qoldiramiz.')}</p>
  <p class="media-disclosure">${bi('Фотографии наших покупателей', 'Xaridorlarimizning suratlari')}</p>
  ${route('#process', bi('Как мы работаем', 'Qanday ishlaymiz'), 'text-link')}</div>
  <div class="project-photos">${photo('catalog/review-4', 'Сансевиерия')}${storePhoto('home', bi('Дерево в гостиной', 'Mehmonxonadagi daraxt'))}</div></section>
</div>
<section class="care-section section-backdrop backdrop-care dark-surface" id="care"><div class="wrap care-inner"><figure>${storePhoto('p11', bi('Асплениум Криспи', 'Asplenium Krispi'))}</figure><div><h2>Растения уже есть?<br>Возьмём заботу<br>на себя.</h2><p>Регулярный уход по подписке — для растений, которые вы приобрели у нас или раньше.</p><ul class="care-services"><li>${icon('water')}Полив и контроль грунта</li><li>${icon('leaf')}Очистка листьев</li><li>${icon('scissors')}Подкормка и обрезка</li><li>${icon('sun')}Осмотр и консультации</li></ul><p class="care-detail">Проверяем состояние растений, убираем сухие листья, помогаем сохранить аккуратный вид. Консультируем между плановыми визитами.</p>${enquiry('Здравствуйте! Интересует регулярный уход за растениями по подписке. Хочу обсудить количество растений, адрес и график визитов.', 'Обсудить уход по подписке', 'button button-gold')}<p class="care-terms">График и стоимость согласуем после оценки растений.</p></div></div></section>
<div class="section-backdrop backdrop-team">
<section class="process-section section wrap" id="process"><div class="section-heading"><h2>От идеи<br>до живого пространства.</h2><p>Учитываем свет, кондиционеры, <br>размеры помещения и ваш бюджет.</p></div><ol class="process-grid"><li><span>1</span><h3>Знакомство <br>и осмотр</h3><p>Вы рассказываете о задаче и присылаете фото. При необходимости организуем выезд.</p></li><li><span>2</span><h3>Подбор <br>и предложение</h3><p>Предлагаем растения, кашпо и размещение. Согласуем состав работ и смету.</p></li><li><span>3</span><h3>Подготовка <br>и размещение</h3><p>Готовим растения, при необходимости пересаживаем. Организуем доставку и установку.</p></li><li><span>4</span><h3>Дальнейшая <br>забота</h3><p>Объясняем уход или согласуем регулярное обслуживание командой.</p></li></ol></section>
</div><div class="section-backdrop backdrop-steps dark-surface">
<section class="cost-section section wrap"><h2>Понятный состав.<br>Понятный расчёт.</h2><div class="cost-formats"><article><h3>Озеленение и разовые работы</h3><p>Растения, кашпо, подготовка и согласованные работы на объекте. Стоимость зависит от размеров, количества и условий размещения.</p><ul><li>Подбор растений и оформления</li><li>Пересадка и подготовка при необходимости</li><li>Доставка и установка по согласованию</li></ul></article><article><h3>Регулярный уход</h3><p>Отдельное обслуживание с согласованным графиком. Можно заказать для существующих растений без нового озеленения.</p><ul><li>Плановые визиты специалистов</li><li>Уход с учётом состояния растений</li><li>Консультации между визитами</li></ul></article></div><p class="cost-note">Разовые расходы и ежемесячное обслуживание показываем отдельно. Объём работ, материалы и дополнительные услуги согласуем до начала.</p></section>
</div>${proposal()}
<section class="faq-section section wrap"><h2>Обсудим важное<br>заранее.</h2>${faq([
    [
      'Можно заказать только уход за существующими растениями?',
      'Да. Пришлите фотографии и примерное количество растений. Обсудим состояние, адрес и удобный график обслуживания.',
    ],
    [
      'Сможете подобрать растения для места с небольшим количеством света?',
      'Сначала оценим условия. Растениям нужен подходящий свет, поэтому объясним ограничения и предложим реалистичное размещение.',
    ],
    [
      'Кто организует доставку и установку?',
      'Мы организуем доставку и при необходимости установку. Подъём, перенос крупных растений и остальные работы согласуем отдельно.',
    ],
    [
      'Какие условия гарантии и замены?',
      bi(
        'Условия гарантии и замены согласуем до начала работ.',
        'Kafolat va almashtirish shartlarini ish boshlanishidan avval kelishamiz.',
      ),
    ],
  ])}</section>
${contact('Покажите нам<br>ваше пространство.', 'Достаточно нескольких фотографий и короткого описания задачи. Подскажем, с чего начать.', 'Здравствуйте! Хочу обсудить озеленение пространства. Могу прислать фото, пожелания и примерный бюджет.')}</main>`;
}

const dialog = `<dialog class="product-dialog" id="product-dialog" aria-labelledby="product-title"><button class="dialog-close" aria-label="${bi('Закрыть карточку', 'Yopish')}">${icon('close')}</button><div id="product-details"></div></dialog>`;
document.querySelector('#app').innerHTML =
  header() +
  ({ home, plants: shop, pots: potsPage, spaces }[page] || home)() +
  footer() +
  dialog +
  certificate();
localize();
updateLanguageLinks();
window.addEventListener('hashchange', updateLanguageLinks);
document.querySelectorAll('[data-language]').forEach((link) =>
  link.addEventListener('click', () => {
    updateLanguageLinks();
    saveLanguageDraft();
  }),
);

const menuButton = document.querySelector('.menu-button');
const mobileMenu = document.querySelector('#mobile-menu');
function closeMenu() {
  mobileMenu.hidden = true;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', t('Открыть меню'));
  menuButton.innerHTML = icon('menu');
}
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  mobileMenu.hidden = !open;
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', t(open ? 'Закрыть меню' : 'Открыть меню'));
  menuButton.innerHTML = icon(open ? 'close' : 'menu');
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !mobileMenu.hidden) {
    closeMenu();
    menuButton.focus();
  }
});
document.addEventListener('click', (e) => {
  if (!e.composedPath().includes(document.querySelector('.site-header'))) closeMenu();
});
mobileMenu.addEventListener('click', (e) => {
  if (e.target.closest('a')) closeMenu();
});

bindCertificate();
document.querySelector('.picker form')?.setAttribute('action', languagePath('/plants/#catalog'));
document.querySelectorAll('video').forEach(
  (v) =>
    (v.onplay = () =>
      document.querySelectorAll('video').forEach((o) => {
        if (o !== v) o.pause();
      })),
);
if (page === 'spaces') initProposal();
if (page === 'pots') initPots();
if (page === 'plants' && location.hash === '#pots') {
  location.replace(languagePath('/pots/' + location.search + '#pots'));
}
if (page === 'plants') {
  initCatalog();

  document.querySelector('#gift-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const budget = String(fd.get('budget') || '').trim();
    const note = String(fd.get('note') || '').trim();
    const pack = packaging[fd.get('pack')];
    const text = `Здравствуйте! Хочу подобрать растение в подарок. Получатель: ${fd.get('recipient')}. Оформление: ${pack[0]}.${budget ? ` Бюджет: ${budget} сум.` : ''}${note ? ` Важно: ${note}` : ''} Подскажите варианты и состав комплекта.`;
    const recipientsUz = {
      Маме: 'Onamga',
      Преподавателю: 'Ustozimga',
      'Любимому человеку': 'Sevgan insonimga',
      'Другому человеку': 'Boshqa kishiga',
    };
    const uz = `Assalomu alaykum! Sovg‘a uchun o‘simlik tanlamoqchiman. Kimga: ${recipientsUz[fd.get('recipient')] || 'Yaqin insonimga'}. Bezatish: ${pack[1]}.${budget ? ` Budjet: ${budget} so‘m.` : ''}${note ? ` Qo‘shimcha istaklar (asl matn): ${note}` : ''} Iltimos, variantlar va to‘plam tarkibini aytib bering.`;
    document.querySelector('#gift-message').textContent = messageText(text, uz);
    document.querySelector('#gift-telegram').href = telegram(text, uz);
    const box = document.querySelector('#gift-preview');
    box.hidden = false;
    box.scrollIntoView({ block: 'nearest' });
  });
  document.querySelector('#gift-form').oninput = () =>
    (document.querySelector('#gift-preview').hidden = true);
  restoreLanguageDraft();
}

initReviews();
initDialogs();

if (location.hash === '#gift-intro') location.replace('#catalog');
if (location.hash)
  requestAnimationFrame(() =>
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' }),
  );
