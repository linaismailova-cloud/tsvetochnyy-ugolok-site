"""Build the bilingual storefront from the same modules customers use.

The default target is the unindexed GitHub project site. The production
variant requires an explicit HTTPS origin and a separate, new directory.
"""
import argparse
import html
import json
import re
import shutil
import tempfile
from pathlib import Path
from urllib.parse import urlsplit, unquote
from xml.etree import ElementTree as ET

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
PAGES = 'https://linaismailova-cloud.github.io'
PREFIX = '/tsvetochnyy-ugolok-site'
STYLES = [('assets/fonts',15), ('styles',16), ('interaction',13), ('buyer',10), ('projects',13), ('favorites',13)]
PAGES_META = {
    'home': ('', 'hero', (
        ('Комнатные растения в Ташкенте — Цветочный уголок',
         'Рана и Тома подберут растения для дома и в подарок, объяснят уход и помогут после покупки. Авторские кашпо и озеленение офисов в Ташкенте.'),
        ('Toshkentda xona o‘simliklari — Gullar go‘shasi',
         'Rana va Toma uyga yoki sovg‘aga o‘simlik tanlashga yordam beradi, parvarishini tushuntiradi. Toshkentda mualliflik tuvaklari va ofislarni ko‘kalamzorlashtirish.'))),
    'plants': ('plants/', 'store/p72', (
        ('Комнатные цветы в Ташкенте — фото и цены | Цветочный уголок',
         'Выберите комнатные цветы для себя или в подарок. В каталоге есть фото, цены и подбор по бюджету. Доставка по Ташкенту и отправка в другие города Узбекистана.'),
        ('Toshkentda xona gullari — suratlar va narxlar | Gullar go‘shasi',
         'Uyga yoki sovg‘aga xona gullarini tanlang. Katalogda suratlar, narxlar va budjetga mos variantlar bor. Toshkent bo‘ylab yetkazib beramiz va O‘zbekistonning boshqa shaharlariga jo‘natamiz.'))),
    'guide': ('plants/guide/', 'store/p39', (
        ('Как выбрать комнатное растение по свету, размеру и уходу | Цветочный уголок',
         'Как оценить освещение, измерить место и выбрать удобный режим полива. Примеры для солнечного подоконника, полки и полутени с фото и ценами.'),
        ('Xona gullarini qanday tanlash mumkin? — Gullar go‘shasi',
         'Yorug‘lik, joy o‘lchami va parvarishga qarab xona gulini tanlang. Quyoshli deraza, tokcha va yarim soya uchun misollar, suratlar va narxlar.'))),
    'pots': ('pots/', 'pots/pot-027-2', (
        ('Горшки для цветов и кашпо на заказ в Ташкенте — Цветочный уголок',
         'Сами делаем авторские горшки для цветов и кашпо. Посмотрите модели с размерами и ценами. Поможем выбрать форму и цвет под ваш интерьер.'),
        ('Toshkentda buyurtma asosida tuvak va kashpolar — Gullar go‘shasi',
         'Tuvak va kashpolarimizni o‘zimiz tayyorlaymiz. Modellar va narxlarni ko‘ring. O‘simlik va xonangizga mos o‘lcham, shakl va rangni birga tanlaymiz.'))),
    'spaces': ('spaces/', 'office-plants', (
        ('Озеленение офисов и уход за растениями в Ташкенте — Цветочный уголок',
         'Подбираем растения и кашпо для офисов и ресторанов, организуем установку и регулярный уход. Посмотрите проект офиса и запросите индивидуальный расчёт.'),
        ('Toshkentda ofislarni ko‘kalamzorlashtirish — Gullar go‘shasi',
         'Ofis va restoranlar uchun o‘simlik va kashpolar tanlaymiz, joylashtiramiz va muntazam parvarish qilamiz. Ofis loyihasini ko‘ring va narxni so‘rang.'))),
}


