import { base, bi, fmt, icon } from './shop-ui.js?v=12';

// Proposal for a three-floor office. The layouts illustrate the plan, while
// the second photo in each pair shows the proposed plant itself.
const room = (image) => base + '/assets/' + image + '.webp';
const detail = (image) => room('store/office-plan/' + image);
const zones = [
  {
    label: bi('Ресепшен', 'Qabulxona'),
    layout: room('office-reception'),
    alt: bi(
      'Сансевиерия у стойки и шеффлера на столешнице',
      'Peshtaxta yonida sansevieriya va ustida shefflera',
    ),
    photo: 'schefflera',
    plant: bi('Шеффлера', 'Shefflera'),
    copy: bi(
      'На стойку у входа мы предложили поставить шеффлеру в авторском горшке. Рядом со стойкой — метровую сансевиерию. Так зелень заметна уже от двери и не закрывает обзор.',
      'Kirishdagi peshtaxta ustiga mualliflik tuvagida shefflera, yoniga esa bir metrli sansevieriya qo‘yishni taklif qildik. O‘simliklar eshikdan ko‘rinadi va peshtaxtadan atrofni ko‘rishga xalaqit bermaydi.',
    ),
  },
  {
    label: bi('Переговорная', 'Muzokara xonasi'),
    layout: room('office-meeting'),
    alt: bi(
      'Высокие растения у стен и небольшие растения на столе переговорной',
      'Muzokara xonasida devor yonidagi baland va stol ustidagi kichik o‘simliklar',
    ),
    photo: 'epipremnum',
    plant: bi('Эпипремнум', 'Epipremnum'),
    copy: bi(
      'В переговорную первого этажа мы подобрали эпипремнум высотой 160 см и пахиру высотой 150 см. На стол предложили поставить две небольшие сансевиерии Ханни, чтобы собеседники видели друг друга.',
      'Birinchi qavatdagi muzokara xonasi uchun 160 sm epipremnum va 150 sm paxira tanladik. Suhbatdoshlar bir-birini bemalol ko‘rishi uchun stolga ikkita kichik Hanni sansevieriyasini taklif qildik.',
    ),
  },
  {
    label: bi('Рабочие места', 'Ish joylari'),
    layout: detail('workspace'),
    alt: bi(
      'Два белых кашпо вдоль стены у рабочих столов',
      'Ish stollari yonidagi devor bo‘ylab ikkita oq kashpo',
    ),
    photo: 'sansevieria',
    plant: bi('Сансевиерия', 'Sansevieriya'),
    copy: bi(
      'В рабочих зонах на втором и третьем этажах мы предложили разместить четыре сансевиерии вдоль стен. Их узкие вертикальные листья позволяют оставить проходы между столами свободными.',
      'Ikkinchi va uchinchi qavatlardagi ish joylarida to‘rtta sansevieriyani devor bo‘ylab joylashtirishni taklif qildik. Tik o‘sadigan ingichka barglar stollar orasida yurishga xalaqit bermaydi.',
    ),
  },
  {
    label: bi('Стойки у окон', 'Deraza yonida'),
    layout: detail('stand'),
    alt: bi(
      'Стойка с растениями разных оттенков у окна',
      'Deraza yonidagi tokchada turli tusdagi o‘simliklar',
    ),
    photo: 'pothos',
    plant: bi('Эпипремнум', 'Epipremnum'),
    copy: bi(
      'У заказчика уже были растения. Мы предложили сохранить их, при необходимости пересадить и добавить на стойки ещё 12 растений в небольших горшках.',
      'Buyurtmachining o‘z o‘simliklari bor edi. Ularni saqlab qolishni, kerak bo‘lsa boshqa tuvakka ko‘chirishni va tokchalarga kichik tuvaklarda yana 12 ta o‘simlik qo‘shishni taklif qildik.',
    ),
  },
];

const purchase = 13505000;
const transplant = 500000;
const visits = [900000, 2000000];
const initial = purchase + transplant;

