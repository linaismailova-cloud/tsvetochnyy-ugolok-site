// Both storefronts use the same search vocabulary. Keep original spellings for
// display and for the order. Ignore punctuation, never join neighbouring words.
const latin = 'a b v g d e j z i y k l m n o p r s t u f x ts ch sh sh _ i _ e yu ya'.split(' ');
const uzbek = { ў: 'o', ғ: 'g', қ: 'q', ҳ: 'h' };

function words(text) {
  return (
    String(text ?? '')
      .normalize('NFC')
      .toLowerCase()
      .replace(/ё/g, 'е')
      .replace(/[‘’ʻʼ'`ьъ\u00ad\u0301]/g, '')
      .replace(/[ўғқҳ]/g, (c) => uzbek[c])
      .replace(/[а-я]/g, (c) => latin[c.charCodeAt(0) - 1072])
      .replace(/kh/g, 'x')
      .replace(/zh/g, 'j')
      .replace(/iya/g, 'ia')
      // «Без пересадки» does not imply «без корзины» on the same listing.
      .replace(/\bbez\s+(?=[a-z])/g, 'bez')
      .replace(/\b(bubble|babl)(gum|gam)\b/g, 'bubble gum')
      .replace(/\b(cell|sell?)form\b/g, 'cell form')
      .match(/[\p{L}]+|\d+/gu) ?? []
  );
}

// Group only known equivalents. In particular, keep the colour, model and
// type of arrangement as independent search terms.
const groups = [
  'корзина корзине корзиной корзинку корзинка корзинки корзинке корзинкой корзины корзину корзин savat savati savatcha',
  'подарок подарка подарки подарочная подарочный подарочной подарочном подарочные упаковка упаковке sovg‘a sovg‘aga sovg‘alik o‘ram',
  'горшок вазон горшка горшки горшком горшке горшках горшочек горшочке горшочки tuvak gultuvak',
  'авторский авторская авторские авторское авторском авторских авторским mualliflik',
  'ваза вазы вазе вазой',
  'керамика керамике керамический керамическом sopol',
  'фитиль фитиле фитильный фитильном фитилем pilik pilikli',
  'полив поливе поливом sug‘orish',
  'цветущие цветущий цветущая цветущее цветущих gullaydigan gullaydiganlar',
  'крупные крупный крупная крупное большие большой большая большое yirik katta',
  'начинающих начинающим новичков новичка boshlovchilar',
  'грунт грунта tuproq',
  'метр м',
  'см sm',
  'розовый розовая розовое розовые розовым розового пинк pink pushti',
  'красный красная красное красные красным красного red qizil',
  'зелёный зелёная зелёное зелёные грин греен green yashil',
  'золотистый золотистая золотистые золотой голден golden oltin',
  'чёрный чёрная чёрное чёрные блэк black qora',
  'белый белая белое белые вайт white oq',
  'жёлтый жёлтая еллоу yellow sariq',
  'серый серая серое серые kulrang',
  'хаки xaki',
  'антуриум anthurium anturiyum',
  'суккулент суккуленты суккулентом sukulent succulent',
  'кактус кактусы cactus cacti',
  'сансевиерия сансевиерии сансевьера сансевиерья сансеверия сансевера sanseveriya sansevieria',
  'замиокулькас zamiyokulkas zamioculcas',
  'фикус ficus',
  'сингониум syngonium singoniyum',
  'калатея калатеи calathea',
  'эпипремнум epipremnum',
  'кротон croton',
  'гиацинт hyacinth giasint',
  'бамбук bamboo',
  'драцена драцены dracaena drasena',
  'тилландсия тилландсией тилландсии tillandsia',
  'эхеверия эхеверии echeveria',
  'сциндапсус scindapsus',
  'хамедорея хамедореи hamedoreya chamaedorea',
  'алоказия алоказии alocasia',
  'аглаонема аглаонемы aglaonema',
  'филодендрон philodendron',
  'пахира пахиры pachira',
  'плющ плюща pechak ivy',
  'папоротник qirqquloq',
  'стрелиция стрелиции strelitzia',
  'женское женского женский ayol ayollar',
  'счастье счастья baxt baxti',
  'спатифиллум спатифилум spathiphyllum',
  'монстера монстеры',
  'пальма пальмы',
  'хойя хойи hoya',
  'асплениум asplenium',
  'дракон дракона ajdar ajdarho',
  'сердце сердца yurak',
  'нжой энжой enjoy njoy',
  'манки monkey',
  'варигат вариегатный вариегатное вариегатная variegata',
  'bubble бабл',
  'gum гам',
  'cell селл сел',
  'вортекс vortex',
  'спящая спящей спящий',
];
const aliases = new Map();
for (const group of groups) {
  const names = words(group);
  for (const name of names) aliases.set(name, names[0]);
}
const canonical = (word) => aliases.get(word) ?? word;

function oneEdit(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  if (a.length !== b.length) {
    return a.length > b.length ? a.slice(i + 1) === b.slice(i) : b.slice(i + 1) === a.slice(i);
  }
  return (
    a.slice(i + 1) === b.slice(i + 1) ||
    (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2))
  );
}

const endings = /(?:ami|ax|am|om|ov|a|u|i|e|lar(?:i|da|dagi)?|ida|dagi|idagi|dan|da|li|ga|ni|ning)$/;

// Index once. Each query is resolved against this catalogue's vocabulary,
// then all significant words must occur on the same listing, in any order.
export function createSearch(items, describe, generic = '') {
  const ignored = new Set(words('в во с со на из для и va bilan uchun ' + generic));
  const indexed = new Map();
  const terms = new Set();
  for (const item of items) {
    const keys = new Set(words(describe(item)).map(canonical));
    indexed.set(item.id, keys);
    for (const key of keys) terms.add(key);
  }
  const vocabulary = new Map([...terms].map((key) => [key, key]));
  for (const [word, key] of aliases) if (terms.has(key)) vocabulary.set(word, key);

  function candidates(word, allowPrefix) {
    const root = word.replace(endings, '');
    const exact = vocabulary.get(word) ?? (root.length >= 3 && vocabulary.get(root));
    if (exact) return new Set([exact]);
    if (!allowPrefix || /^\d+$/.test(word)) return new Set();
    const prefix = new Set();
    const corrections = new Set();
    for (const [name, key] of vocabulary) {
      if (name.startsWith(word)) prefix.add(key);
      else if (word.length >= 5 && name.length >= 5 && oneEdit(word, name)) corrections.add(key);
    }
    // Never broaden a normal match or guess between different corrections.
    return !prefix.size && corrections.size === 1 ? corrections : prefix;
  }
  return (query) => {
    const tokens = [...new Set(words(query))].filter((word) => !ignored.has(word));
    const required = tokens.map((word) => candidates(word, tokens.length === 1 || word.length >= 3));
    return (item) =>
      required.every((group) => {
        for (const key of group) if (indexed.get(item.id).has(key)) return true;
        return false;
      });
  };
}
