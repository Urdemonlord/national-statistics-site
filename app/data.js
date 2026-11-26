// Sensus: the national figures. Every number below carries its source and year
// in the views that show it. Sources: BPS (Statistics Indonesia) unless noted.
// Figures are as published; values are rounded where the view says so.

export const META = {
  country: 'Indonesia',
  updated: 'November 2026',
  nationalPop2025: 284438600,
  landAreaKm2: 1890179.8,
};

export const HEADLINE = [
  { label: 'Population', value: '284.4 million', note: 'Mid-2025 estimate', source: 'BPS, 2025' },
  { label: 'Economy (GDP)', value: 'Rp 22,139 trillion', note: 'Current prices, 2024', source: 'BPS, 2024' },
  { label: 'Economic growth', value: '5.03%', note: 'Year on year, 2024', source: 'BPS, 2024' },
  { label: 'Poverty rate', value: '8.47%', note: '23.85 million people, March 2025', source: 'BPS, 2025' },
  { label: 'Unemployment', value: '4.76%', note: 'Open unemployment, February 2025', source: 'BPS, 2025' },
  { label: 'Human Development Index', value: '75.02', note: 'High human development, 2024', source: 'BPS, 2024' },
];

// Population, millions. 2010 and 2020 are censuses; 2015 is the intercensal
// survey; 2024 and 2025 are mid-year estimates. Source: BPS.
export const POPULATION_SERIES = [
  { year: 2010, value: 237.6 },
  { year: 2015, value: 255.5 },
  { year: 2020, value: 270.2 },
  { year: 2024, value: 281.6 },
  { year: 2025, value: 284.4 },
];

// Age structure, percent of population, 2024. Source: BPS population projection.
export const AGE_STRUCTURE = [
  { group: '0–14 years', value: 24.0, note: 'Children' },
  { group: '15–64 years', value: 69.3, note: 'Working age' },
  { group: '65 years and over', value: 6.7, note: 'Older people' },
];

// Population by geographical unit, mid-2025. Source: BPS.
export const ISLANDS = [
  { name: 'Java', value: 158079100 },
  { name: 'Sumatra', value: 62259500 },
  { name: 'Sulawesi', value: 21044800 },
  { name: 'Kalimantan', value: 17951300 },
  { name: 'Nusa Tenggara', value: 15935000 },
  { name: 'Papua', value: 5824500 },
  { name: 'Maluku', value: 3344400 },
];

// GDP at current prices, Rp trillion, and growth, percent. Source: BPS.
export const GDP_SERIES = [
  { year: 2015, nominal: 11526, growth: 4.88 },
  { year: 2016, nominal: 12402, growth: 5.03 },
  { year: 2017, nominal: 13588, growth: 5.07 },
  { year: 2018, nominal: 14839, growth: 5.17 },
  { year: 2019, nominal: 15833, growth: 5.02 },
  { year: 2020, nominal: 15443, growth: -2.07 },
  { year: 2021, nominal: 16977, growth: 3.7 },
  { year: 2022, nominal: 19588, growth: 5.31 },
  { year: 2023, nominal: 20892, growth: 5.05 },
  { year: 2024, nominal: 22139, growth: 5.03 },
];

// Share of GDP by industry, percent, 2024. Source: BPS.
export const SECTORS = [
  { name: 'Manufacturing', value: 18.98 },
  { name: 'Trade', value: 13.07 },
  { name: 'Agriculture, forestry and fishing', value: 12.61 },
  { name: 'Construction', value: 10.09 },
  { name: 'Mining and quarrying', value: 9.15 },
  { name: 'All other industries', value: 36.1 },
];

