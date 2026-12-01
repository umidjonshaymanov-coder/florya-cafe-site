# FLORYA CAFE TASHKENT — website

Static, dependency-free site (HTML + CSS + vanilla JS). Open `index.html` through any static web server
(for example `python3 -m http.server`) or upload the folder to any static host (Vercel, Netlify, nginx).

## Structure
- `index.html` — page structure, SEO metadata, schema.org data, icon sprite
- `css/style.css` — design system and responsive layout (breakpoints 1180 / 1020 / 860 / 600 / 380 px)
- `js/data.js` — restaurant facts and the full menu (146 items, 15 categories), prices in UZS exactly as printed
- `js/i18n.js` — interface text in Uzbek (default), Russian and English
- `js/app.js` — menu, search, filters, product modal, cart, forms, table ordering, gallery, language switch
- `img/menu/` — dish photos cut from the original printed menu (960 px and 480 px WebP)
- `img/pages/` — the 20 printed menu pages (gallery)

## Views (hash routes)
- `#home`, `#about`, `#gallery`, `#services`, `#contact` — homepage sections

Homepage order (follows the reference design): hero slideshow (real dish photos), colored category pills with a food carousel, auto-rotating “Chef tavsiyasi” card next to “Nega aynan Florya?”, services band, gallery, contact.
To change the dishes in the hero or the Chef carousel, edit the `HERO` and `CHEF` id lists in `js/app.js`; prices always come from `js/data.js`.
- `#menu`, `#menu-<category>` (e.g. `#menu-shorva`) — full interactive menu
- `#table` — QR table ordering. On a real server, a table QR code can link to `/?table=12#table`.

## Demo functionality (needs a backend before going live)
Booking, ordering, event requests, table orders and "call waiter" do not send anything.
They build a summary the guest can call about, send by SMS to +998 90 941 22 27, or copy.
Every form says clearly that confirmation is by phone.
To connect a backend, replace `resultModal(...)` calls in `js/app.js` with a request to your API or a Telegram bot.

## To edit the menu
Change prices or names in `js/data.js`. Each item: category, id, photo, uz / ru / en names, price
(single number, or a list such as `[['full', 49000], ['half', 35000]]`).
