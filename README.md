# Sensus — Indonesia in Figures

[![Make.fun bounty](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Urdemonlord/best-national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Urdemonlord/best-national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

An independent national statistics site for Indonesia. Population, economy,
health, education and all 38 provinces, each figure with its source and year.
Built for the [Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
competition on make.fun.

## The site

- **Overview** — the six headline figures, growth and population charts,
  where people live, and the latest official releases.
- **Population** — population 2010–2025, age structure, the ten largest provinces.
- **Economy** — GDP 2015–2024 with a year-range toggle, growth, sector shares,
  inflation and trade.
- **People** — poverty and unemployment trends, HDI, health and education facts.
- **Provinces** — a searchable, sortable explorer of all 38 provinces with a
  detail panel for the selected province.
- **Sources and methods** — every publisher behind the figures.

Every figure is real and sourced: mostly Badan Pusat Statistik (BPS), plus
the Ministry of Health nutrition survey (SSGI 2024) for stunting and APJII
(2024) for internet use. Sensus is not affiliated with BPS or any government
body.

## Run it

The site is static files under `app/` with no build step and no network
request. Serve it and open it in a browser:

```sh
node serve.ts
# open http://localhost:8080
```

## Structure

- `main.ts` — hands the site in: copies `app/` and `screenshots/` to the
  output directory and writes `dossier.json` with the vendored make.fun
  library.
- `app/index.html` — the shell: header, navigation, footer.
- `app/main.js` — the hash router and the working controls.
- `app/views.js` — one template per page.
- `app/charts.js` — small hand-drawn SVG charts, no library.
- `app/data.js` — the national figures, each with source and year.
- `app/provinces.js` — the 38 provinces: population and land area, BPS
  mid-2025 estimates.
- `app/style.css` — the gazette design: paper, ink, pine green.
- `screenshots/` — four real renders of the site, one at phone size.

## License

MIT. See `LICENSE`.
