import { base, bi, icon } from './shop-ui.js?v=16';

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
    layoutSize: [1050, 1400],
    photoSize: [529, 654],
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
    layoutSize: [1448, 1086],
    photoSize: [332, 473],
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
    layoutSize: [1086, 1448],
    photoSize: [810, 1080],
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
    layoutSize: [1086, 1448],
    photoSize: [371, 495],
    plant: bi('Эпипремнум', 'Epipremnum'),
    copy: bi(
      'У заказчика уже были растения. Мы предложили сохранить их, при необходимости пересадить и добавить на стойки ещё 12 растений в небольших горшках.',
      'Buyurtmachining o‘z o‘simliklari bor edi. Ularni saqlab qolishni, kerak bo‘lsa boshqa tuvakka ko‘chirishni va tokchalarga kichik tuvaklarda yana 12 ta o‘simlik qo‘shishni taklif qildik.',
    ),
  },
];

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
        <a class="text-link" href="#proposal">${bi('Запросить расчёт для своего проекта', 'Loyiham uchun hisob-kitob so‘rash')}${icon('down')}</a>
      </div>
      <div class="case-photos">
        ${zones
          .map(
            (z, i) => `<div class="case-pair" ${i ? 'hidden' : ''}>
          <figure><img src="${z.layout}" width="${z.layoutSize[0]}" height="${z.layoutSize[1]}" loading="lazy" alt="${z.alt}"><figcaption>${bi('ИИ-визуализация', 'Sun’iy intellekt vizualizatsiyasi')}</figcaption></figure>
          <figure><img src="${detail(z.photo)}" width="${z.photoSize[0]}" height="${z.photoSize[1]}" loading="lazy" alt="${z.plant}"><figcaption>${z.plant} · ${bi('фото', 'surat')}</figcaption></figure>
        </div>`,
          )
          .join('')}
      </div>
    </div>
  </section>`;
}

export function initOfficeProject() {
  const plan = document.querySelector('#project');
  const buttons = plan.querySelectorAll('.case-options button');
  const pairs = plan.querySelectorAll('.case-pair');
  const description = plan.querySelector('.case-switch p');
  buttons.forEach((button, i) => {
    button.addEventListener('click', () => {
      buttons.forEach((tab) => tab.setAttribute('aria-pressed', String(tab === button)));
      pairs.forEach((pair, j) => {
        pair.hidden = i !== j;
      });
      description.textContent = zones[i].copy;
    });
  });
}
