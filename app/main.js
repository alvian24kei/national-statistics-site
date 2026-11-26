// NusaData — Statistik Indonesia. Static site, no network requests.
// Hash-routed pages; charts are drawn on <canvas> in code (no libraries).
import {
  KPI, POP_SERIES, GDP_SERIES, QUARTERLY_GROWTH, SECTORS,
  PROVINCES, CITIES, LABOUR, TRADE, DEMO, RELEASES, SOURCES, META,
} from './data.js';

const view = document.getElementById('view');

// ---------- formatting ----------
const nf = new Intl.NumberFormat('id-ID');
const fmt = (n) => nf.format(n);
const fmtJt = (n) => nf.format(n / 1e6) + ' jt';
const pct = (n) => String(n).replace('.', ',') + '%';
const rp = (n) => 'Rp ' + nf.format(n);

// ---------- canvas helpers ----------
function setupCanvas(cv) {
  const dpr = window.devicePixelRatio || 1;
  const w = cv.clientWidth || 600;
  const h = parseInt(cv.dataset.h || '260', 10);
  cv.width = w * dpr;
  cv.height = h * dpr;
  const ctx = cv.getContext('2d');
  ctx.scale(dpr, dpr);
  return { ctx, w, h };
}
const COLORS = ['#123a6d', '#0e7c7b', '#c98f1b', '#5b8bc0', '#7fb069', '#b3261e', '#8e6cc0', '#e07a5f', '#3d8bfd', '#6c757d'];

function lineChart(cv, labels, values, opts = {}) {
  const { ctx, w, h } = setupCanvas(cv);
  const pad = { l: 52, r: 14, t: 14, b: 30 };
  const min = Math.min(...values) * 0.97, max = Math.max(...values) * 1.01;
  const iw = w - pad.l - pad.r, ih = h - pad.t - pad.b;
  ctx.clearRect(0, 0, w, h);
  ctx.font = '11px system-ui, sans-serif';
  ctx.fillStyle = '#5b6b7a';
  ctx.strokeStyle = '#e3e9ee';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const v = min + (max - min) * i / 4;
    const y = pad.t + ih - (ih * i / 4);
    ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(w - pad.r, y); ctx.stroke();
    ctx.textAlign = 'right';
    ctx.fillText(opts.format ? opts.format(v) : v.toFixed(0), pad.l - 8, y + 4);
  }
  const x = (i) => pad.l + iw * (values.length === 1 ? 0.5 : i / (values.length - 1));
  const y = (v) => pad.t + ih - ih * (v - min) / (max - min);
  ctx.strokeStyle = opts.color || '#123a6d';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  values.forEach((v, i) => (i === 0 ? ctx.moveTo(x(i), y(v)) : ctx.lineTo(x(i), y(v))));
  ctx.stroke();
  ctx.fillStyle = opts.color || '#123a6d';
  values.forEach((v, i) => { ctx.beginPath(); ctx.arc(x(i), y(v), 3.5, 0, Math.PI * 2); ctx.fill(); });
  ctx.fillStyle = '#5b6b7a';
  ctx.textAlign = 'center';
  labels.forEach((lb, i) => { if (i % 2 === 0 || values.length <= 6) ctx.fillText(lb, x(i), h - 10); });
  ctx.fillStyle = '#123a6d';
  ctx.font = 'bold 12px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(opts.lastLabel || '', w - pad.r, pad.t + 12);
}

function barChart(cv, labels, values, opts = {}) {
  const { ctx, w, h } = setupCanvas(cv);
  const pad = { l: 52, r: 14, t: 14, b: 30 };
  const max = Math.max(...values) * 1.08;
  const iw = w - pad.l - pad.r, ih = h - pad.t - pad.b;
  const bw = iw / values.length;
  ctx.clearRect(0, 0, w, h);
  ctx.font = '11px system-ui, sans-serif';
  ctx.fillStyle = '#5b6b7a';
  ctx.strokeStyle = '#e3e9ee';
  for (let i = 0; i <= 4; i++) {
    const y = pad.t + ih - (ih * i / 4);
    ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(w - pad.r, y); ctx.stroke();
    ctx.textAlign = 'right';
    ctx.fillText((max * i / 4).toFixed(opts.decimals ?? 0), pad.l - 8, y + 4);
  }
  values.forEach((v, i) => {
    const bh = ih * v / max;
    const bx = pad.l + i * bw + bw * 0.18;
    ctx.fillStyle = (opts.colors && opts.colors[i]) || (opts.color || '#0e7c7b');
    ctx.beginPath();
    ctx.roundRect(bx, pad.t + ih - bh, bw * 0.64, bh, [4, 4, 0, 0]);
    ctx.fill();
    ctx.fillStyle = '#1c2733';
    ctx.font = 'bold 11px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(opts.valueLabels ? opts.valueLabels[i] : (opts.format ? opts.format(v) : v), pad.l + i * bw + bw / 2, pad.t + ih - bh - 6);
    ctx.fillStyle = '#5b6b7a';
    ctx.font = '11px system-ui, sans-serif';
    ctx.fillText(labels[i], pad.l + i * bw + bw / 2, h - 10);
  });
}

