# Viastro

Sajt za [viastro.rs](https://viastro.rs): ponuda vozila, rezervacija i plaćanje preko WSPay-a, na srpskom, engleskom i ruskom.

React Router 7 (SSR), React 19, TypeScript, Tailwind CSS 4, hosting na Vercelu.

## Pokretanje

```bash
nvm use
npm install
cp .env.example .env
npm run dev
```

Popuni vrednosti u `.env` pre pokretanja. Sajt je na http://localhost:5432.

## Komande

| Komanda | Šta radi |
| --- | --- |
| `npm run dev` | razvojni server |
| `npm run typecheck` | provera tipova |
| `npm test` | testovi za cene, promo kodove i WSPay potpise |
| `npm run build` | produkcijski build |

## Deploy

Vercel sam objavljuje izmene sa GitHub-a: `main` je produkcija, a `develop` je https://viastro.vercel.app.
Promenljive iz `.env.example` moraju da postoje i u podešavanjima Vercel projekta.

## Rad sa Claude Code

Pravila projekta su u [CLAUDE.md](CLAUDE.md), a zajednička podešavanja u `.claude/settings.json`.
