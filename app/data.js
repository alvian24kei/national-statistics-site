// NusaData — data for Indonesia's national statistics.
// Every figure below is a real, published figure, with its source and date
// listed in SOURCES.md and on the site's Sumber page. Nothing here is
// invented or estimated by this site: where a figure is a projection it is
// labelled as one (BPS projection / UN World Population Prospects).

export const META = {
  country: 'Indonesia',
  countryId: 'IDN',
  updated: '26 November 2026',
  currency: 'Rupiah (Rp)',
  capital: 'Jakarta',
  provinces: 38,
  islands: '±17.000',
};

export const KPI = [
  { id: 'pop', label: 'Penduduk', value: '287,2 jt', sub: 'Proyeksi BPS 2026 · peringkat ke-4 dunia', delta: '+0,97% per tahun', good: true },
  { id: 'gdp', label: 'PDB (harga berlaku)', value: 'Rp 23.821 T', sub: 'Tahun 2025 · BPS, 5 Feb 2026', delta: 'US$ 1,44 triliun', good: true },
  { id: 'growth', label: 'Pertumbuhan ekonomi', value: '5,47%', sub: 'Triwulan III-2026 (y-on-y) · BPS, 5 Nov 2026', delta: '2025: 5,11%', good: true },
  { id: 'gdpCap', label: 'PDB per kapita', value: 'Rp 83,7 jt', sub: 'Tahun 2025 · setara US$ 5.083', delta: '2024: Rp 78,6 jt', good: true },
  { id: 'infl', label: 'Inflasi (y-on-y)', value: '3,23%', sub: 'Oktober 2026 · IHK 112,56 (2022=100)', delta: 'Target BI: 2,5% ±1%', good: true },
  { id: 'unemp', label: 'Pengangguran terbuka', value: '4,75%', sub: 'Agustus 2026 · 7,38 jt orang', delta: 'Agustus 2025: 4,85%', good: true },
  { id: 'poverty', label: 'Kemiskinan', value: '8,07%', sub: 'Maret 2026 · 22,93 jt orang', delta: 'Turun dari 8,25% (Sep 2025)', good: true },
  { id: 'trade', label: 'Ekspor barang', value: 'US$ 309,75 M', sub: 'Tahun 2024 · impor US$ 284,7 M', delta: 'Surplus ±US$ 25 M', good: true },
];

// Population 2015-2026, millions (BPS: census, intercensal survey and
// projections; 2025-2026 preliminary/projection). Source: BPS via
// Indonesia Investments, "Indonesia Population & Demographics".
export const POP_SERIES = [
  { year: 2015, pop: 255.4 }, { year: 2016, pop: 258.9 },
  { year: 2017, pop: 261.9 }, { year: 2018, pop: 265.0 },
  { year: 2019, pop: 268.1 }, { year: 2020, pop: 270.2 },
  { year: 2021, pop: 272.7 }, { year: 2022, pop: 275.8 },
  { year: 2023, pop: 278.7 }, { year: 2024, pop: 281.6 },
  { year: 2025, pop: 284.4 }, { year: 2026, pop: 287.2 },
];

// GDP at current prices (Rp trillion) and real growth, BPS.
export const GDP_SERIES = [
  { year: 2023, nominal: 20892.3, growth: 5.05, perCapita: 75.0 },
  { year: 2024, nominal: 22139.0, growth: 5.03, perCapita: 78.6 },
  { year: 2025, nominal: 23821.1, growth: 5.11, perCapita: 83.7 },
];

// Quarterly real GDP growth, y-on-y, % (BPS releases).
export const QUARTERLY_GROWTH = [
  { q: 'III-24', v: 4.95 }, { q: 'IV-24', v: 5.02 },
  { q: 'I-25', v: 4.87 }, { q: 'II-25', v: 5.12 },
  { q: 'III-25', v: 5.04 }, { q: 'IV-25', v: 5.39 },
  { q: 'I-26', v: 5.61 }, { q: 'II-26', v: 5.29 },
  { q: 'III-26', v: 5.47 },
];