def page_html(page, lang, root_url, data=None):
    """Render a bare development page for the build, or the complete response."""
    path, picture, meta = PAGES_META[page]
    title, description = meta[lang == 'uz']
    brand = 'Gullar go‘shasi' if lang == 'uz' else 'Цветочный уголок'
    is_preview = root_url == PAGES + PREFIX
    base = urlsplit(root_url).path
    home = root_url + '/'
    url_ru, url_uz = home + path, home + 'uz/' + path
    url = url_uz if lang == 'uz' else url_ru
    robots = 'noindex,nofollow' if is_preview else 'index,follow,max-image-preview:large'
    image = home + 'assets/' + picture + '.webp'
    assert (ROOT / 'assets' / (picture + '.webp')).is_file()
    head = [
        '<meta charset="utf-8">',
        '<meta name="viewport" content="width=device-width, initial-scale=1">',
        f'<title>{html.escape(title)}</title>',
        f'<meta name="description" content="{html.escape(description)}">',
        f'<meta name="robots" content="{robots}">',
        '<meta name="theme-color" content="#103c29">',
        f'<link rel="canonical" href="{url}">',
        *(f'<link rel="alternate" hreflang="{locale}" href="{target}">' for locale, target in
          [('ru',url_ru), ('uz',url_uz), ('x-default',url_ru)]),
        f'<link rel="icon" href="{base}/favicon.svg" type="image/svg+xml">',
        *(f'<meta property="og:{key}" content="{html.escape(value)}">' for key, value in [
          ('type','website'), ('site_name',brand), ('locale',lang + '_UZ'), ('title',title),
          ('description',description), ('url',url), ('image',image)]),
        '<meta name="twitter:card" content="summary_large_image">',
        *(f'<link rel="preload" href="{base}/assets/fonts/{name}-ru-uz.woff2" as="font" type="font/woff2" crossorigin>'
          for name in ['CormorantGaramond-Medium','CormorantGaramond-SemiBoldItalic','Manrope-Regular']),
        *(f'<link rel="stylesheet" href="{base}/{name}.css?v={revision}">' for name, revision in STYLES),
        *(f'<link rel="modulepreload" href="{base}/{name}.js?v={revision}">' for name, revision in
          [('features',16), ('shop-ui',16), ('catalog',17), ('pots',16)]),
        *([f'<link rel="stylesheet" href="{base}/guide.css?v=17">',
           f'<link rel="modulepreload" href="{base}/guide.js?v=18">'] if page == 'guide' else []),
        f'<script type="module" src="{base}/app.js?v=18"></script>',
    ]
    content = ''
    if data:
        content = data['body']
        shop = {'@id':home+'#shop', '@type':'OnlineStore', 'name':'Цветочный уголок',
                'alternateName':'Gullar go‘shasi', 'url':home, 'telephone':data['telephone'],
                'sameAs':[data['telegram'],data['instagram']], 'areaServed':{'@type':'Country','name':'Uzbekistan'}}
        website = {'@id':home+'#website', '@type':'WebSite', 'name':shop['name'], 'alternateName':shop['alternateName'],
                   'url':home, 'publisher':{'@id':shop['@id']}, 'inLanguage':['ru','uz']}
        doc = {'@id':url+'#webpage', '@type':'CollectionPage' if data['count'] else 'WebPage',
               'name':title,'description':description,'url':url,'inLanguage':lang,
               'isPartOf':{'@id':website['@id']},'primaryImageOfPage':{'@type':'ImageObject','url':image}}
        if data['count']:
            doc['mainEntity'] = {'@type':'ItemList','name':title.split(' — ')[0],'numberOfItems':data['count'],
                                 'url':url+('#catalog' if page=='plants' else '#pots')}
        elif page == 'guide':
            doc['mainEntity'] = {'@type':'Article','headline':data['headline'], 'inLanguage':lang,
                                 'image':data['photos'] or [image], 'publisher':{'@id':shop['@id']},
                                 'mainEntityOfPage':{'@id':doc['@id']}}
        elif page == 'spaces':
            doc['mainEntity'] = {'@type':'Service','name':title.split(' — ')[0], 'provider':{'@id':shop['@id']},
                                 'areaServed':{'@type':'City','name':'Tashkent'}, 'url':url}
        else:
            doc['about'] = {'@id':shop['@id']}
        graph = json.dumps({'@context':'https://schema.org','@graph':[shop,website,doc]},ensure_ascii=False)
        head.append('<script type="application/ld+json">'+graph.replace('<',r'\u003c')+'</script>')
    skip = 'Asosiy mazmunga o‘tish' if lang == 'uz' else 'Перейти к содержимому'
    return ('<!doctype html>\n<html lang="'+lang+'">\n<head>\n  '+'\n  '.join(head)+'\n</head>\n'
            f'<body data-page="{page}"><a class="skip-link" href="#main">{skip}</a>\n'
            f'<div id="app" data-static>{content}</div>\n</body>\n</html>\n')