function estimate() {
  const row = (label, cost) => `<div><dt>${label}</dt><dd>${fmt(cost)}</dd></div>`;
  return `<div class="case-estimate" id="estimate">
    <div>
      <h3>${bi('Пример сметы', 'Smeta namunasi')}</h3>
      <p>${bi('В смету вошли новые растения и пересадка в горшки заказчика. Уход посчитали отдельно для двух графиков визитов.', 'Smetaga yangi o‘simliklar va mavjudlarini mijozning tuvaklariga ko‘chirish kiritilgan. Parvarish narxini ikki xil tashrif jadvali uchun alohida hisobladik.')}</p>
      <dl>
        ${row(bi('Закупка растений', 'O‘simliklar xaridi'), purchase)}
        ${row(bi('Пересадка 12 растений', '12 ta o‘simlikni ko‘chirish'), transplant)}
        ${row(bi('Разовые расходы', 'Bir martalik xarajatlar'), initial)}
      </dl>
    </div>
    <div class="case-month">
      <h3>${bi('Уход за растениями', 'O‘simliklar parvarishi')}</h3>
      <div class="case-options" role="group" aria-label="${bi('График визитов', 'Tashriflar jadvali')}">
        <button type="button" aria-pressed="true">${bi('2 выезда в месяц', 'Oyiga 2 marta')}</button>
        <button type="button" aria-pressed="false">${bi('4 выезда в месяц', 'Oyiga 4 marta')}</button>
      </div>
      <dl aria-live="polite" aria-atomic="true">
        ${row(bi('Уход за месяц', 'Bir oylik parvarish'), visits[0])}
        ${row(bi('Озеленение и первый месяц ухода', 'Ko‘kalamzorlashtirish va birinchi oy parvarishi'), initial + visits[0])}
      </dl>
    </div>
    <p class="case-fine">${bi('Суммы из предложения для этого офиса. Для вашего помещения рассчитаем стоимость по размерам, освещению и подбору растений.', 'Bu narxlar aynan shu ofis uchun tayyorlangan taklifdan olingan. Siz uchun narxni xona o‘lchami, yorug‘ligi va tanlangan o‘simliklarga qarab hisoblaymiz.')}</p>
    <a class="button" href="#proposal">${bi('Рассчитать мой проект', 'Loyiham narxini hisoblash')}${icon('down')}</a>
  </div>`;
}

export function officeProject() {
  return `<section class="section wrap office-plan" id="project">
    <div class="case-intro">
      <h2>${bi('Офис IT-компании.<br><em>Три этажа зелени.</em>', 'IT kompaniyasi ofisi.<br><em>Uch qavatda o‘simliklar.</em>')}</h2>
      <p>${bi('Мы предложили сохранить растения заказчика и добавить 36 растений и композиций. Для стойки у входа выбрали компактную шеффлеру, для переговорной на втором этаже — бамбук высотой 1,8 м.', 'Mijozning mavjud o‘simliklarini saqlab, yana 36 ta o‘simlik va kompozitsiya qo‘shishni taklif qildik. Kirishdagi peshtaxta uchun ixcham shefflera, ikkinchi qavatdagi muzokara xonasi uchun esa 1,8 metrli bambuk tanladik.')}</p>
    </div>
    <div class="case-gallery">
      <div class="case-switch">
        <div class="case-options" role="group" aria-label="${bi('Зоны офиса', 'Ofis hududlari')}">
          ${zones.map((z, i) => `<button type="button" aria-pressed="${i === 0}">${z.label}</button>`).join('')}
        </div>
        <p aria-live="polite">${zones[0].copy}</p>
        <a class="text-link" href="#estimate">${bi('Посмотреть смету', 'Smetani ko‘rish')}${icon('down')}</a>
      </div>
      <div class="case-photos">
        ${zones
          .map(
            (z, i) => `<div class="case-pair" ${i ? 'hidden' : ''}>
          <figure><img src="${z.layout}" loading="lazy" alt="${z.alt}"><figcaption>${bi('ИИ-визуализация', 'Sun’iy intellekt vizualizatsiyasi')}</figcaption></figure>
          <figure><img src="${detail(z.photo)}" loading="lazy" alt="${z.plant}"><figcaption>${z.plant} · ${bi('фото', 'surat')}</figcaption></figure>
        </div>`,
          )
          .join('')}
      </div>
    </div>
    ${estimate()}
  </section>`;
}

export function initOfficeProject() {
  const plan = document.querySelector('#project');
  function bind(selector, select) {
    const buttons = plan.querySelectorAll(selector + ' .case-options button');
    buttons.forEach((b, i) =>
      b.addEventListener('click', () => {
        buttons.forEach((button) => button.setAttribute('aria-pressed', String(button === b)));
        select(i);
      }),
    );
  }
  bind('.case-switch', (i) => {
    plan.querySelectorAll('.case-pair').forEach((el, j) => {
      el.hidden = i !== j;
    });
    plan.querySelector('.case-switch p').textContent = zones[i].copy;
  });
  bind('.case-month', (i) => {
    const [monthly, total] = plan.querySelectorAll('.case-month dd');
    monthly.textContent = fmt(visits[i]);
    total.textContent = fmt(initial + visits[i]);
  });
}