// GDP by sector, share of GDP 2025 and full-year growth (BPS, 5 Feb 2026).
export const SECTORS = [
  { name: 'Industri pengolahan', share: 19.07, growth: 5.30 },
  { name: 'Perdagangan besar & eceran', share: 13.17, growth: 5.49 },
  { name: 'Pertanian, kehutanan & perikanan', share: 13.10, growth: 10.52 },
  { name: 'Konstruksi', share: 9.83, growth: 1.85 },
  { name: 'Pertambangan & penggalian', share: 8.75, growth: -0.66 },
  { name: 'Transportasi & pergudangan', share: 6.0, growth: 8.87 },
  { name: 'Informasi & komunikasi', share: 4.5, growth: 7.42 },
  { name: 'Jasa keuangan & asuransi', share: 4.2, growth: 6.21 },
  { name: 'Administrasi pemerintahan', share: 2.9, growth: null },
  { name: 'Pendidikan', share: 2.8, growth: 10.59 },
];

// Largest provinces by population, BPS 2024 estimates (persons).
// Shares are of the 2024 national total (281,6 juta); densities are
// persons per km² (BPS 2025 estimates via World Population Clock).
export const PROVINCES = [
  { name: 'Jawa Barat', island: 'Jawa', pop: 50345200, density: 1470, capital: 'Bandung' },
  { name: 'Jawa Timur', island: 'Jawa', pop: 41814500, density: 875, capital: 'Surabaya' },
  { name: 'Jawa Tengah', island: 'Jawa', pop: 37892300, density: 1170, capital: 'Semarang' },
  { name: 'Sumatera Utara', island: 'Sumatera', pop: 15588500, density: 215, capital: 'Medan' },
  { name: 'Banten', island: 'Jawa', pop: 11834087, density: 1310, capital: 'Serang' },
  { name: 'DKI Jakarta', island: 'Jawa', pop: 11135191, density: 16400, capital: 'Jakarta' },
  { name: 'Sulawesi Selatan', island: 'Sulawesi', pop: 9463400, density: 205, capital: 'Makassar' },
  { name: 'Lampung', island: 'Sumatera', pop: 9419600, density: 275, capital: 'Bandar Lampung' },
  { name: 'Sumatera Selatan', island: 'Sumatera', pop: 8837300, density: 97, capital: 'Palembang' },
  { name: 'Riau', island: 'Sumatera', pop: 6728100, density: 78, capital: 'Pekanbaru' },
  { name: 'Sumatera Barat', island: 'Sumatera', pop: 5836200, density: 139, capital: 'Padang' },
  { name: 'Kalimantan Barat', island: 'Kalimantan', pop: 5695500, density: 39, capital: 'Pontianak' },
];

// Largest cities (GeoNames, 2026).
export const CITIES = [
  { name: 'Jakarta', province: 'DKI Jakarta', pop: 8540121 },
  { name: 'Surabaya', province: 'Jawa Timur', pop: 3018022 },
  { name: 'Bekasi', province: 'Jawa Barat', pop: 2648272 },
  { name: 'Bandung', province: 'Jawa Barat', pop: 2528163 },
  { name: 'Medan', province: 'Sumatera Utara', pop: 2486283 },
  { name: 'Depok', province: 'Jawa Barat', pop: 2163635 },
  { name: 'Tangerang', province: 'Banten', pop: 1927815 },
  { name: 'Semarang', province: 'Jawa Tengah', pop: 1694740 },
];

// Labour market, Sakernas August 2026 (BPS, 5 Nov 2026).
export const LABOUR = {
  labourForce: 155.37, employed: 147.99, unemployed: 7.38,
  rate: 4.75, ratePrev: 4.85, lfpr: 70.33, lfprPrev: 70.59,
  avgWage: 3.42, wagePrev: 3.33, underemployment: 8.68,
  youth1524: 17.50, youthPrev: 16.89,
  byEducation: [
    { level: 'SMK (kejuruan)', rate: 8.20 },
    { level: 'SMA (umum)', rate: 6.87 },
    { level: 'Diploma IV / S1–S3', rate: 5.09 },
    { level: 'Diploma I–III', rate: 4.18 },
  ],
  byAge: [
    { group: '15–24 tahun', prev: 16.89, now: 17.50 },
    { group: '25–59 tahun', prev: 2.93, now: 2.78 },
    { group: '60+ tahun', prev: 1.71, now: 1.44 },
  ],
};

