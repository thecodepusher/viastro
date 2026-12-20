# Viastro

Sajt rent a car agencije (viastro.rs): pregled vozila, rezervacija u 4 koraka i online plaćanje preko WSPay-a.
React Router 7 (SSR), React 19, TypeScript, Tailwind 4, shadcn/ui, Express lokalno, Vercel na produkciji. Node 26 (`.nvmrc`).
React Router 8 čeka podršku u `@vercel/react-router`.

## Saradnja

- Odgovaraj na srpskom, latinicom. U odgovorima i u tekstovima na sajtu koristi običnu crticu (-), ne dugu.
- Commit i push radi samo kada korisnik to izričito traži. Tada ide direktno na `main`, osim ako ne kaže drugačije (npr. `develop`). Ne pravi feature grane ni PR-ove na svoju ruku.
- Commit poruke su na engleskom, jedna jasna rečenica o efektu izmene, npr. `Add the FROGSOILL promo code for 10% off.`
- Kada korisnik traži izmenu samo za mobile ili samo za desktop, drugi prikaz mora ostati isti.
- Kada se nešto sklanja iz ponude, proveri da li treba obrisati ili samo zakomentarisati.

## Komande

- `npm run dev` - razvojni server, port je iz `.env` (http://localhost:5432)
- `npm run typecheck` - generisanje tipova ruta i provera tipova
- `npm test` - testovi za cene, promo kodove i WSPay potpise
- `npm run build` - produkcijski build

Posle izmene koda pokreni `npm run typecheck` i `npm test`. Za izmene ruta, konfiguracije ili zavisnosti pokreni i `npm run build`.
`npm start` trenutno ne radi lokalno: Vercel preset stavlja server u `build/server/nodejs_*/`, a `server.js` očekuje `build/server/index.js`.

## Gde je šta

- `app/routes.ts` - sve rute. `app/lib/paths.ts` - jedini izvor za URL putanje (`publicPaths`, `pathSegments`).
- `app/lib/api-cars.ts` - koja vozila su u ponudi (`ALLOWED_CAR_IDS`), depoziti, Full Protection, slike i nazivi.
- `app/lib/manager-prices.server.ts` - cene najma iz managera: cenovnik po danima, cena za tačne datume, mejl kad vozilo nema cenu.
- `app/lib/helpers.ts` - obračun dana, radnog vremena i ukupne cene. Koristi ga i browser, pa ovde ne ide serverski kod.
- `app/constants/promo-codes.ts` - promo kodovi. Novi kod je samo novi string u `ALLOWED_PROMO_CODES`.
- `app/lib/wspay*.ts`, `app/routes/wspay-*.tsx` - plaćanje.
- `app/lib/email.ts` - mejlovi preko Brevo API-ja.
- `app/lib/data.ts` - lokacije, radno vreme, dodatna oprema, članci, uslovi najma (3000+ redova, čitaj deo po deo).
- `app/lib/business.ts` - adresa, telefon i ostali podaci firme. Ne upisuj ih ručno po komponentama.
- `app/lib/seo.ts` - meta tagovi, canonical, hreflang, JSON-LD.

## Pravila

### Jezici i putanje
- Sajt je na `sr`, `en` i `ru`. Svaki novi tekst ide u `app/locales/base-locale.ts` i u sva tri jezika.
- URL segmenti su na srpskom za sve jezike (`/en/vozila`). Linkove pravi preko `publicPaths`, ne kao string.
- Kada se promeni javni URL, stari mora da dobije 301 (`legacySegments` u `paths.ts` i ruta u `routes.ts`), a `sitemap[.]xml.tsx` da ostane tačan.

### Plaćanje (pravi novac)
- Dve uplate: prvo depozit (`PreAuth`), zatim najam (`Sale`). Promo kod umanjuje samo najam, nikad depozit.
- Cena, popust i promo kod se uvek računaju na serveru. Vrednostima iz browsera se ne veruje.
- Korak plaćanja se određuje iz sesije ili potpisanog tokena, nikad po iznosu: depozit i najam mogu biti isti.
- `wspay-session.ts` čuva sesije u memoriji, pa na Vercelu mogu nestati između zahteva. Zato postoje potpisani kolačići u `wspay-resume.ts`. Ne uklanjaj taj rezervni put.
- Iznosi su u evrima, a WSPay naplaćuje RSD preko `WSPAY_EURO_EXCHANGE_RATE`.
- Povratne adrese i linkove za uplatu pravi preko `getPaymentOrigin()`, ne `getBaseUrl()`: kupac mora da se vrati na isti domen (npr. viastro.vercel.app), jer su kolačići rezervacije samo tamo.
- WSPay domeni moraju ostati u `allowedActionOrigins` (`react-router.config.ts`), inače React Router odbija njihov POST povratak.
- Test režim je uključen dok `WSPAY_TEST_MODE` nije tačno `false`. Lokalno uvek ostaje `true`.
- Testiranje toka rezervacije šalje prave mejlove na office@viastro.rs. Pitaj pre nego što ga prođeš do kraja.
- Izmena obračuna ili plaćanja ide uz test u `tests/`.

### Cene i vozila
- Manager je jedini izvor cena najma. U kodu nema cena najma ni rezervnih cena. Promena cene u manageru ne traži izmenu sajta.
- Naplata ide po upitu `get_available_models` za tačne datume. Ako manager ne vrati cenu, nema naplate: korak se vraća na izbor vozila.
- Cenovnik na karticama se slaže iz više upita (manager nema poziv za cenovnik) i čuva u kešu 30 min. Prvo slaganje traje 10-16 s, jer manager propušta oko 2 upita u sekundi. Zato stranice ne čekaju cenovnik: on stiže naknadno u istom odgovoru (`data()`, ne `Response.json`), a `streamTimeout` u `app/entry.server.tsx` je 20 s.
- Vozilo bez cene u manageru ni u jednom terminu do godinu dana unapred: kartica piše "Cena na upit", a office@viastro.rs dobija mejl, najviše jednom dnevno po vozilu.
- Manager računa novi dan tek posle 60 minuta prekoračenja (`calculateRentalDays`).
- Depozit, Full Protection i popust na depozit manager ne šalje, pa su u `carDataMap`.
- Novo vozilo: ID u `ALLOWED_CAR_IDS` (redosled je redosled na sajtu) i u komentar iznad njega, unos u `carDataMap` (depozit, Full Protection, naziv), slika u `public/` i `carImageMap`. Cenu unosi klijent u manageru.
- Manager API zovi samo preko `managerRequest()` iz `app/lib/manager-api.ts`, nikad direktno sa `fetch`. API traži zaglavlje `API_KEY` velikim slovima, a `fetch` na Node 26 (HTTP/2) ga šalje malim.

### Članci (vesti)
- Članak se dodaje u `postsSr`, `postsEn` i `postsRu` sa istim `id` i `slug`, najnoviji na vrh. Sitemap ga preuzima sam.
- `imageUrl` je i Open Graph slika.

### Ostalo
- Dizajn je tamna tema. Koristi boje i fontove definisane u `app/app.css`, ne nove hex vrednosti.
- Content Security Policy je upisan na tri mesta: `server.js`, `server/app.ts` i `vercel.json`. Novi spoljni domen mora u sva tri.
- GA4 meri samo na viastro.rs. Događaje šalji preko `trackEvent` iz `app/lib/analytics.ts`.
- Tajne idu u `.env` i Vercel, nikad u kod. Novu promenljivu dodaj i u `.env.example`.