def render(folder, root_url, check=False):
    capture = (ROOT / 'tools/snapshot.js').read_text()
    pending, errors = {}, []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
        for lang in ['ru','uz']:
            for key, (path, _, _) in PAGES_META.items():
                route = ('uz/' if lang == 'uz' else '') + path
                address = root_url + '/' + route
                tab = browser.new_page(viewport={'width':1440,'height':900}, reduced_motion='reduce')
                tab.on('pageerror', lambda error: errors.append(str(error)))
                def intercept(req):
                    url = req.request.url
                    if url == address:
                        return req.fulfill(content_type='text/html; charset=utf-8',body=page_html(key,lang,root_url))
                    if not url.startswith(root_url + '/'):
                        errors.append('Unexpected request ' + url[:80])
                        return req.abort()
                    asset = (folder / unquote(urlsplit(url[len(root_url)+1:]).path)).resolve()
                    if not asset.is_relative_to(folder) or not asset.is_file():
                        errors.append('Missing file ' + str(asset))
                        return req.abort()
                    return req.fulfill(path=asset)
                tab.route('**/*',intercept)
                tab.goto(address, wait_until='load')
                if errors:
                    raise RuntimeError(errors)
                tab.wait_for_selector('#reviews',state='attached',timeout=8000)
                data = tab.evaluate(capture)
                tab.close()
                if errors:
                    raise RuntimeError(errors)
                if key in ['plants','pots'] and data['count'] < 1:
                    raise ValueError(f'No items found on {address}')
                pending[route + 'index.html'] = page_html(key,lang,root_url,data)
                print(lang, key, len(data['body']), data['count'])
        browser.close()
    if check:
        stale = [p for p, content in pending.items()
                 if not (folder/p).is_file() or (folder/p).read_text() != content]
        if stale:
            raise SystemExit('Run python3 tools/build.py to update: ' + ', '.join(stale))
        return list(pending)
    for path, content in pending.items():
        dest = folder / path
        dest.parent.mkdir(exist_ok=True,parents=True)
        dest.write_text(content)
    return list(pending)


def production(origin, output):
    if (not re.fullmatch(r'https://[a-z0-9][a-z0-9.-]*\.[a-z]{2,}',origin)
            or origin == 'https://github.io' or urlsplit(origin).hostname.endswith('.github.io')
            or any(not part or part.startswith('-') or part.endswith('-') or len(part) > 63
                   for part in urlsplit(origin).hostname.split('.'))):
        raise SystemExit('Specify a separate HTTPS domain without a path. GitHub Pages must remain noindex.')
    if output.exists() or output.is_relative_to(ROOT):
        raise SystemExit('Production requires a new output directory outside this repository.')
    output.parent.mkdir(exist_ok=True,parents=True)
    with tempfile.TemporaryDirectory(dir=output.parent) as temp:
        dest = Path(temp).resolve()
        shutil.copytree(ROOT/'assets',dest/'assets')
        for f in [*ROOT.glob('*.css'), *ROOT.glob('*.js'), ROOT/'favicon.svg']:
            (dest/f.name).write_text(f.read_text().replace(PAGES,origin).replace(PREFIX,''))
        files = render(dest,origin)
        sitemap = ET.Element('urlset', xmlns='http://www.sitemaps.org/schemas/sitemap/0.9')
        for path in files:
            ET.SubElement(ET.SubElement(sitemap,'url'),'loc').text = origin+'/'+path.removesuffix('index.html')
        ET.ElementTree(sitemap).write(dest/'sitemap.xml',encoding='utf-8',xml_declaration=True)
        (dest/'robots.txt').write_text(f'User-agent: *\nAllow: /\n\nSitemap: {origin}/sitemap.xml\n')
        dest.rename(output)


if __name__ == '__main__':
    args = argparse.ArgumentParser(description=__doc__)
    args.add_argument('--check', action='store_true', help='Verify preview files without writing them')
    args.add_argument('--origin', help='HTTPS origin of the final production site')
    args.add_argument('--out',type=Path,help='New production directory outside the site repository')
    options = args.parse_args()
    if options.check and (options.origin or options.out):
        args.error('--check verifies only the GitHub Pages files')
    if options.origin and options.out:
        production(options.origin.rstrip('/'),options.out.resolve())
    elif options.origin or options.out:
        args.error('--origin and --out must be used together')
    else:
        render(ROOT,PAGES+PREFIX,options.check)
