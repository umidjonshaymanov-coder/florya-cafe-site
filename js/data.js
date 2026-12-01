/* FLORYA CAFE TASHKENT — menu data.
   Source: printed Florya menu, pages 01–20 (Florya_menu_20_enhanced_images.zip).
   Prices are in UZS exactly as printed. Names: uz / ru / en.
   p = single price, or an array of [optionKey, price].
   Option keys: full = 1 portion, half = 0.5 portion, p07 = 0.7 portion, sm / lg = small / large.
   img = file in img/menu/ cut from the original menu photograph (null = no photo in the menu). */
window.FLORYA_INFO = {
  name: 'FLORYA CAFE TASHKENT',
  phone: '+998 90 941 22 27',
  tel: '+998909412227',
  hours: '24/7',
  since: 2011,
  address: { uz: 'Buxoro ko‘chasi 24, Toshkent', ru: 'ул. Бухара 24, Ташкент', en: 'Buxoro ko‘chasi 24, Tashkent' },
  maps: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Florya Cafe, Buxoro ko‘chasi 24, Tashkent, Uzbekistan')
};

window.FLORYA_CATS = [
  { id: 'nonushta', icon: 'egg',     img: 'english-breakfast', hue: 38,  uz: 'Nonushtalar', ru: 'Завтраки', en: 'Breakfast',
    note: { uz: 'Nonushtalar 4:00 dan 12:00 gacha', ru: 'Завтраки с 4:00 до 12:00', en: 'Breakfast served 4:00–12:00' } },
  { id: 'salat',    icon: 'leaf',    img: 'greek-salad',  hue: 120, uz: 'Salatlar', ru: 'Салаты', en: 'Salads' },
  { id: 'gazak',    icon: 'platter', img: 'burrata',      hue: 160, uz: 'Sovuq gazaklar', ru: 'Холодные закуски', en: 'Cold starters' },
  { id: 'shorva',   icon: 'bowl',    img: 'borscht',      hue: 220, uz: 'Sho‘rvalar', ru: 'Первые блюда', en: 'Soups' },
  { id: 'issiq',    icon: 'cloche',  img: 'sach-kavurma', hue: 0,   uz: 'Issiq taomlar', ru: 'Горячие блюда', en: 'Hot dishes' },
  { id: 'steyk',    icon: 'grill',   img: 'steak-platter', hue: 18, uz: 'Steyk va Barbekyu', ru: 'Стейки и барбекю', en: 'Steaks & Barbecue' },
  { id: 'baliq',    icon: 'fish',    img: 'dorado',       hue: 190, uz: 'Baliq taomlari', ru: 'Блюда из рыбы', en: 'Fish dishes' },
  { id: 'burger',   icon: 'burger',  img: 'cheeseburger', hue: 28,  uz: 'Burgerlar', ru: 'Сэндвичи / Бургеры', en: 'Sandwiches / Burgers' },
  { id: 'kolbaska', icon: 'sausage', img: 'sausage-platter', hue: 8, uz: 'Kolbaskalar', ru: 'Колбаски', en: 'Sausages' },
  { id: 'garnir',   icon: 'fries',   img: null,           hue: 48,  uz: 'Garnirlar', ru: 'Гарниры', en: 'Side dishes' },
  { id: 'non',      icon: 'bread',   img: 'khachapuri-adjar', hue: 32, uz: 'Non va pishiriqlar', ru: 'Хлеб и пиде', en: 'Bread & Pide' },
  { id: 'desert',   icon: 'cake',    img: 'cheesecake-mango', hue: 330, uz: 'Desertlar', ru: 'Десерты', en: 'Desserts' },
  { id: 'qahva',    icon: 'coffee',  img: null,           hue: 25,  uz: 'Qahva', ru: 'Кофе', en: 'Coffee' },
  { id: 'choy',     icon: 'tea',     img: null,           hue: 95,  uz: 'Choy', ru: 'Чай', en: 'Tea' },
  { id: 'ichimlik', icon: 'glass',   img: null,           hue: 275, uz: 'Limonad va ichimliklar', ru: 'Лимонады и напитки', en: 'Lemonades & drinks' }
];