function donutChart(cv, items) {
  const { ctx, w, h } = setupCanvas(cv);
  const cx = w / 2, cy = h / 2, r = Math.min(w, h) / 2 - 14, inner = r * 0.62;
  const total = items.reduce((s, it) => s + it.value, 0);
  let a = -Math.PI / 2;
  ctx.clearRect(0, 0, w, h);
  items.forEach((it, i) => {
    const sweep = it.value / total * Math.PI * 2;
    ctx.beginPath();
    ctx.fillStyle = COLORS[i % COLORS.length];
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, a, a + sweep);
    ctx.closePath(); ctx.fill();
    a += sweep;
  });
  ctx.beginPath();
  ctx.fillStyle = '#fff';
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#0b2545';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(items[0].center || '', cx, cy - 2);
  ctx.fillStyle = '#5b6b7a';
  ctx.font = '12px system-ui, sans-serif';
  ctx.fillText(items[0].centerSub || '', cx, cy + 16);
}

// ---------- shared bits ----------
function kpiCards() {
  return `<div class="grid kpi">${KPI.map((k) => `
    <div class="card kpi-card">
      <div class="k-label">${k.label}</div>
      <div class="k-value">${k.value}</div>
      <div class="k-sub">${k.sub}</div>
      <div class="k-delta">${k.delta}</div>
    </div>`).join('')}
  </div>`;
}
function sourceNote(text) {
  return `<p class="note">Sumber: ${text}</p>`;
}

// ---------- pages ----------
function homePage() {
  return `
  <div class="page-head">
    <div class="eyebrow">Indonesia · Data resmi · Diperbarui ${META.updated}</div>
    <h1>Indonesia dalam angka</h1>
    <p class="lede">Penduduk 287,2 juta, ekonomi terbesar di Asia Tenggara, dan pertumbuhan
    5,47% pada triwulan III-2026. Jelajahi statistik nasional Indonesia — penduduk,
    ekonomi, ketenagakerjaan, dan perdagangan — dari data resmi yang terverifikasi.</p>
  </div>
  ${kpiCards()}
  <div class="grid two" style="margin-top:16px">
    <div class="card">
      <h2>Pertumbuhan penduduk 2015–2026</h2>
      <p class="note">Juta jiwa · BPS: sensus, survei antar-sensus, dan proyeksi (2025–2026 angka sementara/proyeksi).</p>
      <canvas class="chart" id="ch-pop" data-h="260"></canvas>
      <div class="callout" style="margin-top:12px"><b>287,2 juta (proyeksi BPS 2026)</b> — Indonesia tetap
      negara berpenduduk terbesar ke-4 di dunia. Dukcapil mencatat 290,13 juta penduduk terdaftar per 30 Juni 2026;
      selisihnya karena Dukcapil menghitung penduduk tercatat, BPS menghitung proyeksi sensus.</div>
    </div>
    <div class="card">
      <h2>Provinsi terpadat</h2>
      <p class="note">Juta jiwa · estimasi BPS 2024. Jawa Barat sendiri berpenduduk lebih besar dari kebanyakan negara Eropa.</p>
      <canvas class="chart" id="ch-prov" data-h="260"></canvas>
      <p style="margin-top:10px"><a href="#/provinsi">Lihat semua 12 provinsi terbesar →</a></p>
    </div>
  </div>
  <div class="grid two" style="margin-top:16px">
    <div class="card">
      <h2>Pertumbuhan ekonomi triwulanan</h2>
      <p class="note">% year-on-year · BPS. Triwulan III-2026 menjadi triwulan III terkuat sejak 2022.</p>
      <canvas class="chart" id="ch-q" data-h="240"></canvas>
    </div>
    <div class="card">
      <h2>Rilis terbaru</h2>
      <ul class="release-list">
        ${RELEASES.map((r) => `<li><span class="r-date">${r.date} · ${r.source}</span>${r.title}</li>`).join('')}
      </ul>
    </div>
  </div>`;
}

