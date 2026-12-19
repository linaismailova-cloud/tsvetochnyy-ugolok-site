// Photos and offer details are kept even when the shop removes a listing.
import {listedIds} from './stock.js?v=10';
const records = [
  {
    "id": "shop-p88",
    "name": "Драцена",
    "description": "Драцена. В стоимость входит горшок.",
    "price": 130000,
    "prices": [
      130000
    ],
    "date": "2026-12-17",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p88.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p72",
    "name": "Антуриум Розовый",
    "description": "Антуриум Розовый. В стоимость входит горшок.",
    "price": 260000,
    "prices": [
      260000
    ],
    "date": "2026-12-11",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p72.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "flowering"
    ]
  },
  {
    "id": "shop-p18",
    "name": "Сингониум Пинк в авторском горшке",
    "description": "Сингониум Пинк в авторском горшке.",
    "price": 211000,
    "prices": [
      211000
    ],
    "date": "2026-11-14",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p18.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "planter"
    ]
  },
  {
    "id": "shop-monstera",
    "name": "Монстера, 130 см",
    "description": "Монстера, 130 см. В стоимость входит горшок.",
    "price": 630000,
    "prices": [
      630000
    ],
    "date": "2026-12-17",
    "image": "/tsvetochnyy-ugolok-site/assets/store/monstera.webp",
    "width": 464,
    "height": 824,
    "review": [],
    "tags": [
      "large"
    ]
  },
  {
    "id": "shop-p52",
    "name": "Антуриум Лили в подарочной корзине",
    "description": "Антуриум Лили в подарочной корзине. В стоимость входит горшок.",
    "price": 220000,
    "prices": [
      220000
    ],
    "date": "2026-12-04",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p52.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "flowering",
      "wrapped"
    ]
  },
  {
    "id": "shop-p21",
    "name": "Суккулент в подарочной корзине",
    "description": "Суккулент в подарочной корзине. Корзина с суккулентом без пересадки. С пересадкой — 185 000 сум.",
    "price": 160000,
    "prices": [
      160000
    ],
    "date": "2026-11-16",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p21.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "wrapped"
    ]
  },
  {
    "id": "shop-p84",
    "name": "Тилландсия",
    "description": "Тилландсия. Воздушное растение, которому не нужен грунт.",
    "price": 170000,
    "prices": [
      170000
    ],
    "date": "2026-12-16",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p84.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p83",
    "name": "Радермахера",
    "description": "Радермахера. В стоимость входит горшок.",
    "price": 172000,
    "prices": [
      172000
    ],
    "date": "2026-12-16",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p83.webp",
    "width": 731,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p87",
    "name": "Пальма Рапис",
    "description": "Пальма Рапис. В стоимость входит горшок.",
    "price": 400000,
    "prices": [
      400000
    ],
    "date": "2026-12-17",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p87.webp",
    "width": 533,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-metallica",
    "name": "Сансевиерия Металика, 1 м",
    "description": "Сансевиерия Металика, 1 м. В стоимость входит горшок.",
    "price": 350000,
    "prices": [
      350000
    ],
    "date": "2026-12-17",
    "image": "/tsvetochnyy-ugolok-site/assets/store/metallica.webp",
    "width": 464,
    "height": 824,
    "review": [],
    "tags": [
      "large"
    ]
  },
  {
    "id": "shop-tree",
    "name": "Радермахера, 150 см",
    "description": "Радермахера, 150 см. В стоимость входит горшок.",
    "price": 650000,
    "prices": [
      650000
    ],
    "date": "2026-12-17",
    "image": "/tsvetochnyy-ugolok-site/assets/store/tree.webp",
    "width": 464,
    "height": 824,
    "review": [],
    "tags": [
      "large"
    ]
  },
  {
    "id": "shop-p79",
    "name": "Эпипремнум Нжой",
    "description": "Эпипремнум Нжой. В стоимость входит горшок.",
    "price": 175000,
    "prices": [
      175000
    ],
    "date": "2026-12-14",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p79.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p80",
    "name": "Эпипремнум золотистый",
    "description": "Эпипремнум золотистый. В стоимость входит горшок.",
    "price": 175000,
    "prices": [
      175000
    ],
    "date": "2026-12-14",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p80.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p81",
    "name": "Плющ вариегатный, 1 м",
    "description": "Плющ вариегатный, 1 м.",
    "price": 180000,
    "prices": [
      180000
    ],
    "date": "2026-12-14",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p81.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "large"
    ]
  },
  {
    "id": "shop-p82",
    "name": "Сансевиерия",
    "description": "Сансевиерия. В стоимость входит горшок.",
    "price": 140000,
    "prices": [
      140000
    ],
    "date": "2026-12-14",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p82.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p74",
    "name": "Сциндапсус Сильвер",
    "description": "Сциндапсус Сильвер. В стоимость входит горшок.",
    "price": 175000,
    "prices": [
      175000
    ],
    "date": "2026-12-12",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p74.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p77",
    "name": "Шефлера",
    "description": "Шефлера. В стоимость входит горшок. Ягоды искусственные.",
    "price": 140000,
    "prices": [
      140000
    ],
    "date": "2026-12-12",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p77.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p78",
    "name": "Эпипремнум Марбл Планет",
    "description": "Эпипремнум Марбл Планет. В стоимость входит горшок.",
    "price": 175000,
    "prices": [
      175000
    ],
    "date": "2026-12-12",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p78.webp",
    "width": 745,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-croton",
    "name": "Кротон, 90 см",
    "description": "Кротон, 90 см. В стоимость входит горшок.",
    "price": 420000,
    "prices": [
      420000
    ],
    "date": "2026-12-12",
    "image": "/tsvetochnyy-ugolok-site/assets/store/croton.webp",
    "width": 464,
    "height": 824,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p65",
    "name": "Антуриум Зизу",
    "description": "Антуриум Зизу. В стоимость входит горшок.",
    "price": 280000,
    "prices": [
      280000
    ],
    "date": "2026-12-11",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p65.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "flowering"
    ]
  },
  {
    "id": "shop-p66",
    "name": "Тилландсия в горшке",
    "description": "Тилландсия в горшке. В стоимость входит горшок.",
    "price": 125000,
    "prices": [
      125000
    ],
    "date": "2026-12-11",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p66.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p67",
    "name": "Фиттония с горшком",
    "description": "Фиттония с горшком. В стоимость входит горшок.",
    "price": 100000,
    "prices": [
      100000
    ],
    "date": "2026-12-11",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p67.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p68",
    "name": "Тилландсия в авторском горшке «Cellform»",
    "description": "Тилландсия в авторском горшке «Cellform».",
    "price": 200000,
    "prices": [
      200000
    ],
    "date": "2026-12-11",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p68.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "planter"
    ]
  },
  {
    "id": "shop-p69",
    "name": "Гиацинт на фитиле",
    "description": "Гиацинт на фитиле.",
    "price": 74000,
    "prices": [
      74000
    ],
    "date": "2026-12-11",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p69.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "flowering"
    ]
  },
  {
    "id": "shop-p71",
    "name": "Сциндапсус",
    "description": "Сциндапсус. В стоимость входит горшок.",
    "price": 150000,
    "prices": [
      150000
    ],
    "date": "2026-12-11",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p71.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p73",
    "name": "Антуриум Красный",
    "description": "Антуриум Красный. В стоимость входит горшок.",
    "price": 260000,
    "prices": [
      260000
    ],
    "date": "2026-12-11",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p73.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "flowering"
    ]
  },
  {
    "id": "shop-p75",
    "name": "Аглаонема Сноу Дрим на фитиле",
    "description": "Аглаонема Сноу Дрим на фитиле. В стоимость входит горшок.",
    "price": 174000,
    "prices": [
      174000
    ],
    "date": "2026-12-11",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p75.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p76",
    "name": "Сансевиерия в керамике",
    "description": "Сансевиерия в керамике. В стоимость входит горшок.",
    "price": 160000,
    "prices": [
      160000
    ],
    "date": "2026-12-11",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p76.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p57",
    "name": "Композиция с тилландсией",
    "description": "Композиция с тилландсией. Воздушное растение, которому не нужен грунт.",
    "price": 170000,
    "prices": [
      170000
    ],
    "date": "2026-12-09",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p57.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p59",
    "name": "Хамедорея в керамике",
    "description": "Хамедорея в керамике.",
    "price": 140000,
    "prices": [
      140000
    ],
    "date": "2026-12-09",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p59.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p63",
    "name": "Сансевиерия в керамике",
    "description": "Сансевиерия в керамике.",
    "price": 140000,
    "prices": [
      140000
    ],
    "date": "2026-12-09",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p63.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p55",
    "name": "Суккуленты в керамике, 15 см",
    "description": "Суккуленты в керамике, 15 см.",
    "price": 210000,
    "prices": [
      210000
    ],
    "date": "2026-12-08",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p55.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p56",
    "name": "Бамбук в керамике",
    "description": "Бамбук в керамике.",
    "price": 140000,
    "prices": [
      140000
    ],
    "date": "2026-12-08",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p56.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p61",
    "name": "Аглаонема Ханза",
    "description": "Аглаонема Ханза. В стоимость входит горшок.",
    "price": 230000,
    "prices": [
      230000
    ],
    "date": "2026-12-08",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p61.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p54",
    "name": "Сциндапсус Хиро",
    "description": "Сциндапсус Хиро. В стоимость входит горшок.",
    "price": 130000,
    "prices": [
      130000
    ],
    "date": "2026-12-07",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p54.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p47",
    "name": "Розовый антуриум в подарочной корзине",
    "description": "Розовый антуриум в подарочной корзине. В стоимость входит горшок.",
    "price": 300000,
    "prices": [
      300000
    ],
    "date": "2026-12-04",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p47.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "flowering",
      "wrapped"
    ]
  },
  {
    "id": "shop-p48",
    "name": "Антуриум",
    "description": "Антуриум. В стоимость входит горшок. Без горшка — 100 000 сум.",
    "price": 130000,
    "prices": [
      130000
    ],
    "date": "2026-12-04",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p48.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "flowering"
    ]
  },
  {
    "id": "shop-p51",
    "name": "Антуриум Лили Красный",
    "description": "Антуриум Лили Красный. В стоимость входит горшок.",
    "price": 150000,
    "prices": [
      150000
    ],
    "date": "2026-12-04",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p51.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "flowering"
    ]
  },
  {
    "id": "shop-p45",
    "name": "Кактус с горшком",
    "description": "Кактус с горшком. В стоимость входит горшок.",
    "price": 110000,
    "prices": [
      110000
    ],
    "date": "2026-12-03",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p45.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p44",
    "name": "Композиция",
    "description": "Композиция.",
    "price": 250000,
    "prices": [
      250000
    ],
    "date": "2026-12-02",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p44.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p35",
    "name": "Пахира в авторском горшке",
    "description": "Пахира в авторском горшке.",
    "price": 220000,
    "prices": [
      220000
    ],
    "date": "2026-11-24",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p35.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "planter"
    ]
  },
  {
    "id": "shop-p36",
    "name": "Бамбук в вазе, 1 м",
    "description": "Бамбук в вазе, 1 м. Десять стеблей и ваза.",
    "price": 470000,
    "prices": [
      470000
    ],
    "date": "2026-11-24",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p36.webp",
    "width": 601,
    "height": 800,
    "review": [],
    "tags": [
      "large"
    ]
  },
  {
    "id": "shop-p39",
    "name": "Эхеверия",
    "description": "Эхеверия. В стоимость входит горшок.",
    "price": 70000,
    "prices": [
      70000
    ],
    "date": "2026-11-22",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p39.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p40",
    "name": "Кактус",
    "description": "Кактус. Цена за один кактус.",
    "price": 50000,
    "prices": [
      50000
    ],
    "date": "2026-11-22",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p40.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p41",
    "name": "Кактус",
    "description": "Кактус. Цена за один кактус.",
    "price": 80000,
    "prices": [
      80000
    ],
    "date": "2026-11-22",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p41.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p26",
    "name": "Стрелиция, 150 см",
    "description": "Стрелиция, 150 см. В стоимость входит горшок.",
    "price": 750000,
    "prices": [
      750000
    ],
    "date": "2026-11-18",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p26.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "large"
    ]
  },
  {
    "id": "shop-p27",
    "name": "Сансевиерия Блэк",
    "description": "Сансевиерия Блэк. В стоимость входит горшок.",
    "price": 140000,
    "prices": [
      140000
    ],
    "date": "2026-11-18",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p27.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p28",
    "name": "Гардения, 110 см",
    "description": "Гардения, 110 см. В стоимость входит горшок.",
    "price": 590000,
    "prices": [
      590000
    ],
    "date": "2026-11-18",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p28.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "large",
      "flowering"
    ]
  },
  {
    "id": "shop-p29",
    "name": "Аглаонема",
    "description": "Аглаонема. В стоимость входит горшок.",
    "price": 230000,
    "prices": [
      230000
    ],
    "date": "2026-11-18",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p29.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p30",
    "name": "Радермахера, 60 см",
    "description": "Радермахера, 60 см. В стоимость входит горшок.",
    "price": 172000,
    "prices": [
      172000
    ],
    "date": "2026-11-18",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p30.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p31",
    "name": "Калатея Орната",
    "description": "Калатея Орната. В стоимость входит горшок.",
    "price": 144000,
    "prices": [
      144000
    ],
    "date": "2026-11-18",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p31.webp",
    "width": 601,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p33",
    "name": "Замиокулькас, 50 см",
    "description": "Замиокулькас, 50 см. В стоимость входит горшок.",
    "price": 164000,
    "prices": [
      164000
    ],
    "date": "2026-11-18",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p33.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p34",
    "name": "Аглаонема Вайт",
    "description": "Аглаонема Вайт. В стоимость входит горшок.",
    "price": 230000,
    "prices": [
      230000
    ],
    "date": "2026-11-18",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p34.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p38",
    "name": "Суккулент Перфората",
    "description": "Суккулент Перфората. В стоимость входит горшок.",
    "price": 120000,
    "prices": [
      120000
    ],
    "date": "2026-11-18",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p38.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p20",
    "name": "Нолина",
    "description": "Нолина. В стоимость входит горшок.",
    "price": 120000,
    "prices": [
      120000
    ],
    "date": "2026-11-16",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p20.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p22",
    "name": "Сансевиерия Цилиндрика в авторском горшке «Салир»",
    "description": "Сансевиерия Цилиндрика в авторском горшке «Салир».",
    "price": 158000,
    "prices": [
      158000
    ],
    "date": "2026-11-16",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p22.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "planter"
    ]
  },
  {
    "id": "shop-p23",
    "name": "Сингониум в керамике",
    "description": "Сингониум в керамике.",
    "price": 211000,
    "prices": [
      211000
    ],
    "date": "2026-11-16",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p23.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p24",
    "name": "Женское счастье вариегатное",
    "description": "Женское счастье вариегатное. В стоимость входит горшок.",
    "price": 300000,
    "prices": [
      300000
    ],
    "date": "2026-11-16",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p24.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "flowering"
    ]
  },
  {
    "id": "shop-p19",
    "name": "Сингониум Пинк",
    "description": "Сингониум Пинк. В стоимость входит горшок.",
    "price": 220000,
    "prices": [
      220000
    ],
    "date": "2026-11-14",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p19.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p10",
    "name": "Аглаонема Голден",
    "description": "Аглаонема Голден. В стоимость входит горшок.",
    "price": 230000,
    "prices": [
      230000
    ],
    "date": "2026-11-12",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p10.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p11",
    "name": "Асплениум Криспи",
    "description": "Асплениум Криспи. В стоимость входит горшок.",
    "price": 175000,
    "prices": [
      175000
    ],
    "date": "2026-11-12",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p11.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p12",
    "name": "Двойная сансевиерия Металика, 1 м",
    "description": "Двойная сансевиерия Металика, 1 м. В стоимость входит горшок. Два растения в одном горшке.",
    "price": 750000,
    "prices": [
      750000
    ],
    "date": "2026-11-12",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p12.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "large"
    ]
  },
  {
    "id": "shop-p13",
    "name": "Хойя Сердце",
    "description": "Хойя Сердце. В стоимость входит горшок.",
    "price": 130000,
    "prices": [
      130000
    ],
    "date": "2026-11-12",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p13.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p14",
    "name": "Пахира в керамике",
    "description": "Пахира в керамике.",
    "price": 140000,
    "prices": [
      140000
    ],
    "date": "2026-11-12",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p14.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p16",
    "name": "Аглаонема Крете",
    "description": "Аглаонема Крете. В стоимость входит горшок.",
    "price": 230000,
    "prices": [
      230000
    ],
    "date": "2026-11-12",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p16.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p17",
    "name": "Литопсы",
    "description": "Литопсы.",
    "price": 85000,
    "prices": [
      85000
    ],
    "date": "2026-11-12",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p17.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p4",
    "name": "Бромелия Неорегелия",
    "description": "Бромелия Неорегелия.",
    "price": 90000,
    "prices": [
      90000
    ],
    "date": "2026-11-09",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p4.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "flowering"
    ]
  },
  {
    "id": "shop-p5",
    "name": "Фиттония",
    "description": "Фиттония.",
    "price": 45000,
    "prices": [
      45000
    ],
    "date": "2026-11-09",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p5.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p6",
    "name": "Кактус в керамике, 10 см",
    "description": "Кактус в керамике, 10 см.",
    "price": 90000,
    "prices": [
      90000
    ],
    "date": "2026-11-09",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p6.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p8",
    "name": "Эпипремнум Хэппи Лиф",
    "description": "Эпипремнум Хэппи Лиф. В стоимость входит горшок.",
    "price": 175000,
    "prices": [
      175000
    ],
    "date": "2026-11-09",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p8.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p3",
    "name": "Алоказия Лонгилоба",
    "description": "Алоказия Лонгилоба. В стоимость входит горшок.",
    "price": 90000,
    "prices": [
      90000
    ],
    "date": "2026-11-08",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p3.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p2",
    "name": "Сансевиерия Еллоу",
    "description": "Сансевиерия Еллоу. В стоимость входит горшок.",
    "price": 190000,
    "prices": [
      190000
    ],
    "date": "2026-11-07",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p2.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "shop-p1",
    "name": "Стрелиция",
    "description": "Стрелиция. В стоимость входит горшок.",
    "price": 220000,
    "prices": [
      220000
    ],
    "date": "2026-11-05",
    "image": "/tsvetochnyy-ugolok-site/assets/store/p1.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-001",
    "name": "Антуриум Сильвер Блэш",
    "description": "Антуриум Сильвер Блэш -145.000",
    "price": 145000,
    "prices": [
      145000
    ],
    "date": "2026-08-06",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-001.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "flowering"
    ]
  },
  {
    "id": "plant-002",
    "name": "Тилландсия в Авторском Кашпо «Салир»",
    "description": "Тилландсия  в Авторском Кашпо  «Салир» -140.000 сум \n\n\n- Также Авторский горшок возможно дополнительно заказать",
    "price": 140000,
    "prices": [
      140000
    ],
    "date": "2026-08-06",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-002.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "planter"
    ]
  },
  {
    "id": "plant-003",
    "name": "Филодендрон оранж",
    "description": "Филодендрон оранж - 115.000 с горшком",
    "price": 115000,
    "prices": [
      115000
    ],
    "date": "2026-08-06",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-003.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-004",
    "name": "Женское счастье",
    "description": "Женское счастье -140.000 с горшком",
    "price": 140000,
    "prices": [
      140000
    ],
    "date": "2026-08-06",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-004.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "flowering"
    ]
  },
  {
    "id": "plant-005",
    "name": "Кактус в Авторском Кашпо",
    "description": "Кактус  в Авторском Кашпо   -100.000 сум \n\n\n- Также Авторский горшок возможно дополнительно заказать",
    "price": 100000,
    "prices": [
      100000
    ],
    "date": "2026-08-06",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-005.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "planter"
    ]
  },
  {
    "id": "plant-006",
    "name": "Сансевиерия 1 метр",
    "description": "Сансевиерия 1 метр-350.000 с горшком",
    "price": 350000,
    "prices": [
      350000
    ],
    "date": "2026-08-06",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-006.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "large"
    ]
  },
  {
    "id": "plant-007",
    "name": "Филодендрон Дракон",
    "description": "Филодендрон Дракон -  196.000 с горшком",
    "price": 196000,
    "prices": [
      196000
    ],
    "date": "2026-08-06",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-007.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-008",
    "name": "Сансевиерия Еллоу",
    "description": "Сансевиерия Еллоу - 210.000 с горшком",
    "price": 210000,
    "prices": [
      210000
    ],
    "date": "2026-08-09",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-008.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-009",
    "name": "Эпипремнум Нжой",
    "description": "Эпипремнум Нжой-175.000 с горшком",
    "price": 175000,
    "prices": [
      175000
    ],
    "date": "2026-08-09",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-009.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-010",
    "name": "Алоказия Бамбино",
    "description": "Алоказия Бамбино - 130.000 с горшком",
    "price": 130000,
    "prices": [
      130000
    ],
    "date": "2026-08-09",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-010.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-011",
    "name": "Хойя Вейти триколор",
    "description": "Хойя Вейти триколор -158.000",
    "price": 158000,
    "prices": [
      158000
    ],
    "date": "2026-08-09",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-011.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-012",
    "name": "Кактусы",
    "description": "Кактусы  по 35.000",
    "price": 35000,
    "prices": [
      35000
    ],
    "date": "2026-08-11",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-012.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-013",
    "name": "Кактусы",
    "description": "Кактусы по 55.000 сум",
    "price": 55000,
    "prices": [
      55000
    ],
    "date": "2026-08-11",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-013.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-014",
    "name": "Женское Счастье",
    "description": "Женское Счастье-135.000 с горшком",
    "price": 135000,
    "prices": [
      135000
    ],
    "date": "2026-08-11",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-014.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "flowering"
    ]
  },
  {
    "id": "plant-015",
    "name": "Антуриум Белый",
    "description": "Антуриум Белый -200.000 с горшком",
    "price": 200000,
    "prices": [
      200000
    ],
    "date": "2026-08-11",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-015.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "flowering"
    ]
  },
  {
    "id": "plant-016",
    "name": "Сансевиерия в керамике",
    "description": "Сансевиерия  в керамике-90.000",
    "price": 90000,
    "prices": [
      90000
    ],
    "date": "2026-08-11",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-016.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-017",
    "name": "Сансевиерия",
    "description": "Сансевиерия -200.000 с горшком \n50см высота",
    "price": 200000,
    "prices": [
      200000
    ],
    "date": "2026-08-11",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-017.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-018",
    "name": "Хойя Вейти Триколор",
    "description": "Хойя Вейти Триколор - 158.000",
    "price": 158000,
    "prices": [
      158000
    ],
    "date": "2026-08-11",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-018.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-019",
    "name": "Калатея Орбифолия",
    "description": "Калатея Орбифолия - 115.000 с горшком",
    "price": 115000,
    "prices": [
      115000
    ],
    "date": "2026-08-11",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-019.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-020",
    "name": "Сансевиерии мини",
    "description": "Сансевиерии мини по 90.000",
    "price": 90000,
    "prices": [
      90000
    ],
    "date": "2026-08-11",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-020.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-021",
    "name": "Бамбук в вазе, 50 см, 10 стеблей",
    "description": "бамбук 50см  10штук + ваза 370.000",
    "price": 370000,
    "prices": [
      370000
    ],
    "date": "2026-08-21",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-021.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-022",
    "name": "Хавортия Вар",
    "description": "Хавортия Вар -100.000",
    "price": 100000,
    "prices": [
      100000
    ],
    "date": "2026-08-26",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-022.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-023",
    "name": "Сансевиерия на фитиле",
    "description": "Сансевиерия на фитиле -140.000",
    "price": 140000,
    "prices": [
      140000
    ],
    "date": "2026-08-26",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-023.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-024",
    "name": "Сансевиерия 1 метр высота",
    "description": "Сансевиерия 1 метр высота -350.000 с горшком",
    "price": 350000,
    "prices": [
      350000
    ],
    "date": "2026-08-26",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-024.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "large"
    ]
  },
  {
    "id": "plant-025",
    "name": "Сансевиерия Цилиндрика",
    "description": "Сансевиерия Цилиндрика -140.000 с горшком",
    "price": 140000,
    "prices": [
      140000
    ],
    "date": "2026-08-26",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-025.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-026",
    "name": "Эпипремнум Неон",
    "description": "Эпипремнум Неон -175.000 с горшком",
    "price": 175000,
    "prices": [
      175000
    ],
    "date": "2026-08-26",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-026.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-027",
    "name": "Сансевиерия блэк",
    "description": "Сансевиерия блэк  -200.000 с горшком",
    "price": 200000,
    "prices": [
      200000
    ],
    "date": "2026-08-28",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-027.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-028",
    "name": "Сингониум",
    "description": "Сингониум — 130.000 с горшком",
    "price": 130000,
    "prices": [
      130000
    ],
    "date": "2026-08-28",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-028.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-029",
    "name": "Плющ Варигат.",
    "description": "Плющ Варигат. - 196.000 \n1 метр длинной",
    "price": 196000,
    "prices": [
      196000
    ],
    "date": "2026-08-28",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-029.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "large"
    ]
  },
  {
    "id": "plant-030",
    "name": "Эпипремнум золотистый",
    "description": "Эпипремнум золотистый-175.000 с горшком",
    "price": 175000,
    "prices": [
      175000
    ],
    "date": "2026-08-28",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-030.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-031",
    "name": "Драцена Голди",
    "description": "Драцена Голди -150.000 с горшком",
    "price": 150000,
    "prices": [
      150000
    ],
    "date": "2026-08-30",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-031.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-032",
    "name": "Хавортия Вар",
    "description": "Хавортия Вар -120.000 с горшком",
    "price": 120000,
    "prices": [
      120000
    ],
    "date": "2026-08-30",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-032.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-033",
    "name": "Женское Счастье Варигат.",
    "description": "Женское Счастье Варигат. -115.000 с горшком",
    "price": 115000,
    "prices": [
      115000
    ],
    "date": "2026-08-30",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-033.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "flowering"
    ]
  },
  {
    "id": "plant-034",
    "name": "Хойя Вейти в Авторском Кашпо «Лежачий»",
    "description": "Хойя Вейти  в Авторском Кашпо  «Лежачий» -310.000 сум \n\n- Также Авторский горшок возможно дополнительно заказать",
    "price": 310000,
    "prices": [
      310000
    ],
    "date": "2026-08-31",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-034.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "planter"
    ]
  },
  {
    "id": "plant-035",
    "name": "Сциндапсус платинум в керамике",
    "description": "Сциндапсус платинум в керамике -266.000 с горшком",
    "price": 266000,
    "prices": [
      266000
    ],
    "date": "2026-08-31",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-035.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-036",
    "name": "Женское счастье",
    "description": "Женское счастье-145.000 с горшком",
    "price": 145000,
    "prices": [
      145000
    ],
    "date": "2026-09-01",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-036.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "flowering"
    ]
  },
  {
    "id": "plant-037",
    "name": "Сансевиерия Греен",
    "description": "Сансевиерия Греен - 140.000 на фитиле",
    "price": 140000,
    "prices": [
      140000
    ],
    "date": "2026-09-07",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-037.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-038",
    "name": "Фикус пышный триколор",
    "description": "Фикус пышный триколор - 155.000 с горшком",
    "price": 155000,
    "prices": [
      155000
    ],
    "date": "2026-09-08",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-038.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-039",
    "name": "Женское Счастье в Авторском Кашпо «Дракон»",
    "description": "Женское Счастье в Авторском Кашпо  «Дракон» -192.000 сум \n\n- Также Авторский горшок возможно дополнительно заказать",
    "price": 192000,
    "prices": [
      192000
    ],
    "date": "2026-09-08",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-039.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "planter",
      "flowering"
    ]
  },
  {
    "id": "plant-040",
    "name": "Антуриум Красный",
    "description": "Антуриум Красный -200.000 с горшком",
    "price": 200000,
    "prices": [
      200000
    ],
    "date": "2026-09-10",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-040-20261108.webp",
    "width": 720,
    "height": 1280,
    "review": [],
    "tags": [
      "flowering"
    ]
  },
  {
    "id": "plant-041",
    "name": "Антуриум в Авторском Кашпо «Серда»",
    "description": "Антуриум  в Авторском Кашпо  «Серда » -333.000 сум \n45 высота общая , 15см диаметр \n\n\n- Также Авторский горшок возможно дополнительно заказать",
    "price": 333000,
    "prices": [
      333000
    ],
    "date": "2026-09-10",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-041.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "planter",
      "flowering"
    ]
  },
  {
    "id": "plant-042",
    "name": "Антуриум Белый",
    "description": "Антуриум Белый -130.000 с горшком",
    "price": 130000,
    "prices": [
      130000
    ],
    "date": "2026-09-29",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-042.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "flowering"
    ]
  },
  {
    "id": "plant-043",
    "name": "Антуриум Розовый 55 см высота",
    "description": "Антуриум Розовый 55см высота - 235.000 с горшком",
    "price": 235000,
    "prices": [
      235000
    ],
    "date": "2026-09-29",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-043.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "flowering"
    ]
  },
  {
    "id": "plant-044",
    "name": "Антуриум Лили Роз",
    "description": "Антуриум Лили Роз -260.000 с горшком",
    "price": 260000,
    "prices": [
      260000
    ],
    "date": "2026-09-29",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-044.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "flowering"
    ]
  },
  {
    "id": "plant-045",
    "name": "Суккуленты",
    "description": "Суккуленты-100.000",
    "price": 100000,
    "prices": [
      100000
    ],
    "date": "2026-09-29",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-045.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-046",
    "name": "Антуриум Роз",
    "description": "Антуриум Роз -280.000 с горшком",
    "price": 280000,
    "prices": [
      280000
    ],
    "date": "2026-09-29",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-046.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "flowering"
    ]
  },
  {
    "id": "plant-047",
    "name": "Бромелия Неорегелия",
    "description": "Бромелия Неорегелия - 110.000 \nГоршок+пересадка -35.000",
    "price": 110000,
    "prices": [
      110000,
      35000
    ],
    "date": "2026-09-29",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-047.webp",
    "width": 600,
    "height": 800,
    "review": [
      "multiple_prices_or_variants"
    ],
    "tags": [
      "flowering"
    ]
  },
  {
    "id": "plant-048",
    "name": "Алоэ Вера",
    "description": "Алоэ Вера -120.000 с горшком",
    "price": 120000,
    "prices": [
      120000
    ],
    "date": "2026-09-29",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-048.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-049",
    "name": "Антуриум красный",
    "description": "Антуриум красный - 200.000 с горшком",
    "price": 200000,
    "prices": [
      200000
    ],
    "date": "2026-09-29",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-049.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "flowering"
    ]
  },
  {
    "id": "plant-050",
    "name": "Антуриум Лили Красный",
    "description": "Антуриум Лили Красный -280.000 с горшком",
    "price": 280000,
    "prices": [
      280000
    ],
    "date": "2026-09-29",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-050.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "flowering"
    ]
  },
  {
    "id": "plant-051",
    "name": "Эпипремнум Неон",
    "description": "Эпипремнум Неон - 175.000 сум",
    "price": 175000,
    "prices": [
      175000
    ],
    "date": "2026-09-29",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-051.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-052",
    "name": "Эпипремнум Хэппи Лиф",
    "description": "Эпипремнум Хэппи Лиф -175.000 с горшком",
    "price": 175000,
    "prices": [
      175000
    ],
    "date": "2026-09-29",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-052.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-053",
    "name": "Сциндапсус Сильвер",
    "description": "Сциндапсус Сильвер -175.000 с горшком",
    "price": 175000,
    "prices": [
      175000
    ],
    "date": "2026-09-29",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-053-20261108.webp",
    "width": 720,
    "height": 1280,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-054",
    "name": "Фикус Пумила",
    "description": "Фикус Пумила -60.000",
    "price": 60000,
    "prices": [
      60000
    ],
    "date": "2026-09-29",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-054.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-055",
    "name": "Эпипремнум Энжой",
    "description": "Эпипремнум Энжой -175.000 с горшком",
    "price": 175000,
    "prices": [
      175000
    ],
    "date": "2026-09-29",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-055.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-056",
    "name": "Алоказия Мандалай",
    "description": "Алоказия Мандалай -190.000 с горшком",
    "price": 190000,
    "prices": [
      190000
    ],
    "date": "2026-09-29",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-056.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-057",
    "name": "Кодиеум Кротон",
    "description": "Кодиеум Кротон -630.000 с горшком 1.10см высота",
    "price": 630000,
    "prices": [
      630000
    ],
    "date": "2026-09-29",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-057.webp",
    "width": 600,
    "height": 800,
    "review": [
      "ambiguous_dimensions_in_source"
    ],
    "tags": []
  },
  {
    "id": "plant-058",
    "name": "Кротон",
    "description": "Кротон -630.000 с горшком 1.10см высота",
    "price": 630000,
    "prices": [
      630000
    ],
    "date": "2026-09-29",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-058.webp",
    "width": 600,
    "height": 800,
    "review": [
      "ambiguous_dimensions_in_source"
    ],
    "tags": []
  },
  {
    "id": "plant-059",
    "name": "Пахира",
    "description": "Пахира - 200.000 с горшком",
    "price": 200000,
    "prices": [
      200000
    ],
    "date": "2026-10-01",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-059.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-060",
    "name": "Женское счастье на фитиле",
    "description": "Женское счастье на фитиле -145.000",
    "price": 145000,
    "prices": [
      145000
    ],
    "date": "2026-10-04",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-060-20261108.webp",
    "width": 720,
    "height": 1280,
    "review": [],
    "tags": [
      "flowering"
    ]
  },
  {
    "id": "plant-061",
    "name": "Сансевиерии",
    "description": "Сансевиерии по 140.000 сум",
    "price": 140000,
    "prices": [
      140000
    ],
    "date": "2026-10-04",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-061.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-062",
    "name": "Фикус Бонсай",
    "description": "Фикус Бонсай - 520.000 с горшком",
    "price": 520000,
    "prices": [
      520000
    ],
    "date": "2026-10-04",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-062.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-063",
    "name": "Кактус Маммилярия на фитиле",
    "description": "Кактус Маммилярия на фитиле -78.000",
    "price": 78000,
    "prices": [
      78000
    ],
    "date": "2026-10-04",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-063.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-064",
    "name": "Игрушка на Растения",
    "description": "Игрушка  на Растения - 60.000 сум",
    "price": 60000,
    "prices": [
      60000
    ],
    "date": "2026-10-04",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-064.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-065",
    "name": "Антуриум Розовый с Упаковкой",
    "description": "Антуриум Розовый с Упаковкой -  270.000 с горшком",
    "price": 270000,
    "prices": [
      270000
    ],
    "date": "2026-10-04",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-065.webp",
    "width": 533,
    "height": 800,
    "review": [],
    "tags": [
      "flowering",
      "wrapped"
    ]
  },
  {
    "id": "plant-066",
    "name": "Суккуленты",
    "description": "Суккуленты-125.000 с горшком",
    "price": 125000,
    "prices": [
      125000
    ],
    "date": "2026-10-07",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-066.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-067",
    "name": "Сингониум Пинк",
    "description": "Сингониум Пинк -120.000 с горшком",
    "price": 120000,
    "prices": [
      120000
    ],
    "date": "2026-10-07",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-067.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-068",
    "name": "Кактус в Авторском Кашпо «Колибри»",
    "description": "Кактус  в Авторском Кашпо  «Колибри » - 160.000 сум \n\n\n- Также Авторский горшок возможно дополнительно заказать",
    "price": 160000,
    "prices": [
      160000
    ],
    "date": "2026-10-07",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-068.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "planter"
    ]
  },
  {
    "id": "plant-069",
    "name": "Замиокулькас 45 см высота",
    "description": "Замиокулькас 45 см высота -164.000 с горшком",
    "price": 164000,
    "prices": [
      164000
    ],
    "date": "2026-10-08",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-069.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-070",
    "name": "Монстера Манки в Авторском Кашпо «Puffy»",
    "description": "Монстера Манки в Авторском Кашпо  «Puffy» -225.000 сум \n\n- Также Авторский горшок возможно дополнительно заказать",
    "price": 225000,
    "prices": [
      225000
    ],
    "date": "2026-10-12",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-070-20261108.webp",
    "width": 720,
    "height": 1280,
    "review": [],
    "tags": [
      "planter"
    ]
  },
  {
    "id": "plant-071",
    "name": "Женское Счастье Варигат.",
    "description": "Женское Счастье Варигат. -300.000 с горшком",
    "price": 300000,
    "prices": [
      300000
    ],
    "date": "2026-10-12",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-071.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "flowering"
    ]
  },
  {
    "id": "plant-072",
    "name": "Бонсай",
    "description": "Бонсай -460.000 с горшком \n30 см диаметр ,65см высота",
    "price": 460000,
    "prices": [
      460000
    ],
    "date": "2026-10-18",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-072.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-073",
    "name": "Эпипремнум Марбл Планет",
    "description": "Эпипремнум Марбл Планет -150.000 с горшком",
    "price": 150000,
    "prices": [
      150000
    ],
    "date": "2026-10-18",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-073.webp",
    "width": 745,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-074",
    "name": "Монстера Тайское Созвездие",
    "description": "Монстера Тайское Созвездие-293.000 с горшком \n65см высота",
    "price": 293000,
    "prices": [
      293000
    ],
    "date": "2026-10-18",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-074.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-075",
    "name": "Сингониум Пинк в Авторском Кашпо «Cellform»",
    "description": "Сингониум Пинк  в Авторском Кашпо  «Cellform » -143 .000 сум \n\n\n- Также Авторский горшок возможно дополнительно заказать",
    "price": 143000,
    "prices": [
      143000
    ],
    "date": "2026-10-18",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-075.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "planter"
    ]
  },
  {
    "id": "plant-076",
    "name": "Папоротник Птерис Варигат",
    "description": "Папоротник Птерис Варигат -160.000 с горшком 50см высота",
    "price": 160000,
    "prices": [
      160000
    ],
    "date": "2026-10-18",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-076.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-077",
    "name": "Бамбук в вазе, 1 м, 10 стеблей",
    "description": "бамбук 1метр 10штук + ваза 470.000",
    "price": 470000,
    "prices": [
      470000
    ],
    "date": "2026-10-18",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-077.webp",
    "width": 633,
    "height": 800,
    "review": [],
    "tags": [
      "large"
    ]
  },
  {
    "id": "plant-078",
    "name": "Папоротник Кониограмма",
    "description": "Папоротник Кониограмма -150.000 с горшком",
    "price": 150000,
    "prices": [
      150000
    ],
    "date": "2026-10-18",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-078.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-079",
    "name": "Суккулент Перфората",
    "description": "Суккулент Перфората -110.000 с горшком \n Без горшка 90.000 , 23см высота",
    "price": 110000,
    "prices": [
      110000,
      90000
    ],
    "date": "2026-10-18",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-079.webp",
    "width": 600,
    "height": 800,
    "review": [
      "multiple_prices_or_variants"
    ],
    "tags": []
  },
  {
    "id": "plant-080",
    "name": "Композиция Кактус",
    "description": "Композиция Кактус-90.000",
    "price": 90000,
    "prices": [
      90000
    ],
    "date": "2026-10-18",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-080.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-081",
    "name": "Суккуленты",
    "description": "Суккуленты -100.000",
    "price": 100000,
    "prices": [
      100000
    ],
    "date": "2026-10-18",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-081.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-082",
    "name": "Калатеи ксенанта",
    "description": "Калатеи ксенанта -110.000 с горшком",
    "price": 110000,
    "prices": [
      110000
    ],
    "date": "2026-10-18",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-082.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-083",
    "name": "Фикус Пумила",
    "description": "Фикус Пумила -38.000",
    "price": 38000,
    "prices": [
      38000
    ],
    "date": "2026-10-18",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-083.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-084",
    "name": "Бамбук в керамике",
    "description": "Бамбук в керамике  - 90.000",
    "price": 90000,
    "prices": [
      90000
    ],
    "date": "2026-10-18",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-084.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-085",
    "name": "Драцена Лимон Лайм",
    "description": "Драцена Лимон Лайм -  160.000 с горшком",
    "price": 160000,
    "prices": [
      160000
    ],
    "date": "2026-10-18",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-085.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-086",
    "name": "Финиковая пальма",
    "description": "Финиковая Пальма 1,50 см высота -350.000 с горшком",
    "price": 350000,
    "prices": [
      350000
    ],
    "date": "2026-10-18",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-086-20261108.webp",
    "width": 720,
    "height": 1280,
    "review": [
      "ambiguous_dimensions_in_source"
    ],
    "tags": []
  },
  {
    "id": "plant-087",
    "name": "Алоказия Полли",
    "description": "Алоказия Полли -160.000 с горшком",
    "price": 160000,
    "prices": [
      160000
    ],
    "date": "2026-10-18",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-087.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-088",
    "name": "Алоказия Мандалай",
    "description": "Алоказия Мандалай -180.000 с горшком",
    "price": 180000,
    "prices": [
      180000
    ],
    "date": "2026-10-18",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-088.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-089",
    "name": "Женское Счастье",
    "description": "Женское Счастье- 145.000 с горшком",
    "price": 145000,
    "prices": [
      145000
    ],
    "date": "2026-10-18",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-089.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "flowering"
    ]
  },
  {
    "id": "plant-090",
    "name": "Кордилина фиолетовая",
    "description": "Корделина Фиолет.  1,50см высота -600.000 с горшком",
    "price": 600000,
    "prices": [
      600000
    ],
    "date": "2026-10-18",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-090.webp",
    "width": 600,
    "height": 800,
    "review": [
      "ambiguous_dimensions_in_source"
    ],
    "tags": []
  },
  {
    "id": "plant-091",
    "name": "Хамедорея 1 метр",
    "description": "Хамедорея 1 метр -420.000 с горшком",
    "price": 420000,
    "prices": [
      420000
    ],
    "date": "2026-10-18",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-091-20261108.webp",
    "width": 720,
    "height": 1280,
    "review": [],
    "tags": [
      "large"
    ]
  },
  {
    "id": "plant-092",
    "name": "Асплениум Парвати",
    "description": "Асплениум Парвати -200.000 с горшком",
    "price": 200000,
    "prices": [
      200000
    ],
    "date": "2026-10-19",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-092.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-093",
    "name": "Рускус",
    "description": "Рускус - 100.000\nГоршок+ пересадка -35.000",
    "price": 100000,
    "prices": [
      100000,
      35000
    ],
    "date": "2026-10-19",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-093.webp",
    "width": 600,
    "height": 800,
    "review": [
      "multiple_prices_or_variants"
    ],
    "tags": []
  },
  {
    "id": "plant-094",
    "name": "Монстера Манки",
    "description": "Монстера Манки -135.000 с горшком",
    "price": 135000,
    "prices": [
      135000
    ],
    "date": "2026-10-19",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-094.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-095",
    "name": "Аглаонема Вайт",
    "description": "Аглаонема Вайт -230.000 с горшком",
    "price": 230000,
    "prices": [
      230000
    ],
    "date": "2026-10-19",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-095.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-096",
    "name": "Калатея Стар Лайт",
    "description": "Калатея Стар Лайт -120.000 с горшком",
    "price": 120000,
    "prices": [
      120000
    ],
    "date": "2026-10-19",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-096.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-097",
    "name": "Эпипремнум Неон",
    "description": "Эпипремнум Неон - 175.000 сум",
    "price": 175000,
    "prices": [
      175000
    ],
    "date": "2026-10-19",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-097.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-098",
    "name": "Филодендрон Дракон",
    "description": "Филодендрон Дракон -  190.000 с горшком",
    "price": 190000,
    "prices": [
      190000
    ],
    "date": "2026-10-19",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-098-20261108.webp",
    "width": 720,
    "height": 1280,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-099",
    "name": "Антуриум Лола красный",
    "description": "Антуриум Лола красный-150.000 с горшком",
    "price": 150000,
    "prices": [
      150000
    ],
    "date": "2026-10-19",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-099.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "flowering"
    ]
  },
  {
    "id": "plant-100",
    "name": "Асплениум Нидус вар.",
    "description": "Асплениум Нидус вар.-135.000 с горшком",
    "price": 135000,
    "prices": [
      135000
    ],
    "date": "2026-10-19",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-100.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-101",
    "name": "Кротон на фитиле",
    "description": "Кротон на фитиле-139.000 с горшком",
    "price": 139000,
    "prices": [
      139000
    ],
    "date": "2026-10-19",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-101.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-102",
    "name": "Калатея Ланце на фитиле",
    "description": "Калатея Ланце на фитиле -144.000",
    "price": 144000,
    "prices": [
      144000
    ],
    "date": "2026-10-19",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-102.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-103",
    "name": "Алоказия Регал Шилдс 1 метр высота",
    "description": "Алоказия Регал Шилдс 1 метр высота -300.000 с горшком\n\nВ наличии",
    "price": 300000,
    "prices": [
      300000
    ],
    "date": "2026-10-20",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-103.webp",
    "width": 533,
    "height": 800,
    "review": [],
    "tags": [
      "large"
    ]
  },
  {
    "id": "plant-104",
    "name": "Алоэ",
    "description": "Алоэ - 65.000 с горшком",
    "price": 65000,
    "prices": [
      65000
    ],
    "date": "2026-10-22",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-104.webp",
    "width": 732,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-105",
    "name": "Плющ вар",
    "description": "Плющ вар -100.000 с горшком",
    "price": 100000,
    "prices": [
      100000
    ],
    "date": "2026-10-25",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-105.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-106",
    "name": "Сансевиерия",
    "description": "Сансевиерия -96.000 с горшком",
    "price": 96000,
    "prices": [
      96000
    ],
    "date": "2026-10-25",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-106.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-107",
    "name": "Антуриум с авторскими горшкам",
    "description": "Антуриум с авторскими горшкам -213.000",
    "price": 213000,
    "prices": [
      213000
    ],
    "date": "2026-10-25",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-107.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "flowering"
    ]
  },
  {
    "id": "plant-108",
    "name": "Хавортия с авторским горшком «Сова»",
    "description": "Хавортия с авторским горшком «Сова» - 130.000",
    "price": 130000,
    "prices": [
      130000
    ],
    "date": "2026-10-25",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-108.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-109",
    "name": "Рипсалис",
    "description": "Рипсалис -87.000",
    "price": 87000,
    "prices": [
      87000
    ],
    "date": "2026-10-25",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-109.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-110",
    "name": "Сингониум Пинк в авторском горшке",
    "description": "Сингониум Пинк в авторском горшке -211.000",
    "price": 211000,
    "prices": [
      211000
    ],
    "date": "2026-10-25",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-110.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-111",
    "name": "Эпипремнум золотистый",
    "description": "Эпипремнум золотистый  1,40см -750.000 с горшком",
    "price": 750000,
    "prices": [
      750000
    ],
    "date": "2026-10-25",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-111-20261108.webp",
    "width": 720,
    "height": 1280,
    "review": [
      "ambiguous_dimensions_in_source"
    ],
    "tags": []
  },
  {
    "id": "plant-112",
    "name": "Кактус в авторском горшке",
    "description": "Кактус в авторском горшке -65.000",
    "price": 65000,
    "prices": [
      65000
    ],
    "date": "2026-10-25",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-112.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-113",
    "name": "Кактус в авторском горшке",
    "description": "Кактус в авторском горшке -55.000",
    "price": 55000,
    "prices": [
      55000
    ],
    "date": "2026-10-25",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-113.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-114",
    "name": "Эпипремнум греен",
    "description": "Эпипремнум греен-175.000 с горшком\n35см высота",
    "price": 175000,
    "prices": [
      175000
    ],
    "date": "2026-10-30",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-114.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-115",
    "name": "Сциндапсус херо",
    "description": "Сциндапсус  херо -125.000 с горшком",
    "price": 125000,
    "prices": [
      125000
    ],
    "date": "2026-10-30",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-115.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-116",
    "name": "Сансевиерия Цилиндрика",
    "description": "Сансевиерия Цилиндрика- 140.000 с горшком",
    "price": 140000,
    "prices": [
      140000
    ],
    "date": "2026-10-30",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-116.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-117",
    "name": "Араукария",
    "description": "Араукария -123.000 с горшком \n40см высота",
    "price": 123000,
    "prices": [
      123000
    ],
    "date": "2026-10-30",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-117.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-118",
    "name": "Замиокулькас",
    "description": "Замиокулькас -164.000 с горшком ,50см высота",
    "price": 164000,
    "prices": [
      164000
    ],
    "date": "2026-10-30",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-118.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-119",
    "name": "Сансевиерия",
    "description": "Сансевиерия -140.000 с горшком",
    "price": 140000,
    "prices": [
      140000
    ],
    "date": "2026-10-30",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-119.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-120",
    "name": "Антуриум Розовый",
    "description": "Скидка \n\nАнтуриум Розовый \n\n250.000 было\n188.000 Стало",
    "price": 188000,
    "prices": [
      250000,
      188000
    ],
    "date": "2026-10-30",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-120.webp",
    "width": 600,
    "height": 800,
    "review": [
      "multiple_prices_or_variants"
    ],
    "tags": [
      "flowering"
    ]
  },
  {
    "id": "plant-121",
    "name": "Сингониум Пинк в авторском горшке «Cellform»",
    "description": "Сингониум Пинк в авторском горшке «Cellform»  -142.000 сум",
    "price": 142000,
    "prices": [
      142000
    ],
    "date": "2026-10-31",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-121.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-122",
    "name": "Фикус пумила в авторском горшке «на байке»",
    "description": "Фикус пумила в авторском горшке «на байке» - 150.000",
    "price": 150000,
    "prices": [
      150000
    ],
    "date": "2026-10-31",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-122.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-123",
    "name": "Асплениум Парвати в авторском горшке «Bubble Gum»",
    "description": "Асплениум Парвати в авторском горшке «Bubble Gum» - 240.000 сум",
    "price": 240000,
    "prices": [
      240000
    ],
    "date": "2026-11-02",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-123.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-124",
    "name": "Эпипремнум Марбл Планет в авторском горшке «Bubble Gum»",
    "description": "Эпипремнум  Марбл Планет в авторском горшке «Bubble Gum» - 240.000 сум",
    "price": 240000,
    "prices": [
      240000
    ],
    "date": "2026-11-02",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-124.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-125",
    "name": "Аглаонема Ред",
    "description": "Аглаонема Ред - 230.000 с горшком",
    "price": 230000,
    "prices": [
      230000
    ],
    "date": "2026-11-03",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-125.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-126",
    "name": "Орхидея Мини 40 см высота",
    "description": "Орхидея Мини 40 см высота -135.000",
    "price": 135000,
    "prices": [
      135000
    ],
    "date": "2026-11-03",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-126.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "flowering"
    ]
  },
  {
    "id": "plant-127",
    "name": "Аглаонема",
    "description": "Аглаонема - 230.000 с горшком",
    "price": 230000,
    "prices": [
      230000
    ],
    "date": "2026-11-03",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-127.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-128",
    "name": "Фиттонии",
    "description": "Фиттонии по 45.000",
    "price": 45000,
    "prices": [
      45000
    ],
    "date": "2026-11-03",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-128.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-129",
    "name": "Замиокулькас блэк Равен",
    "description": "Замиокулькас блэк Равен - 230.000 с горшком \n65см высота",
    "price": 230000,
    "prices": [
      230000
    ],
    "date": "2026-11-03",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-129.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-130",
    "name": "Замиокулькас",
    "description": "Замиокулькас -164.000 с горшком",
    "price": 164000,
    "prices": [
      164000
    ],
    "date": "2026-11-03",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-130.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-131",
    "name": "Декабрист",
    "description": "Декабрист - 120.000 с горшком",
    "price": 120000,
    "prices": [
      120000
    ],
    "date": "2026-11-03",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-131.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-132",
    "name": "Гардения пышная",
    "description": "Гардения пышная -130.000 с горшком",
    "price": 130000,
    "prices": [
      130000
    ],
    "date": "2026-11-03",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-132.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "flowering"
    ]
  },
  {
    "id": "plant-133",
    "name": "Молочай Рубра",
    "description": "Молочай Рубра - 100.000 с горшком",
    "price": 100000,
    "prices": [
      100000
    ],
    "date": "2026-11-03",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-133.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-134",
    "name": "Нолина",
    "description": "Нолина - 120.000 с горшком",
    "price": 120000,
    "prices": [
      120000
    ],
    "date": "2026-11-03",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-134.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-135",
    "name": "Алоказия Махарани",
    "description": "Алоказия Махарани -153.000 с горшком",
    "price": 153000,
    "prices": [
      153000
    ],
    "date": "2026-11-03",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-135.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-136",
    "name": "Бамбук водяной тройной",
    "description": "Бамбук водяной тройной -236.000 с вазой",
    "price": 236000,
    "prices": [
      236000
    ],
    "date": "2026-11-03",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-136.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-137",
    "name": "Асплениум Парвати",
    "description": "Асплениум Парвати - 171.000 с горшком",
    "price": 171000,
    "prices": [
      171000
    ],
    "date": "2026-11-03",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-137.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-138",
    "name": "Муррайя",
    "description": "Муррайя - 120.000 с горшком \n(Красные ягодки искусственные)",
    "price": 120000,
    "prices": [
      120000
    ],
    "date": "2026-11-03",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-138.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-139",
    "name": "Асплениум Криспи",
    "description": "Асплениум Криспи -175.000 с горшком",
    "price": 175000,
    "prices": [
      175000
    ],
    "date": "2026-11-03",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-139.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-140",
    "name": "Араукария 150 см высота",
    "description": "Араукария 150см высота -760.000 с горшком",
    "price": 760000,
    "prices": [
      760000
    ],
    "date": "2026-11-03",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-140.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "large"
    ]
  },
  {
    "id": "plant-141",
    "name": "Замиокулькас 150 см",
    "description": "Замиокулькас 150 см - 800.000 с горшком",
    "price": 800000,
    "prices": [
      800000
    ],
    "date": "2026-11-03",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-141.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "large"
    ]
  },
  {
    "id": "plant-142",
    "name": "Драцена Тутуада 1,60 высота",
    "description": "Драцена Тутуада 1,60 высота -750.000 сум с горшком",
    "price": 750000,
    "prices": [
      750000
    ],
    "date": "2026-11-03",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-142-20261108.webp",
    "width": 720,
    "height": 1280,
    "review": [],
    "tags": [
      "large"
    ]
  },
  {
    "id": "plant-143",
    "name": "Драцена Рикки",
    "description": "Драцена Рикки  - 600.000 с горшком",
    "price": 600000,
    "prices": [
      600000
    ],
    "date": "2026-11-03",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-143-20261108.webp",
    "width": 720,
    "height": 1280,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-144",
    "name": "Радермахера 180 см высота",
    "description": "Радермахера 180 см высота - 920.000 с горшком",
    "price": 920000,
    "prices": [
      920000
    ],
    "date": "2026-11-03",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-144-20261108.webp",
    "width": 720,
    "height": 1280,
    "review": [],
    "tags": [
      "large"
    ]
  },
  {
    "id": "plant-145",
    "name": "Пахира",
    "description": "Пахира 1,60 см высота - 968.000 с горшком",
    "price": 968000,
    "prices": [
      968000
    ],
    "date": "2026-12-05",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-145-20261108.webp",
    "width": 720,
    "height": 1280,
    "review": [
      "ambiguous_dimensions_in_source"
    ],
    "tags": [
      "large"
    ]
  },
  {
    "id": "plant-146",
    "name": "Хамедорея 140 см высота",
    "description": "Хамедорея 140см высота - 520.000 с горшком",
    "price": 520000,
    "prices": [
      520000
    ],
    "date": "2026-11-03",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-146-20261108.webp",
    "width": 720,
    "height": 1280,
    "review": [],
    "tags": [
      "large"
    ]
  },
  {
    "id": "plant-147",
    "name": "Аглаонема 130 см",
    "description": "Аглаонема 130см - 680.000 с горшком \nПышная",
    "price": 680000,
    "prices": [
      680000
    ],
    "date": "2026-11-03",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-147-20261108.webp",
    "width": 720,
    "height": 1280,
    "review": [],
    "tags": [
      "large"
    ]
  },
  {
    "id": "plant-148",
    "name": "Стрелиция 140 см пышная",
    "description": "Стрелиция 140см пышная -750.000 с горшком",
    "price": 750000,
    "prices": [
      750000
    ],
    "date": "2026-11-04",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-148-20261108.webp",
    "width": 720,
    "height": 1280,
    "review": [],
    "tags": [
      "large"
    ]
  },
  {
    "id": "plant-149",
    "name": "Гардения 110см",
    "description": "Гардения 110см -590.000 с горшком",
    "price": 590000,
    "prices": [
      590000
    ],
    "date": "2026-11-04",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-149-20261108.webp",
    "width": 720,
    "height": 1280,
    "review": [],
    "tags": [
      "flowering",
      "large"
    ]
  },
  {
    "id": "plant-150",
    "name": "Хамедорея 1 метр",
    "description": "Хамедорея 1 метр -400.000 с горшком",
    "price": 400000,
    "prices": [
      400000
    ],
    "date": "2026-11-04",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-150-20261108.webp",
    "width": 720,
    "height": 1280,
    "review": [],
    "tags": [
      "large"
    ]
  },
  {
    "id": "plant-151",
    "name": "Шефлера 160 см",
    "description": "Шефлера 160см -720.000 с горшком \nОчень пышная",
    "price": 720000,
    "prices": [
      720000
    ],
    "date": "2026-11-04",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-151-20261108.webp",
    "width": 720,
    "height": 1280,
    "review": [],
    "tags": [
      "large"
    ]
  },
  {
    "id": "plant-152",
    "name": "Филодендрон Биркин",
    "description": "Филодендрон Биркин -220.000 с горшком",
    "price": 220000,
    "prices": [
      220000
    ],
    "date": "2026-11-04",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-152.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-153",
    "name": "Бамбук 70 см высота",
    "description": "Бамбук 70см высота -280.000 с горшком",
    "price": 280000,
    "prices": [
      280000
    ],
    "date": "2026-11-04",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-153.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-154",
    "name": "Бамбук в керамике",
    "description": "Бамбук в керамике -140.000",
    "price": 140000,
    "prices": [
      140000
    ],
    "date": "2026-11-04",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-154.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-155",
    "name": "Аглаонема Даймонд",
    "description": "Аглаонема Даймонд-230.000 с горшком",
    "price": 230000,
    "prices": [
      230000
    ],
    "date": "2026-11-04",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-155.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-156",
    "name": "Аглаонема Крете",
    "description": "Аглаонема Крете -230.000 с горшком",
    "price": 230000,
    "prices": [
      230000
    ],
    "date": "2026-11-04",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-156.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-157",
    "name": "Бамбук Котик керамика",
    "description": "Бамбук Котик керамика -140.000",
    "price": 140000,
    "prices": [
      140000
    ],
    "date": "2026-11-04",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-157.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-158",
    "name": "Филодендрон Биркин",
    "description": "Филодендрон Биркин -164.000 с горшком",
    "price": 164000,
    "prices": [
      164000
    ],
    "date": "2026-11-04",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-158.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  },
  {
    "id": "plant-159",
    "name": "Женское Счастье 70 см",
    "description": "Женское Счастье 70см -185.000 с горшком",
    "price": 185000,
    "prices": [
      185000
    ],
    "date": "2026-11-04",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-159.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": [
      "flowering"
    ]
  },
  {
    "id": "plant-160",
    "name": "Эхеверия суккулент мал.",
    "description": "Эхеверия суккулент мал. - 45.000 \n8см высота",
    "price": 45000,
    "prices": [
      45000
    ],
    "date": "2026-11-04",
    "image": "/tsvetochnyy-ugolok-site/assets/catalog/plant-160.webp",
    "width": 600,
    "height": 800,
    "review": [],
    "tags": []
  }
];
const byId = new Map(records.map(product => [product.id, product]));
export const products = listedIds.map(id => byId.get(id)).filter(Boolean);