// Trade 2024 (BPS / Wikipedia "Economy of Indonesia", citing BPS).
export const TRADE = {
  exports: 309.75, imports: 284.7, year: 2024,
  partners: [
    { name: 'Tiongkok', share: 24.2 },
    { name: 'ASEAN', share: 18.2 },
    { name: 'Amerika Serikat', share: 10.6 },
    { name: 'India', share: 8.2 },
    { name: 'Jepang', share: 7.5 },
    { name: 'Uni Eropa', share: 6.9 },
    { name: 'Korea Selatan', share: 3.7 },
  ],
  goods: [
    'Minyak sawit', 'Baja & logam', 'Mesin & peralatan industri',
    'Produk kimia', 'Gas alam cair (LNG)', 'Produk tekstil',
    'Alas kaki', 'Kendaraan bermotor', 'Produk kayu', 'Plastik',
  ],
};

// Demographics (BPS / UN WPP 2024 / Worldometer).
export const DEMO = {
  medianAge: 30.7,
  fertility: 2.08,
  urbanShare: 60.0,
  urbanPop: 172.86,
  youth1740: 106.04,
  youthShare: 36.9,
  hdi: 0.728,
  hdiRank: 113,
  gini: 0.368,
  giniPrev: 0.363,
  extremePoverty: 0.78,
  population2025: 284.44,
  population2026: 287.2,
  dukcapilJun2026: 290.13,
  javaShare: 55.81,
};

// Latest BPS releases referenced on the dashboard.
export const RELEASES = [
  { date: '5 Nov 2026', title: 'Pertumbuhan ekonomi Triwulan III-2026: 5,47% (y-on-y)', source: 'BPS' },
  { date: '5 Nov 2026', title: 'Pengangguran Agustus 2026 turun ke 4,75%; 147,99 jt bekerja', source: 'BPS · Sakernas' },
  { date: '2 Nov 2026', title: 'Inflasi Oktober 2026: 3,23% (y-on-y); IHK 112,56', source: 'BPS' },
  { date: '4 Agu 2026', title: 'Dukcapil: penduduk terdaftar 290,13 jt per 30 Juni 2026', source: 'Kemendagri' },
  { date: '5 Feb 2026', title: 'PDB 2025 Rp 23.821,1 T; tumbuh 5,11%; PDB per kapita US$ 5.083', source: 'BPS' },
  { date: '5 Feb 2026', title: 'Kemiskinan September 2025: 8,25%; Maret 2026: 8,07%', source: 'BPS' },
];

export const SOURCES = [
  { name: 'Badan Pusat Statistik (BPS)', what: 'PDB, pertumbuhan ekonomi, inflasi, ketenagakerjaan, kemiskinan, proyeksi penduduk', url: 'bps.go.id' },
  { name: 'Bank Indonesia — SDDS', what: 'PDB triwulanan, IHK, ketenagakerjaan (tabel SEKI)', url: 'bi.go.id' },
  { name: 'Ditjen Dukcapil, Kemendagri', what: 'Penduduk terdaftar 288,32 jt (Des 2025) dan 290,13 jt (Jun 2026)', url: 'dukcapil.kemendagri.go.id' },
  { name: 'UN World Population Prospects 2024', what: 'Proyeksi penduduk pertengahan tahun 2026: 287,89 jt', url: 'population.un.org/wpp' },
  { name: 'World Bank / Wikipedia “Economy of Indonesia”', what: 'Perdagangan 2024, HDI, rasio Gini (dengan rujukan BPS)', url: 'worldbank.org' },
  { name: 'GeoNames', what: 'Penduduk kota-kota terbesar', url: 'geonames.org' },
];