const state = { provQuery: '', provIsland: 'Semua', provSort: 'pop', provDir: -1, selected: null };

function provinsiPage() {
  const islands = ['Semua', ...new Set(PROVINCES.map((p) => p.island))];
  return `
  <div class="page-head">
    <div class="eyebrow">38 provinsi · 2024</div>
    <h1>Provinsi</h1>
    <p class="lede">Dua belas provinsi terpadat di Indonesia — bersama-sama dihuni sekitar
    tiga perempat penduduk. Klik baris tabel untuk melihat detail provinsi, cari
    berdasarkan nama, atau saring berdasarkan pulau. Urutkan dengan mengklik judul kolom.</p>
  </div>
  <div class="card">
    <div class="controls">
      <input type="search" id="prov-search" placeholder="Cari provinsi atau ibu kota…" value="${state.provQuery}" aria-label="Cari provinsi">
      <div class="chip-row" id="prov-islands">
        ${islands.map((is) => `<button class="chip${state.provIsland === is ? ' on' : ''}" data-island="${is}">${is}</button>`).join('')}
      </div>
    </div>
    <canvas class="chart" id="ch-provbar" data-h="230"></canvas>
    <div style="overflow-x:auto">
    <table id="prov-table">
      <thead><tr>
        <th><button data-sort="name">Provinsi ${state.provSort === 'name' ? (state.provDir === 1 ? '▲' : '▼') : ''}</button></th>
        <th><button data-sort="island">Pulau ${state.provSort === 'island' ? (state.provDir === 1 ? '▲' : '▼') : ''}</button></th>
        <th class="num"><button data-sort="pop">Penduduk (2024) ${state.provSort === 'pop' ? (state.provDir === 1 ? '▲' : '▼') : ''}</button></th>
        <th class="num"><button data-sort="share">Pangsa ${state.provSort === 'share' ? (state.provDir === 1 ? '▲' : '▼') : ''}</button></th>
        <th class="num"><button data-sort="density">Kepadatan /km² ${state.provSort === 'density' ? (state.provDir === 1 ? '▲' : '▼') : ''}</button></th>
        <th>Ibu kota</th>
      </tr></thead>
      <tbody id="prov-body"></tbody>
    </table>
    </div>
    <p class="note" id="prov-count"></p>
    ${sourceNote('BPS, estimasi penduduk provinsi 2024; kepadatan dari estimasi BPS 2025. Total nasional 2024: 281,6 juta.')}
  </div>
  <div id="prov-detail" style="margin-top:16px"></div>`;
}

