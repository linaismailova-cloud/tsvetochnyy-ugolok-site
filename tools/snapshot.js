// Run only at build time, in a clean browser context with network access blocked.
// Keep real, visible shop content in the initial response even if a module fails.
async () => {
  const app = document.querySelector('#app');
  const $ = (selector) => app.querySelector(selector);
  const all = (selector) => [...app.querySelectorAll(selector)];
  const uz = document.documentElement.lang === 'uz';
  const text = (ru, uzbek) => uz ? uzbek : ru;
  const make = (tag, cls, label) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (label) node.textContent = label;
    return node;
  };
  function link(href, label, cls = 'text-link') {
    const node = make('a', cls, label);
    node.setAttribute('href', href);
    return node;
  }
  function asLink(button, target) {
    const a = link(target, '', button.className);
    a.append(...button.childNodes);
    button.replaceWith(a);
  }

  const telegram = $('footer .social-links a').getAttribute('href');
  const instagram = $('footer .social-links a:nth-child(2)').getAttribute('href');
  const contact = $('.header-contact').getAttribute('href').split('?')[0];
  const telephone = $('footer a[href^="tel:"]').getAttribute('href').slice(4);
  const chat = (message) => contact + '?text=' + encodeURIComponent(message);

  // Mobile navigation works with native HTML as well as with the JS menu.
  const menu = $('#mobile-menu');
  const toggle = $('.menu-button');
  const details = make('details', 'static-menu');
  const summary = make('summary', 'menu-button');
  summary.setAttribute('aria-label', toggle.getAttribute('aria-label'));
  summary.append(...toggle.childNodes);
  toggle.replaceWith(details);
  details.append(summary, menu);

  // The rendered application chooses a fresh gallery once per visitor session.
  // Never publish one session's random draws, draft text or saved products.
  const reviews = $('#reviews');
  reviews.querySelector('[role="group"]').remove();
  reviews.querySelector('.customer-story-grid').remove();
  for (const b of all('[data-cert]')) {
    if (b.id === 'cert-widget') b.remove();
    else asLink(b, chat(text('Здравствуйте! Интересует подарочный сертификат.', 'Assalomu alaykum! Sovg‘a sertifikati haqida ma’lumot olmoqchiman.')));
  }
  for (const b of all('.featured-pot')) asLink(b, '#offer-' + b.dataset.pot);
  $('#favorites-button').replaceWith(make('span', 'static-favorite-slot'));
  // The guide stays readable and links to the listed examples without a client script.
  for (const control of all('.guide-interactive, .guide-example input')) control.remove();
  for (const label of all('.guide-example label')) label.replaceWith(make('strong', '', label.textContent));
  for (const a of all('.guide-choice')) a.removeAttribute('aria-haspopup');
  const picker = $('.picker form');
  if (picker) picker.replaceWith(link(picker.getAttribute('action'), picker.querySelector('button').textContent.trim(), 'button button-gold'));
  $('#gift-form')?.replaceWith(link(chat(text('Здравствуйте! Помогите подобрать растение.', 'Assalomu alaykum! O‘simlik tanlashga yordam bering.')), text('Подобрать растение', 'O‘simlik tanlash'), 'button'));
  const proposal = $('#project-form');
  if (proposal) {
    const a = $('#request-quote');
    a.href = chat(text('Здравствуйте! Хочу получить коммерческое предложение по озеленению.', 'Assalomu alaykum! Ko‘kalamzorlashtirish bo‘yicha tijorat taklifini olmoqchiman.'));
    proposal.replaceWith(a);
    asLink($('.office-photo'), $('.office-photo img').getAttribute('src'));
    asLink($('.office-source'), $('#office-review img').getAttribute('src'));
    const articles = [];
    for (const button of all('.case-options button')) {
      button.click();
      const entry = make('details');
      entry.append(make('summary', '', button.textContent), $('.case-switch p').cloneNode(true), $('.case-pair:not([hidden])').cloneNode(true));
      articles.push(entry);
    }
    articles[0].open = true;
    $('.case-gallery').replaceChildren(...articles, $('.case-switch .text-link'));
  }
  for (const d of all('dialog')) d.remove();

  // Expand the actual stock, in published order. No archived offers or guessed prices.
  const grid = $('.catalog-grid');
  let count = 0;
  if (grid) {
    const section = grid.closest('section');
    const next = section.querySelector('.expand-grid');
    while (next && !next.hidden && !next.closest('[hidden]')) {
      const previous = grid.childElementCount;
      next.click();
      if (previous >= grid.childElementCount) throw Error('Catalog did not advance');
    }
    const cards = [...grid.children];
    count = cards.length;
    const more = make('details', 'static-stock');
    more.append(make('summary', 'button', text('Ещё', 'Yana')));
    const list = make('ul');
    more.append(list);
    const heading = section.querySelector('.catalog-heading h2');
    const filters = section.querySelector('#catalog-filters');
    if (filters) {
      const row = make('div', 'catalog-heading');
      row.append(heading);
      filters.replaceWith(row);
    }
    for (const n of section.querySelectorAll('#selection-result,.filter-list,.catalog-controls,.search-toggle,.grid-actions,.catalog-empty,.catalog-budget-note,.pots-count,[data-pot-filter]')) n.remove();
    cards.forEach((card, i) => {
      const title = card.querySelector('h3 a');
      const id = 'offer-' + (title.dataset.pot ?? title.dataset.catalogProduct);
      const image = card.querySelector('img');
      const price = card.querySelector('.source-price');
      const label = title.textContent;
      const anchor = link(title.getAttribute('href').split('#')[0] + '#' + id, label, '');
      anchor.lang = 'ru';
      const original = link(image.getAttribute('src'), text('Фото', 'Surat'));
      if (i < 4) {
        card.id = id;
        title.replaceWith(anchor);
        asLink(card.querySelector('.plant-image-button'), image.getAttribute('src'));
        card.querySelector('.favorite-toggle')?.remove();
        card.querySelector('.plant-price').replaceWith(link(chat(text('Здравствуйте! Меня интересует ', 'Assalomu alaykum! Meni qiziqtirgan mahsulot — ') + label), text('Уточнить у Раны', 'Ranadan so‘rash'), 'plant-price'));
      } else {
        const row = make('li');
        row.id = id;
        row.append(anchor, make('strong', '', price.textContent), original);
        list.append(row);
        card.remove();
      }
    });
    if (count > 4) grid.after(more);
    for (const n of section.querySelectorAll('button')) n.remove();
  }
  for (const a of all('a[href*="item="]')) {
    const url = new URL(a.href);
    const item = url.searchParams.get('item');
    if (item) a.setAttribute('href', url.pathname + url.search + '#offer-' + item);
  }
  // The client-side app supplies dialogs, filters, editable forms and carousel controls.
  if ($('button, form, input, textarea, select')) throw Error('Unbound form control ' + $('button, form, input, textarea, select').outerHTML.slice(0,120));
  if (all('h1').length !== 1 || !$('main') || !$('footer')) throw Error('Missing page content');
  // Catalog and gallery actions close the live menu. Let <details> control it now.
  menu.hidden = false;
  return {body:app.innerHTML.trim().replace(/[ \t]+$/gm, ''), count, telegram, instagram, telephone,
    headline: $('h1').innerText.replace(/\s+/g,' ').trim(),
    photos: all('.guide-choice img').map(img => img.src)};
}