window.FLORYA_SUBS = {
  snack:    { uz: 'Sneklar', ru: 'Закуски к напиткам', en: 'Snacks' },
  lemonade: { uz: 'Limonadlar', ru: 'Лимонады', en: 'Lemonades' },
  fresh:    { uz: 'Freshlar', ru: 'Фреш', en: 'Fresh juices' },
  shake:    { uz: 'Sheyklar', ru: 'Шейк', en: 'Shakes' },
  detox:    { uz: 'Detoks', ru: 'Детокс', en: 'Detox' },
  cocktail: { uz: 'Kokteyllar', ru: 'Коктейли', en: 'Cocktails' },
  drinks:   { uz: 'Ichimliklar', ru: 'Напитки', en: 'Drinks' }
};

(function () {
  const I = [];
  const add = (cat, id, img, uz, ru, en, p, extra) => I.push(Object.assign({ cat, id, img, uz, ru, en, p }, extra || {}));
  const two = { uz: '2 dona', ru: '2 шт.', en: '2 pcs' };

  /* Nonushtalar — pages 01, 07, 14 */
  add('nonushta', 'english-breakfast', 'english-breakfast', 'Ingliz nonushtasi', 'Английский завтрак', 'English breakfast', 82000);
  add('nonushta', 'florya-breakfast', 'florya-breakfast', 'Florya nonushtasi', 'Завтрак Флория', 'Florya breakfast', 60000);
  add('nonushta', 'shakshuka', 'shakshuka', 'Sosiskali shakshuka', 'Шакшука с сосисками', 'Shakshuka with sausages', 42000);
  add('nonushta', 'omelet-cheese', 'omelet-cheese', 'Pishloqli omlet', 'Омлет с сыром', 'Omelette with cheese', 33000);
  add('nonushta', 'omelet-mix', 'omelet-mix', 'Miks omlet', 'Омлет Микс', 'Mix omelette', 49000);
  add('nonushta', 'flaky-flatbread', 'flaky-flatbread', 'Qatlama', 'Слоёная лепёшка', 'Flaky flatbread', 40000);
  add('nonushta', 'syrniki', 'syrniki', 'Sirniki', 'Сырники', 'Syrniki (cheesecakes)', 30000);
  add('nonushta', 'blini-nutella', 'blini-nutella', 'Nutellali bliny', 'Блинчики с нутеллой', 'Pancakes with Nutella', 40000, { portion: two });
  add('nonushta', 'blini-meat', 'blini-meat', 'Go‘shtli bliny', 'Блинчик с мясом', 'Pancake with meat', 35000, { portion: two });
  add('nonushta', 'blini-cottage', 'blini-cottage', 'Tvorogli bliny', 'Блинчики с творожным сыром', 'Pancakes with cottage cheese', 26000, { portion: two });
  add('nonushta', 'rice-porridge', 'rice-porridge', 'Guruchli bo‘tqa', 'Рисовая каша', 'Rice porridge', 30000);
  add('nonushta', 'oatmeal', 'oatmeal', 'Suli bo‘tqasi', 'Овсяная каша', 'Oatmeal', 30000);
  add('nonushta', 'menemen-cheese', 'menemen-cheese', 'Pishloqli menemen', 'Менемен с сыром', 'Menemen with cheese', 60000);
  add('nonushta', 'menemen', 'menemen', 'Menemen', 'Менемен', 'Menemen', 56000);

  /* Salatlar — pages 02, 11, 12 */
  add('salat', 'saute', 'saute', 'Sote', 'Соте', 'Sauté', 84000);
  add('salat', 'achichuk', 'achichuk', 'Achchiq-chuchuk', 'Ачичук', 'Achichuk', 61000);
  add('salat', 'tomato-mozzarella', 'tomato-mozzarella', 'Motsarellali pomidor', 'Томаты с моцареллой', 'Tomatoes with mozzarella', 83000);
  add('salat', 'chef-salad', 'chef-salad', 'Oshpaz salati', 'Салат от шефа', 'Chef’s salad', 113000);
  add('salat', 'roastbeef-salad', 'roastbeef-salad', 'Rostbif salati', 'Салат ростбиф', 'Roast beef salad', 150000);
  add('salat', 'steak-salad', 'steak-salad', 'Steyk salati', 'Стейк салат', 'Steak salad', 143000);
  add('salat', 'chuy-salad', 'chuy-salad', '“Chuy” salati', 'Салат Чуй', 'Chuy salad', 83000);
  add('salat', 'smak-salad', 'smak-salad', '“Smak” salati', 'Салат Смак', 'Smak salad', 82000);
  add('salat', 'tuna-salad', 'tuna-salad', 'Tunets salati', 'Салат Туна', 'Tuna salad', 91000);
  add('salat', 'avocado-salad', 'avocado-salad', 'Sabzavotli avokado', 'Авокадо с овощами', 'Avocado with vegetables', 99000);
  add('salat', 'setrika-salad', 'setrika-salad', '“Setrika” salati', 'Сетрика салат', 'Setrika salad', 104000);
  add('salat', 'juicy-chicken', 'juicy-chicken', '“Sersuv tovuq” salati', 'Сочная курица', 'Juicy chicken', 98000);
  add('salat', 'olivye', 'olivye', 'Olivye', 'Оливье', 'Olivier (Russian salad)', 86000);
  add('salat', 'greek-salad', 'greek-salad', 'Grek salati', 'Греческий', 'Greek salad', 85000);
  add('salat', 'japan-salad', 'japan-salad', 'Yaponcha salat', 'По-японски', 'Japanese salad', 91000);
  add('salat', 'caesar', 'caesar', 'Sezar', 'Цезарь', 'Caesar', 86000);
  add('salat', 'crispy-eggplant', 'crispy-eggplant', 'Qarsildoq baqlajon', 'Хрустящие баклажаны', 'Crispy eggplant', 91000);

  /* Sovuq gazaklar — page 10; snacks — pages 04/05 */
  add('gazak', 'herring', 'herring', 'Ruscha seld', 'Селёдка по-русски', 'Herring à la russe', 90000);
  add('gazak', 'fresh-platter', 'fresh-platter', 'Yangi sabzavotlar assortisi', 'Свежее ассорти', 'Fresh vegetable platter', 66000);
  add('gazak', 'pickles-platter', 'pickles-platter', 'Tuzlamalar assortisi', 'Маринованное ассорти', 'Pickles platter', 78000);
  add('gazak', 'burrata', 'burrata', 'Burrata', 'Буррата', 'Burrata', 167000);
  add('gazak', 'chips', null, 'Chips', 'Чипсы', 'Chips', 35000, { sub: 'snack' });
  add('gazak', 'pistachios', null, 'Pista', 'Фисташки', 'Pistachios', 72000, { sub: 'snack' });
  add('gazak', 'almonds', null, 'Bodom', 'Миндаль', 'Almonds', 72000, { sub: 'snack' });
  add('gazak', 'crackers', null, 'Kirieshki (suxariklar)', 'Кириешки', 'Crackers', 25000, { sub: 'snack' });
  add('gazak', 'qurt', null, 'Qurt', 'Курт', 'Qurt (dried yogurt balls)', 30000, { sub: 'snack' });
  add('gazak', 'suluguni', null, 'Sulguni pishlog‘i', 'Сулугуни', 'Suluguni cheese', 37000, { sub: 'snack' });

  /* Sho‘rvalar — page 08 */
  add('shorva', 'chicken-soup', 'chicken-soup', 'Tovuq sho‘rva', 'Куриный суп', 'Chicken soup', [['full', 44000], ['half', 22000]]);
  add('shorva', 'pelmeni', 'pelmeni', 'Chuchvara (pelmen)', 'Пельмени', 'Dumplings', [['full', 52000], ['half', 26000]]);
  add('shorva', 'kharcho', 'kharcho', 'Xarcho sho‘rva', 'Суп Харчо', 'Kharcho soup', [['full', 74000], ['half', 37000]]);
  add('shorva', 'borscht', 'borscht', 'Borsh', 'Борщ', 'Borscht', [['full', 49000], ['half', 35000]]);
  add('shorva', 'meat-soup', 'meat-soup', 'Go‘shtli sho‘rva', 'Мясной суп', 'Meat soup', [['full', 76000], ['half', 38000]]);

  /* Issiq taomlar — page 09 */
  add('issiq', 'fillet-mushroom', 'fillet-mushroom', 'Qaymoqli-qo‘ziqorinli sousda file', 'Филе в сливочно-грибном соусе', 'Fillet in creamy mushroom sauce', 104000);
  add('issiq', 'sach-kavurma', 'sach-kavurma', 'Sach qovurma', 'Сач кавурма', 'Sach kavurma', 160000);
  add('issiq', 'veal-mushrooms', 'veal-mushrooms', 'Qo‘ziqorinli buzoq go‘shti', 'Телятина с грибами', 'Veal with mushrooms', 140000);
  add('issiq', 'beshbarmak', 'beshbarmak', 'Beshbarmoq', 'Бешбармак', 'Beshbarmak', [['p07', 89000], ['full', 110000]]);

  /* Steyk va Barbekyu — pages 16, 20 */
  add('steyk', 'loin-cream', 'loin-cream', 'Qaymoqli sousda koreyka', 'Корейка в сливочном соусе', 'Loin in cream sauce', 204000);
  add('steyk', 'steak-platter', 'steak-platter', 'Steyk assorti', 'Стейк ассорти', 'Steak platter', 1392000);
  add('steyk', 'bonfile-cream', 'bonfile-cream', 'Qaymoqli sousda bon-file', 'Бон-филе в сливочном соусе', 'Bon filet in cream sauce', 269000);
  add('steyk', 'grilled-cutlets', 'grilled-cutlets', 'Grilda kotlet', 'Котлеты гриль', 'Grilled cutlets', 108000);
  add('steyk', 'cutlets-cheese', 'cutlets-cheese', 'Pishloqli kotlet', 'Котлеты с сыром', 'Cutlets with cheese', 115000);
  add('steyk', 'chicken-wings', 'chicken-wings', 'Tovuq qanotchalari', 'Куриные крылышки', 'Chicken wings', 90000);

  /* Baliq taomlari — page 19 */
  add('baliq', 'dorado', 'dorado', 'Dorado', 'Дорадо', 'Dorado', 262000);
  add('baliq', 'salmon-steak', 'salmon-steak', 'Losos steyki', 'Стейк из лосося', 'Salmon steak', 294000);
  add('baliq', 'sea-bass', 'sea-bass', 'Oshpazdan sibas', 'Сибас от шефа', 'Chef’s sea bass', 263000);

  /* Burgerlar — page 03 */
  add('burger', 'chicken-burger', 'chicken-burger', 'Tovuqli burger', 'Куриный бургер', 'Chicken burger', 49000);
  add('burger', 'hamburger', 'hamburger', 'Gamburger', 'Гамбургер', 'Hamburger', 47000);
  add('burger', 'cheeseburger', 'cheeseburger', 'Chizburger', 'Чизбургер', 'Cheeseburger', 69000);
  add('burger', 'steak-burger', 'steak-burger', 'Steyk burger', 'Стейк бургер', 'Steak burger', 95000);

  /* Kolbaskalar — page 15 */
  add('kolbaska', 'chicken-sausages', 'chicken-sausages', 'Tovuq kolbaskalari', 'Куриные колбаски', 'Chicken sausages', 126000);
  add('kolbaska', 'beef-lamb-sausages', 'beef-lamb-sausages', 'Mol / qo‘y go‘shtli kolbaskalar', 'Говяжьи / бараньи колбаски', 'Beef / lamb sausages', 126000);
  add('kolbaska', 'cheese-sausages', 'cheese-sausages', 'Pishloqli kolbaskalar', 'Сырные колбаски', 'Cheese sausages', 126000);
  add('kolbaska', 'sausage-platter', 'sausage-platter', 'Kolbaskalar assortisi', 'Ассорти колбасок', 'Sausage platter', 405000);

  /* Garnirlar — page 18 */
  add('garnir', 'mashed-potato', null, 'Kartoshka pyuresi', 'Картофельное пюре', 'Mashed potatoes', 34000);
  add('garnir', 'rice-vegetables', null, 'Sabzavotli guruch', 'Рис с овощами', 'Rice with vegetables', 38000);
  add('garnir', 'grilled-vegetables', null, 'Grilda sabzavotlar', 'Овощи на гриле', 'Grilled vegetables', 64000);
  add('garnir', 'country-potatoes', null, 'Qishloqcha kartoshka', 'Картофель по-деревенски', 'Country-style potatoes', 46000);
  add('garnir', 'rice', null, 'Guruch', 'Рис', 'Rice', 34000);
  add('garnir', 'french-fries', null, 'Kartoshka fri', 'Картофель фри', 'French fries', 36000);

  /* Non va pishiriqlar — page 06 */
  add('non', 'lepeshka', 'lepeshka', 'Non', 'Лепёшка', 'Flatbread', 9000);
  add('non', 'afghan-bread', 'afghan-bread', 'Afg‘on noni', 'Афганский хлеб', 'Afghan bread', 25000);
  add('non', 'bread-assorti', 'bread-assorti', 'Non assortisi', 'Хлебное ассорти', 'Assorted bread', 25000);
  add('non', 'khachapuri-megrel', 'khachapuri-megrel', 'Megrelcha xachapuri', 'Хачапури по-мегрельски', 'Megrelian khachapuri', 90000);
  add('non', 'khachapuri-adjar', 'khachapuri-adjar', 'Ajarcha xachapuri', 'Хачапури по-аджарски', 'Adjarian khachapuri', 96000);

  /* Desertlar — pages 13, 17 */
  add('desert', 'fruit-cake', 'fruit-cake', 'Mevali tort', 'Фруктовый торт', 'Fruit cake', 66000);
  add('desert', 'fruit-salad', 'fruit-salad', 'Muzqaymoqli meva salati', 'Фруктовый салат с мороженым', 'Fruit salad with ice cream', 86000,
    { note: { uz: 'Minimal buyurtma: 2 dona', ru: 'Минимальный заказ: 2 шт.', en: 'Minimum order: 2 pcs' }, min: 2 });
  add('desert', 'napoleon', 'napoleon', 'Napoleon', 'Наполеон', 'Napoleon', 72000);
  add('desert', 'snickers-cake', 'snickers-cake', 'Snikers', 'Сникерс', 'Snickers cake', 56000);
  add('desert', 'medovik', 'medovik', 'Medovik', 'Медовик', 'Honey cake', 59000);
  add('desert', 'chocolate-fondant', 'chocolate-fondant', 'Shokoladli fondan', 'Шоколадный фондан', 'Chocolate fondant', 56000);
  add('desert', 'cheesecake', 'cheesecake', 'Chizkeyk', 'Чизкейк', 'Cheesecake', 64000);
  add('desert', 'cheesecake-ny', 'cheesecake-ny', 'Nyu-York chizkeyki', 'Чизкейк Нью Йорк', 'New York cheesecake', 44000);
  add('desert', 'cheesecake-dubai', 'cheesecake-dubai', 'Dubay chizkeyki', 'Дубайский чизкейк', 'Dubai cheesecake', 86000);
  add('desert', 'cheesecake-mango', 'cheesecake-mango', 'Mango chizkeyk', 'Чизкейк манго', 'Mango cheesecake', 64000);
  add('desert', 'ice-cream', 'ice-cream', 'Muzqaymoq', 'Мороженое', 'Ice cream', 20000,
    { portion: { uz: '1 sharik — 40 g', ru: '1 шарик — 40 грамм', en: '1 ball — 40 g' } });

  /* Qahva — pages 04/05 */
  [['espresso', 'Espresso (lungo)', 22000], ['americano', 'Americano', 24000], ['double-americano', 'Double Americano', 29000],
   ['double-espresso', 'Double espresso', 35000], ['cappuccino', 'Cappuccino', 33000], ['double-cappuccino', 'Double Cappuccino', 40000],
   ['latte', 'Latte', 28000], ['cacao', 'Cacao', 39000], ['hot-chocolate', 'Hot Chocolate', 55000], ['ice-cappuccino', 'Ice cappuccino', 43000],
   ['glasse', 'Glasse', 40000], ['frappuccino', 'Frappuccino', 43000], ['raf', 'Raf', 51000], ['flat-white', 'Flat white', 33000]
  ].forEach(([id, n, p]) => {
    const uz = { 'hot-chocolate': 'Issiq shokolad', cacao: 'Kakao' }[id] || n;
    add('qahva', id, null, uz, n, n, p);
  });

  /* Choy */
  add('choy', 'berry-tea', null, 'Rezavorli choy', 'Чай ягодный', 'Berry tea', 66000);
  add('choy', 'fruit-tea', null, 'Mevali choy', 'Чай фруктовый', 'Fruit tea', 45000);
  add('choy', 'tropical-tea', null, 'Tropik choy', 'Тропический чай', 'Tropical tea', 49000);
  add('choy', 'moroccan-tea', null, 'Marokash choyi', 'Марокканский чай', 'Moroccan tea', 43000);
  add('choy', 'ginger-orange-tea', null, 'Zanjabil-apelsinli choy', 'Имбирно-апельсиновый чай', 'Ginger and orange tea', 59000);
  add('choy', 'black-tea', null, 'Qora choy', 'Чёрный чай', 'Black tea', 20000);
  add('choy', 'green-tea', null, 'Ko‘k choy', 'Зелёный чай', 'Green tea', 20000);
  add('choy', 'jasmine-tea', null, 'Yasminli choy', 'Чай с жасмином', 'Jasmine tea', 20000);
  add('choy', 'lemon-tea', null, 'Limonli choy', 'Чай с лимоном', 'Tea with lemon', 30000);
  add('choy', 'rosehip-tea', null, 'Malinali na’matak choyi', 'Чай шиповник с малиной', 'Rosehip tea with raspberries', 51000);
  add('choy', 'sea-buckthorn-tea', null, 'Chakanda choyi', 'Облепиховый чай', 'Sea buckthorn tea', 45000);

  /* Limonad va ichimliklar */
  const SL = (a, b) => [['sm', a], ['lg', b]];
  add('ichimlik', 'lem-mango', null, 'Mango-marakuyya', 'Манго-маракуйя', 'Mango–passion fruit', SL(56000, 126000), { sub: 'lemonade' });
  add('ichimlik', 'lem-kiwi', null, 'Kivi', 'Киви', 'Kiwi', SL(48000, 114000), { sub: 'lemonade' });
  add('ichimlik', 'lem-multifruit', null, 'Multifrukt', 'Мультифрукт', 'Multi-fruit', SL(37000, 74000), { sub: 'lemonade' });
  add('ichimlik', 'lem-peach', null, 'Shaftoli', 'Персик', 'Peach', SL(36000, 60000), { sub: 'lemonade' });
  add('ichimlik', 'lem-tropical', null, 'Tropik', 'Тропический', 'Tropical', SL(38000, 79000), { sub: 'lemonade' });
  add('ichimlik', 'lem-tarhun', null, 'Tarxun', 'Тархун', 'Tarhun (tarragon)', SL(45000, 95000), { sub: 'lemonade' });
  add('ichimlik', 'lem-citrus', null, 'Sitrus', 'Цитрусовый', 'Citrus', SL(43000, 78000), { sub: 'lemonade' });
  add('ichimlik', 'lem-pineapple', null, 'Ananas', 'Ананас', 'Pineapple', SL(34000, 67000), { sub: 'lemonade' });
  add('ichimlik', 'lem-berry', null, 'Rezavor', 'Ягодный', 'Berry', SL(46000, 89000), { sub: 'lemonade' });
  add('ichimlik', 'fresh-orange', null, 'Apelsin', 'Апельсиновый', 'Orange', 53000, { sub: 'fresh' });
  add('ichimlik', 'fresh-apple', null, 'Olma', 'Яблочный', 'Apple', 30000, { sub: 'fresh' });
  add('ichimlik', 'fresh-carrot', null, 'Sabzi', 'Морковный', 'Carrot', 19000, { sub: 'fresh' });
  add('ichimlik', 'fresh-apple-carrot', null, 'Olma – sabzi', 'Яблоко – морковь', 'Apple – carrot', 29000, { sub: 'fresh' });
  add('ichimlik', 'fresh-apple-orange', null, 'Olma – apelsin', 'Яблоко – апельсин', 'Apple – orange', 48000, { sub: 'fresh' });
  add('ichimlik', 'shake-milk', null, 'Sutli', 'Молочный', 'Milk', 40000, { sub: 'shake' });
  add('ichimlik', 'shake-banana', null, 'Bananli', 'Банановый', 'Banana', 46000, { sub: 'shake' });
  add('ichimlik', 'shake-raspberry', null, 'Malinali', 'Малиновый', 'Raspberry', 58000, { sub: 'shake' });
  add('ichimlik', 'shake-bounty', null, 'Bounty', 'Баунти', 'Bounty', 70000, { sub: 'shake' });
  add('ichimlik', 'shake-snickers', null, 'Snickers', 'Сникерс', 'Snickers', 70000, { sub: 'shake' });
  add('ichimlik', 'detox-red', null, 'Qizil vitamin', 'Красный витамин', 'Red vitamin', 20000, { sub: 'detox' });
  add('ichimlik', 'detox-kiwi', null, 'Kivi, olma, selderey', 'Киви, яблоко, сельдерей', 'Kiwi, apple, celery', 36000, { sub: 'detox' });
  add('ichimlik', 'mojito', null, 'Moxito', 'Мохито', 'Mojito', SL(45000, 82000), { sub: 'cocktail' });
  add('ichimlik', 'mojito-berry', null, 'Qulupnayli moxito', 'Мохито – клубника', 'Strawberry mojito', SL(54000, 108000), { sub: 'cocktail' });
  add('ichimlik', 'ice-tea', null, 'Ays ti', 'Айс ти', 'Ice tea', SL(55000, 105000), { sub: 'cocktail' });
  add('ichimlik', 'soda', null, 'Soda', 'Содовая', 'Soda', 30000, { sub: 'cocktail' });
  add('ichimlik', 'juice', null, 'Sharbatlar assortisi', 'Сок ассортимент', 'Juice assortment', 43000, { sub: 'drinks' });
  add('ichimlik', 'rich', null, 'Rich', 'Rich', 'Rich', 80000, { sub: 'drinks' });
  add('ichimlik', 'cola', null, 'Cola / Fanta / Sprite', 'Cola / Fanta / Sprite', 'Cola / Fanta / Sprite', SL(24000, 40000), { sub: 'drinks' });
  add('ichimlik', 'mineral', null, 'Mineral suv', 'Минеральная вода', 'Mineral water', SL(12000, 18000), { sub: 'drinks' });
  add('ichimlik', 'redbull', null, 'Red Bull', 'Red Bull', 'Red Bull', 43000, { sub: 'drinks' });
  add('ichimlik', 'borjomi', null, 'Borjomi', 'Borjomi', 'Borjomi', 41000, { sub: 'drinks' });
  add('ichimlik', 'chortoq', null, 'Chortoq', 'Чорток', 'Chortoq', 32000, { sub: 'drinks' });

  window.FLORYA_ITEMS = I;
})();