// Consumer price inflation, percent per year. Source: BPS.
export const INFLATION_SERIES = [
  { year: 2019, value: 2.72 },
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

// Trade, US$ billion, 2024. Source: BPS.
export const TRADE_2024 = { exports: 264.7, imports: 233.66, surplus: 31.04 };

// Poverty rate, percent, March of each year. Source: BPS.
export const POVERTY_SERIES = [
  { year: 2019, value: 9.41 },
  { year: 2020, value: 9.78 },
  { year: 2021, value: 10.14 },
  { year: 2022, value: 9.54 },
  { year: 2023, value: 9.36 },
  { year: 2024, value: 9.03 },
  { year: 2025, value: 8.47 },
];

// Open unemployment rate, percent, February of each year. Source: BPS.
export const UNEMPLOYMENT_SERIES = [
  { year: 2019, value: 5.01 },
  { year: 2020, value: 4.99 },
  { year: 2021, value: 6.26 },
  { year: 2022, value: 5.83 },
  { year: 2023, value: 5.45 },
  { year: 2024, value: 4.82 },
  { year: 2025, value: 4.76 },
];

// Human Development Index. Source: BPS.
export const HDI_SERIES = [
  { year: 2020, value: 71.94 },
  { year: 2021, value: 72.29 },
  { year: 2022, value: 73.37 },
  { year: 2023, value: 74.39 },
  { year: 2024, value: 75.02 },
];

// People: one-line facts, each with its own source and year.
export const PEOPLE_FACTS = [
  { label: 'Life expectancy at birth', value: '74.2 years', source: 'BPS, 2024' },
  { label: 'Mean years of schooling', value: '9.12 years', source: 'BPS, 2024' },
  { label: 'Expected years of schooling', value: '13.21 years', source: 'BPS, 2024' },
  { label: 'Stunting among children under five', value: '19.8%', source: 'Ministry of Health (SSGI), 2024' },
  { label: 'Gini ratio', value: '0.375', source: 'BPS, March 2025' },
  { label: 'Poverty line', value: 'Rp 609,160', note: 'per person per month', source: 'BPS, March 2025' },
  { label: 'Extreme poverty', value: '0.85%', note: '2.38 million people', source: 'BPS, March 2025' },
  { label: 'Workers in informal jobs', value: '59.4%', source: 'BPS, February 2025' },
  { label: 'Foreign visitor arrivals', value: '13.90 million', source: 'BPS, 2024' },
  { label: 'Rice production', value: '30.34 million tons', source: 'BPS, 2024' },
  { label: 'Households with electricity', value: '99.45%', source: 'BPS, 2024' },
  { label: 'Internet users', value: '79.5%', note: 'of the population', source: 'APJII, 2024' },
];

// The newest official releases the overview lists. Dates are the release dates.
export const RELEASES = [
  { date: '5 Nov 2025', title: 'Economic growth, third quarter 2025', detail: 'GDP grew 5.04% year on year.', source: 'BPS' },
  { date: '3 Nov 2025', title: 'Inflation, October 2025', detail: 'Consumer prices rose 2.86% year on year.', source: 'BPS' },
  { date: '25 Jul 2025', title: 'Poverty, March 2025', detail: 'Poverty fell to 8.47%, the lowest on record.', source: 'BPS' },
  { date: '5 May 2025', title: 'Employment, February 2025', detail: 'Open unemployment fell to 4.76%.', source: 'BPS' },
  { date: 'Nov 2025', title: 'Human Development Index, 2024', detail: 'HDI rose to 75.02, up from 74.39 in 2023.', source: 'BPS' },
];

export const SOURCES = [
  { publisher: 'Badan Pusat Statistik (BPS)', what: 'Population, GDP, growth, inflation, poverty, unemployment, HDI, schooling, life expectancy, trade, tourism, electricity', years: '2010–2025', note: 'Statistics Indonesia; the national statistical office. Figures are its published estimates.' },
  { publisher: 'BPS, via the 2020 census and 2025 mid-year estimates', what: 'Population, land area and density of all 38 provinces', years: '2025', note: 'Provincial figures are mid-2025 estimates; area is land area in square kilometres.' },
  { publisher: 'Ministry of Health, Indonesian Nutrition Status Survey (SSGI)', what: 'Stunting prevalence among children under five', years: '2024', note: 'National survey result.' },
  { publisher: 'Asosiasi Penyelenggara Jasa Internet Indonesia (APJII)', what: 'Internet penetration', years: '2024', note: 'Annual survey of internet users.' },
];

export const fmtInt = (n) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
export const fmtMillions = (n) => `${(n / 1000000).toFixed(1)} million`;
export const fmtShare = (n, total) => `${((n / total) * 100).toFixed(1)}%`;
export const fmtDensity = (pop, area) => fmtInt(pop / area);
