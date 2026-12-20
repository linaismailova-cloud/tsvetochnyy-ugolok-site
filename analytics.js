// Local, per-page events only. Never copy input values, link URLs or DOM text into the queue.
let initialized = false;

function areaFor(node) {
  if (node.closest('#favorites-dialog')) return 'favorites';
  if (node.closest('#project')) return 'project';
  if (node.closest('#product-dialog')) return 'product';
  if (node.closest('#certificate')) return 'certificate';
  if (node.closest('#proposal')) return 'proposal';
  if (node.closest('#care')) return 'care';
  if (node.closest('#gift-form')) return 'selection';
  if (node.closest('.picker')) return 'picker';
  if (node.closest('#supplies')) return 'supplies';
  if (node.closest('#catalog, #pots')) return 'catalog';
  if (node.closest('header')) return 'header';
  if (node.closest('footer')) return 'footer';
  if (node.closest('.hero')) return 'hero';
  return 'page';
}

export function initAnalytics() {
  if (initialized) return;
  const page = document.body.dataset.page;
  if (!['home', 'plants', 'pots', 'spaces', 'guide'].includes(page)) return;
  const queue = (window.dataLayer ??= []);
  if (!Array.isArray(queue)) return;
  initialized = true;
  const language = document.documentElement.lang === 'uz' ? 'uz' : 'ru';

  function record(event, area) {
    queue.push({ event, site_page: page, site_language: language, area });
  }

  record('page_view', 'page');

  // Count a section once, only when it actually enters the viewport.
  if ('IntersectionObserver' in window) {
    const views = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        views.unobserve(target);
        const area = areaFor(target);
        record(area === 'catalog' ? 'view_item_list' : 'form_view', area);
      }
    });
    document
      .querySelectorAll('#plant-grid, #pot-grid, .picker form, #gift-form, #project-form')
      .forEach((el) => views.observe(el));
  }

  for (const dialog of document.querySelectorAll('#product-dialog, #certificate')) {
    const opened = () => {
      if (dialog.open) {
        record(dialog.id === 'certificate' ? 'certificate_open' : 'view_item', areaFor(dialog));
      }
    };
    opened();
    new MutationObserver(opened).observe(dialog, { attributes: true, attributeFilter: ['open'] });
  }

  for (const form of document.querySelectorAll('.picker form, #gift-form, #project-form')) {
    form.addEventListener('input', () => record('form_start', areaFor(form)), { once: true });
  }

  document.addEventListener('submit', ({ target }) => {
    if (target.matches('.picker form')) record('picker_submit', 'picker');
    if (target.matches('#gift-form') && target.querySelector('#gift-preview')?.hidden === false) {
      record('selection_ready', 'selection');
    }
  });

  document.addEventListener('change', ({ target }) => {
    if (target.closest('.catalog-controls, .collection-select')) record('catalog_filter', 'catalog');
    if (target.matches('#certificate select')) record('certificate_select', 'certificate');
  });

  document.addEventListener('click', ({ target }) => {
    const button = target.closest('a, button');
    if (!button) return;
    if (button.matches('.guide-choice')) {
      record('guide_product_click', 'guide');
    } else if (button.matches('.guide-link a')) {
      record('guide_open', 'catalog');
    } else if (button.matches('[data-favorite]')) {
      record(button.getAttribute('aria-pressed') === 'true' ? 'add_to_wishlist' : 'remove_from_wishlist', areaFor(button));
    } else if (button.matches('[data-remove-favorite]')) {
      record('remove_from_wishlist', 'favorites');
    } else if (button.id === 'favorites-button') {
      record('view_wishlist', 'header');
    } else if (button.matches('a[href$="#project"]')) {
      record('project_click', areaFor(button));
    } else if (button.matches('[data-filter], [data-pot-filter], [data-scenario]')) {
      record('catalog_filter', 'catalog');
    } else if (button.matches('[data-apply]')) {
      record('catalog_apply', 'catalog');
    } else if (button.matches('[data-alternative]')) {
      record('catalog_alternative', 'catalog');
    } else if (button.matches('.product-link button')) {
      record('copy_link_click', 'product');
    } else if (button.matches('.expand-grid')) {
      record('catalog_more', 'catalog');
    } else if (button.matches('a[href$="#proposal"]')) {
      record('proposal_click', areaFor(button));
    } else if (button.matches('a[href^="https://t.me/RM_3112"]')) {
      // This indicates intent only. It cannot confirm that a message was sent.
      record('telegram_click', areaFor(button));
    } else if (button.matches('a[href^="https://t.me/"]')) {
      record('community_click', areaFor(button));
    }
  });
}