function filteredProvinces() {
  const q = state.provQuery.trim().toLowerCase();
  let list = PROVINCES.filter((p) =>
    (state.provIsland === 'Semua' || p.island === state.provIsland) &&
    (!q || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q)));
  const key = state.provSort;
  const val = (p) => (key === 'share' ? p.pop / 281600000 : p[key]);
  list = [...list].sort((a, b) => {
    const va = val(a), vb = val(b);
    return (va < vb ? -1 : va > vb ? 1 : 0) * state.provDir;
  });
  return list;
}
function renderProvTable() {
  const list = filteredProvinces();
  const body = document.getElementById('prov-body');
  if (!body) return;
  body.innerHTML = list.map((p) => {
    const share = (p.pop / 281600000 * 100);
    return `<tr class="clickable${state.selected === p.name ? ' selected' : ''}" data-prov="${p.name}">
      <td><strong>${p.name}</strong></td><td>${p.island}</td>
      <td class="num">${fmt(p.pop)}</td>
      <td class="num">${share.toFixed(1).replace('.', ',')}%</td>
      <td class="num">${fmt(p.density)}</td><td>${p.capital}</td></tr>`;
  }).join('') || `<tr><td colspan="6">Tidak ada provinsi yang cocok dengan pencarian.</td></tr>`;
  document.getElementById('prov-count').textContent =
    `Menampilkan ${list.length} dari 12 provinsi terpadat · gabungan ${fmt(list.reduce((s, p) => s + p.pop, 0))} jiwa.`;
  const top = [...list].sort((a, b) => b.pop - a.pop).slice(0, 6);
  const cv = document.getElementById('ch-provbar');
  if (cv) barChart(cv, top.map((p) => p.name.replace('Jawa ', 'J.').replace('Sumatera ', 'Sum.').replace('Kalimantan ', 'Kal.').replace('Sulawesi ', 'Sul.')), top.map((p) => p.pop / 1e6), { color: '#123a6d', decimals: 0, valueLabels: top.map((p) => (p.pop / 1e6).toFixed(1).replace('.', ',') + ' jt') });
  body.querySelectorAll('tr[data-prov]').forEach((tr) => {
    tr.addEventListener('click', () => {
      state.selected = tr.dataset.prov;
      renderProvTable();
      const p = PROVINCES.find((x) => x.name === state.selected);
      const share = (p.pop / 281600000 * 100).toFixed(1).replace('.', ',');
      document.getElementById('prov-detail').innerHTML = `
        <div class="detail-box">
          <h3>${p.name} — ${p.capital}</h3>
          <p><strong>${fmt(p.pop)} jiwa</strong> (${share}% penduduk Indonesia, estimasi BPS 2024),
          kepadatan <strong>${fmt(p.density)} jiwa/km²</strong>, pulau ${p.island}.
          ${p.name === 'DKI Jakarta' ? 'Jakarta adalah provinsi terpadat di Indonesia — sekitar 16.400 jiwa per km².' : ''}
          ${p.name === 'Jawa Barat' ? 'Jawa Barat adalah provinsi terpadat: 52,21 juta penduduk tercatat Dukcapil per Juni 2026.' : ''}</p>
          <p class="note">Sumber: BPS 2024; Dukcapil, 30 Juni 2026.</p>
        </div>`;
      document.getElementById('prov-detail').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  });
}

function demografiPage() {
  return `
  <div class="page-head">
    <div class="eyebrow">Kependudukan · BPS &amp; PBB</div>
    <h1>Demografi</h1>
    <p class="lede">Indonesia muda dan makin urban: usia median 30,7 tahun, 60% penduduk
    tinggal di kota, dan 106 juta penduduk berusia 17–40 tahun. Penduduk bertambah
    sekitar 2,1 juta jiwa per tahun dan diproyeksikan melewati 300 juta sekitar 2031.</p>
  </div>
  <div class="grid two">
    <div class="card">
      <h2>Pertumbuhan penduduk 2015–2026</h2>
      <p class="note">Juta jiwa · BPS. 2025–2026: angka sementara / proyeksi.</p>
      <canvas class="chart" id="ch-pop2" data-h="260"></canvas>
      <div class="legend"><span><i style="background:#123a6d"></i>Penduduk (juta)</span></div>
    </div>
    <div class="card">
      <h2>Profil penduduk</h2>
      <ul class="stat-list">
        <li><span>Usia median</span><b>${DEMO.medianAge.toString().replace('.', ',')} tahun</b></li>
        <li><span>Angka kelahiran (TFR)</span><b>${DEMO.fertility.toString().replace('.', ',')} anak per perempuan</b></li>
        <li><span>Penduduk perkotaan</span><b>${DEMO.urbanShare.toString().replace('.', ',')}% (${DEMO.urbanPop.toString().replace('.', ',')} jt jiwa)</b></li>
        <li><span>Usia 17–40 tahun</span><b>${DEMO.youth1740.toString().replace('.', ',')} jt (${DEMO.youthShare.toString().replace('.', ',')}%)</b></li>
        <li><span>Indeks Pembangunan Manusia</span><b>${DEMO.hdi.toString().replace('.', ',')} — peringkat ${DEMO.hdiRank} dunia (2023)</b></li>
        <li><span>Rasio Gini</span><b>${DEMO.gini.toString().replace('.', ',')} (Mar 2026; Sep 2025: ${DEMO.giniPrev.toString().replace('.', ',')})</b></li>
        <li><span>Kemiskinan ekstrem</span><b>${DEMO.extremePoverty.toString().replace('.', ',')}% (Sep 2025)</b></li>
      </ul>
      ${sourceNote('BPS; UN World Population Prospects 2024; UNDP Human Development Report 2023/24.')}
    </div>
  </div>
  <div class="grid two" style="margin-top:16px">
    <div class="card">
      <h2>Kota-kota terbesar</h2>
      <p class="note">Jiwa · GeoNames, 2026 (batas administratif kota).</p>
      <table><thead><tr><th>#</th><th>Kota</th><th>Provinsi</th><th class="num">Penduduk</th></tr></thead>
      <tbody>${CITIES.map((c, i) => `<tr><td>${i + 1}</td><td><strong>${c.name}</strong></td><td>${c.province}</td><td class="num">${fmt(c.pop)}</td></tr>`).join('')}</tbody></table>
    </div>
    <div class="card">
      <h2>Dua cara menghitung penduduk</h2>
      <p><b>BPS — 287,2 juta (proyeksi 2026).</b> Dihitung dari sensus 2020 dan survei
      antar-sensus, diproyeksikan tiap tahun. Ini angka yang dipakai untuk PDB per kapita dan indikator resmi.</p>
      <p><b>Dukcapil — 290,13 juta (30 Juni 2026).</b> Menghitung penduduk yang tercatat
      dalam administrasi kependudukan (NIK dan kartu keluarga). Angka ini selalu sedikit lebih tinggi.</p>
      <p><b>55,81% penduduk tinggal di Jawa</b> (Dukcapil, Desember 2025) — tiga provinsi
      terpadat saja (Jawa Barat, Jawa Timur, Jawa Tengah) dihuni sekitar 133 juta orang.</p>
      <div class="callout"><b>Bonus demografi:</b> dengan usia median 30,7 tahun dan 36,9% penduduk
      berusia 17–40 tahun, Indonesia berada di tengah jendela bonus demografi — angkatan kerja besar yang
      puncaknya diperkirakan sekitar 2030-an.</div>
    </div>
  </div>`;
}

function ekonomiPage() {
  return `
  <div class="page-head">
    <div class="eyebrow">PDB · Inflasi · Ketenagakerjaan</div>
    <h1>Ekonomi</h1>
    <p class="lede">PDB 2025 mencapai Rp 23.821,1 triliun dengan pertumbuhan 5,11% — dan
    laju itu berlanjut: 5,61% pada triwulan I-2026, 5,29% pada triwulan II, dan 5,47%
    pada triwulan III-2026, triwulan III terkuat sejak 2022.</p>
  </div>
  <div class="grid two">
    <div class="card">
      <h2>PDB harga berlaku &amp; pertumbuhan</h2>
      <p class="note">Rp triliun (batang) dan % y-on-y (angka di atas batang) · BPS.</p>
      <canvas class="chart" id="ch-gdp" data-h="260"></canvas>
      <ul class="stat-list" style="margin-top:8px">
        <li><span>PDB per kapita 2025</span><b>Rp 83,7 jt · US$ 5.083</b></li>
        <li><span>PDB per kapita 2024</span><b>Rp 78,6 jt · US$ 4.960</b></li>
        <li><span>PDB per kapita 2023</span><b>Rp 75,0 jt · US$ 4.920</b></li>
      </ul>
    </div>
    <div class="card">
      <h2>Pertumbuhan triwulanan (y-on-y)</h2>
      <p class="note">% · BPS. Januari–September 2026 tumbuh 5,45% (c-to-c).</p>
      <canvas class="chart" id="ch-q2" data-h="260"></canvas>
      <div class="callout"><b>Penggerak III-2026:</b> konsumsi rumah tangga +5,04% (menyumbang
      2,62 poin), investasi +6,06%, belanja pemerintah +8,95%. Manufaktur tumbuh 5,87%.</div>
    </div>
  </div>
  <div class="grid two" style="margin-top:16px">
    <div class="card">
      <h2>Struktur PDB menurut lapangan usaha, 2025</h2>
      <p class="note">Pangsa % PDB · BPS, 5 Februari 2026. Lima sektor terbesar = 63,92% PDB.</p>
      <canvas class="chart" id="ch-sector" data-h="240"></canvas>
      <div class="legend">${SECTORS.slice(0, 5).map((s, i) => `<span><i style="background:${COLORS[i]}"></i>${s.name}</span>`).join('')}</div>
    </div>
    <div class="card">
      <h2>Sektor terbesar &amp; pertumbuhannya</h2>
      <table><thead><tr><th>Sektor</th><th class="num">Pangsa</th><th class="num">Tumbuh 2025</th></tr></thead>
      <tbody>${SECTORS.map((s) => `<tr><td>${s.name}</td><td class="num"><strong>${pct(s.share)}</strong></td><td class="num">${s.growth === null ? '—' : (s.growth > 0 ? '+' : '') + pct(s.growth)}</td></tr>`).join('')}</tbody></table>
      <p class="note">Pertanian tumbuh 10,52% pada triwulan I-2025 (tertinggi dalam beberapa tahun) setelah
      hanya 0,67% pada 2024; pertambangan mengecil 0,66% seiring harga komoditas.</p>
    </div>
  </div>
  <div class="grid two" style="margin-top:16px">
    <div class="card">
      <h2>Pengangguran menurut pendidikan</h2>
      <p class="note">% angkatan kerja · Sakernas Agustus 2026, BPS. Lulusan SMK tertinggi: 8,20%.</p>
      <canvas class="chart" id="ch-edu" data-h="220"></canvas>
    </div>
    <div class="card">
      <h2>Pasar kerja, Agustus 2026</h2>
      <ul class="stat-list">
        <li><span>Angkatan kerja</span><b>${LABOUR.labourForce.toString().replace('.', ',')} jt orang</b></li>
        <li><span>Bekerja</span><b>${LABOUR.employed.toString().replace('.', ',')} jt (+1,44 jt setahun)</b></li>
        <li><span>Menganggur</span><b>${LABOUR.unemployed.toString().replace('.', ',')} jt (${pct(LABOUR.rate)})</b></li>
        <li><span>Tingkat partisipasi angkatan kerja</span><b>${pct(LABOUR.lfpr)} (2025: ${pct(LABOUR.lfprPrev)})</b></li>
        <li><span>Upah rata-rata buruh/karyawan</span><b>Rp ${LABOUR.avgWage.toString().replace('.', ',')} jt/bln (2025: Rp ${LABOUR.wagePrev.toString().replace('.', ',')} jt)</b></li>
        <li><span>Pekerja informal</span><b>57,93% dari yang bekerja</b></li>
        <li><span>Setengah menganggur</span><b>${pct(LABOUR.underemployment)} dari yang bekerja (12,85 jt)</b></li>
        <li><span>Pengangguran usia 15–24</span><b>${pct(LABOUR.youth1524)} (2025: ${pct(LABOUR.youthPrev)})</b></li>
      </ul>
      <p class="note">Inflasi Oktober 2026: ${pct(3.23)} y-on-y (IHK 112,56; 2022=100) — masih dalam
      sasaran Bank Indonesia 2,5% ±1%. BI-Rate: 5,75%.</p>
    </div>
  </div>`;
}

function perdaganganPage() {
  const surplus = (TRADE.exports - TRADE.imports).toFixed(1).replace('.', ',');
  return `
  <div class="page-head">
    <div class="eyebrow">Ekspor · Impor · Mitra dagang</div>
    <h1>Perdagangan</h1>
    <p class="lede">Indonesia mengekspor US$ 309,75 miliar pada 2024 — sawit, baja, mesin,
    dan LNG memimpin — dengan surplus perdagangan sekitar US$ 25 miliar. Tiongkok
    menyerap hampir seperempat ekspor.</p>
  </div>
  <div class="grid kpi" style="grid-template-columns:repeat(3,1fr)">
    <div class="card kpi-card"><div class="k-label">Ekspor 2024</div><div class="k-value">US$ ${TRADE.exports.toString().replace('.', ',')} M</div><div class="k-sub">Barang · BPS</div></div>
    <div class="card kpi-card"><div class="k-label">Impor 2024</div><div class="k-value">US$ ${TRADE.imports.toString().replace('.', ',')} M</div><div class="k-sub">Barang · BPS</div></div>
    <div class="card kpi-card"><div class="k-label">Neraca perdagangan</div><div class="k-value">+US$ ${surplus} M</div><div class="k-sub">Surplus 2024 · cadangan devisa US$ 146,8 M (Okt 2026)</div></div>
  </div>
  <div class="grid two" style="margin-top:16px">
    <div class="card">
      <h2>Mitra ekspor utama, 2024</h2>
      <p class="note">Pangsa % total ekspor · BPS.</p>
      <canvas class="chart" id="ch-partner" data-h="260"></canvas>
    </div>
    <div class="card">
      <h2>Barang ekspor utama</h2>
      <p class="note">Indonesia memasok sekitar 60% minyak sawit dunia dan 58% produksi tambang nikel dunia.</p>
      <div class="chip-row" style="margin-bottom:12px">
        ${TRADE.goods.map((g) => `<span class="chip" style="cursor:default">${g}</span>`).join('')}
      </div>
      <ul class="stat-list">
        <li><span>Ekspor batu bara 2025</span><b>US$ 24,48 M (turun 19,7%)</b></li>
        <li><span>Investasi terealisasi 2025</span><b>Rp 1.931,2 T (+12,7%)</b></li>
        <li><span>Investasi Q3-2026</span><b>Rp 528,7 T (+7,59%)</b></li>
        <li><span>Utang luar negeri / PDB</span><b>29,55% (Q1-2026)</b></li>
        <li><span>Utang pemerintah / PDB</span><b>38,6% (2025)</b></li>
        <li><span>Defisit APBN 2026 (proyeksi)</span><b>2,85% PDB (batas hukum 3%)</b></li>
      </ul>
    </div>
  </div>
  ${sourceNote('BPS; Bank Indonesia (SEKI); Kementerian Investasi/BKPM; Kementerian Keuangan. Angka 2024–2026 per rilis resmi masing-masing.')}
  <div class="callout" style="margin-top:16px"><b>Catatan:</b> surplus perdagangan menyempit pada
  pertengahan 2026 — pertumbuhan ekspor melambat mendekati nol sementara impor tumbuh 25–30% y-on-y,
  didorong barang konsumsi (+12,77%) dan barang modal (+12,22%).</div>`;
}

function sumberPage() {
  return `
  <div class="page-head">
    <div class="eyebrow">Transparansi data</div>
    <h1>Sumber Data &amp; Metodologi</h1>
    <p class="lede">Setiap angka di situs ini berasal dari publikasi resmi. Tidak ada angka
    yang dikarang: proyeksi diberi label proyeksi, dan setiap halaman mencantumkan
    sumber serta tanggal rilisnya.</p>
  </div>
  <div class="card">
    <h2>Sumber</h2>
    <table><thead><tr><th>Sumber</th><th>Data yang dipakai</th><th>Situs</th></tr></thead>
    <tbody>${SOURCES.map((s) => `<tr><td><strong>${s.name}</strong></td><td>${s.what}</td><td>${s.url}</td></tr>`).join('')}</tbody></table>
  </div>
  <div class="grid two-eq" style="margin-top:16px">
    <div class="card">
      <h2>Metodologi</h2>
      <p><b>Penduduk.</b> BPS menghitung penduduk dari Sensus Penduduk (tiap 10 tahun) dan
      Survei Penduduk Antar Sensus, lalu memproyeksikan tiap tahun. Dukcapil menghitung penduduk
      tercatat (NIK). Keduanya sah — keduanya ditampilkan berdampingan di halaman Demografi.</p>
      <p><b>PDB.</b> Harga berlaku (nominal) dan harga konstan (riil). Pertumbuhan y-on-y
      membandingkan triwulan dengan triwulan yang sama tahun sebelumnya; c-to-c membandingkan
      kumulatif Januari–periode berjalan dengan periode yang sama tahun lalu.</p>
      <p><b>Inflasi.</b> Perubahan Indeks Harga Konsumen (IHK, tahun dasar 2022=100) dibanding
      bulan yang sama tahun sebelumnya.</p>
      <p><b>Ketenagakerjaan.</b> Survei Angkatan Kerja Nasional (Sakernas), Agustus 2026:
      pengangguran terbuka = pencari kerja aktif / angkatan kerja.</p>
    </div>
    <div class="card">
      <h2>Vintage data</h2>
      <ul class="stat-list">
        <li><span>Penduduk</span><b>Proyeksi BPS 2026</b></li>
        <li><span>PDB &amp; pertumbuhan</span><b>BPS, 5 Nov 2026 (Q3)</b></li>
        <li><span>Inflasi</span><b>BPS, 2 Nov 2026 (Okt)</b></li>
        <li><span>Ketenagakerjaan</span><b>BPS, 5 Nov 2026 (Agu)</b></li>
        <li><span>Kemiskinan</span><b>BPS, Mar 2026</b></li>
        <li><span>Perdagangan</span><b>BPS, 2024</b></li>
        <li><span>Provinsi</span><b>BPS, estimasi 2024</b></li>
      </ul>
      <p class="note">Diperbarui 26 November 2026. Angka dapat direvisi BPS pada rilis berikutnya;
      halaman ini memakai angka rilis terakhir yang tersedia pada tanggal tersebut.</p>
      <p class="note">NusaData adalah proyek independen untuk bounty make.fun dan bukan situs resmi
      pemerintah. Nama, logo, dan desain situs ini asli; data statistiknya milik publikasi sumbernya.</p>
    </div>
  </div>`;
}

// ---------- router ----------
const ROUTES = {
  '': { page: homePage, nav: 'home', after: drawHome },
  'provinsi': { page: provinsiPage, nav: 'provinsi', after: drawProvinsi },
  'demografi': { page: demografiPage, nav: 'demografi', after: drawDemografi },
  'ekonomi': { page: ekonomiPage, nav: 'ekonomi', after: drawEkonomi },
  'perdagangan': { page: perdaganganPage, nav: 'perdagangan', after: drawPerdagangan },
  'sumber': { page: sumberPage, nav: 'sumber', after: null },
};

function drawHome() {
  lineChart(document.getElementById('ch-pop'), POP_SERIES.map((p) => String(p.year)), POP_SERIES.map((p) => p.pop), { format: (v) => v.toFixed(0) + ' jt', lastLabel: '287,2 jt (2026)' });
  const top5 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 5);
  barChart(document.getElementById('ch-prov'), top5.map((p) => p.name.replace('Jawa ', 'J.')), top5.map((p) => p.pop / 1e6), { color: '#0e7c7b', decimals: 0, valueLabels: top5.map((p) => (p.pop / 1e6).toFixed(1).replace('.', ',') + ' jt') });
  barChart(document.getElementById('ch-q'), QUARTERLY_GROWTH.map((q) => q.q), QUARTERLY_GROWTH.map((q) => q.v), { color: '#123a6d', decimals: 1, valueLabels: QUARTERLY_GROWTH.map((q) => pct(q.v)) });
}
function drawProvinsi() {
  renderProvTable();
  const search = document.getElementById('prov-search');
  search.addEventListener('input', () => { state.provQuery = search.value; renderProvTable(); });
  document.getElementById('prov-islands').addEventListener('click', (e) => {
    const b = e.target.closest('[data-island]');
    if (!b) return;
    state.provIsland = b.dataset.island;
    document.querySelectorAll('#prov-islands .chip').forEach((c) => c.classList.toggle('on', c.dataset.island === state.provIsland));
    renderProvTable();
  });
  document.getElementById('prov-table').addEventListener('click', (e) => {
    const b = e.target.closest('[data-sort]');
    if (!b) return;
    const key = b.dataset.sort;
    if (state.provSort === key) state.provDir *= -1;
    else { state.provSort = key; state.provDir = key === 'name' || key === 'island' ? 1 : -1; }
    view.innerHTML = provinsiPage();
    drawProvinsi();
  });
}
function drawDemografi() {
  lineChart(document.getElementById('ch-pop2'), POP_SERIES.map((p) => String(p.year)), POP_SERIES.map((p) => p.pop), { format: (v) => v.toFixed(0) + ' jt', lastLabel: '287,2 jt (2026)' });
}
function drawEkonomi() {
  barChart(document.getElementById('ch-gdp'), GDP_SERIES.map((g) => String(g.year)), GDP_SERIES.map((g) => g.nominal / 1000), { color: '#123a6d', decimals: 0, valueLabels: GDP_SERIES.map((g) => 'Rp ' + g.nominal.toLocaleString('id-ID') + ' T · +' + pct(g.growth)) });
  barChart(document.getElementById('ch-q2'), QUARTERLY_GROWTH.map((q) => q.q), QUARTERLY_GROWTH.map((q) => q.v), { color: '#0e7c7b', decimals: 1, valueLabels: QUARTERLY_GROWTH.map((q) => pct(q.v)) });
  const top5 = SECTORS.slice(0, 5);
  const other = 100 - top5.reduce((s, x) => s + x.share, 0);
  donutChart(document.getElementById('ch-sector'), [
    ...top5.map((s) => ({ value: s.share })),
    { value: other },
  ].map((it, i) => ({ ...it, center: i === 0 ? '63,92%' : it.center, centerSub: i === 0 ? '5 sektor teratas' : it.centerSub })));
  barChart(document.getElementById('ch-edu'), LABOUR.byEducation.map((e) => e.level.split(' (')[0]), LABOUR.byEducation.map((e) => e.rate), { color: '#c98f1b', decimals: 1, valueLabels: LABOUR.byEducation.map((e) => pct(e.rate)) });
}
function drawPerdagangan() {
  barChart(document.getElementById('ch-partner'), TRADE.partners.map((p) => p.name), TRADE.partners.map((p) => p.share), { color: '#123a6d', decimals: 0, valueLabels: TRADE.partners.map((p) => pct(p.share)) });
}

function render() {
  const hash = (location.hash || '#/').replace(/^#\/?/, '').split('?')[0];
  const route = ROUTES[hash] || ROUTES[''];
  view.innerHTML = route.page();
  document.querySelectorAll('.nav a').forEach((a) => a.classList.toggle('active', a.dataset.nav === route.nav));
  if (route.after) route.after();
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', render);
render();
