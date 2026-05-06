// ============================================================
//  BPS Rekap Absensi – App Logic
// ============================================================

let currentData = DATA_APRIL2026;

// ---- CELL CONFIG ----
const CELL_CFG = {
  'v':    { cls:'c-v',    label:'✓',     full:'Hadir' },
  'TK':   { cls:'c-tk',   label:'TK',    full:'Tanpa Keterangan' },
  'CT':   { cls:'c-ct',   label:'CT',    full:'Cuti' },
  'CTSW': { cls:'c-ctsw', label:'CTSW',  full:'Cuti Setengah Hari' },
  'PD':   { cls:'c-pd',   label:'PD',    full:'Perjalanan Dinas' },
  'S':    { cls:'c-s',    label:'S',     full:'Sakit' },
  'TD':   { cls:'c-td',   label:'TD',    full:'Tugas Dinas Luar' },
  'TL':   { cls:'c-tl1',  label:'TL',    full:'Terlambat' },
  'TL1':  { cls:'c-tl1',  label:'TL1',   full:'Terlambat <30 mnt' },
  'TL2':  { cls:'c-tl2',  label:'TL2',   full:'Terlambat >30-60 mnt' },
  'TL3':  { cls:'c-tl3',  label:'TL3',   full:'Terlambat >60-90 mnt' },
  'TL4':  { cls:'c-tl4',  label:'TL4',   full:'Terlambat >90 mnt' },
  'PSW1': { cls:'c-psw1', label:'PSW1',  full:'Pulang Cepat ≤30 mnt' },
  'PSW2': { cls:'c-psw2', label:'PSW2',  full:'Pulang Cepat >30-60 mnt' },
  'PSW3': { cls:'c-psw3', label:'PSW3',  full:'Pulang Cepat >60-90 mnt' },
  'PSW4': { cls:'c-psw4', label:'PSW4',  full:'Tidak Absen Pulang' },
};

const LEGEND_ITEMS = [
  { cls:'c-v',    label:'Hadir',     key:'v' },
  { cls:'c-tk',   label:'TK (Alfa)', key:'TK' },
  { cls:'c-ct',   label:'Cuti',      key:'CT' },
  { cls:'c-pd',   label:'Perj. Dinas',key:'PD' },
  { cls:'c-tl1',  label:'TL1',       key:'TL1' },
  { cls:'c-tl2',  label:'TL2',       key:'TL2' },
  { cls:'c-tl3',  label:'TL3',       key:'TL3' },
  { cls:'c-tl4',  label:'TL4',       key:'TL4' },
  { cls:'c-psw1', label:'PSW1',      key:'PSW1' },
  { cls:'c-psw4', label:'PSW4',      key:'PSW4' },
  { cls:'c-s',    label:'Sakit',     key:'S' },
];

// ---- HELPERS ----
function isTL(code) { return code && (code === 'TL' || code.startsWith('TL')); }
function isPSW(code){ return code && code.startsWith('PSW'); }
function isHadir(code){ return code === 'v' || isTL(code) || isPSW(code) || code === 'S'; }

function calcStats(emp) {
  const vals = Object.values(emp.att);
  return {
    hadir:  vals.filter(isHadir).length,
    tk:     vals.filter(v => v === 'TK').length,
    ct:     vals.filter(v => v === 'CT' || v === 'CTSW').length,
    pd:     vals.filter(v => v === 'PD').length,
    tl:     vals.filter(isTL).length,
    psw:    vals.filter(isPSW).length,
    s:      vals.filter(v => v === 'S').length,
  };
}

function getCfg(code) {
  return CELL_CFG[code] || { cls:'', label: code || '', full: code || '' };
}

function getDayName(day, bulan, tahun) {
  const d = new Date(tahun, bulan - 1, day);
  return ['Min','Sen','Sel','Rab','Kam','Jum','Sab'][d.getDay()];
}

// ---- PAGE NAVIGATION ----
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('page-' + name).classList.add('active');
  document.getElementById('nav-' + name).classList.add('active');
  if (name === 'dashboard') renderDashboard();
  if (name === 'rekap') { buildLegend(); buildHeader(); renderTable(); }
}

function changeBulan(val) {
  currentData = val === 'april2026' ? DATA_APRIL2026 : DATA_FEBRUARI2026;
  document.getElementById('hero-badge').textContent = currentData.label;
  const page = document.querySelector('.page.active').id.replace('page-', '');
  showPage(page);
}

// ===================== DASHBOARD =====================
function renderDashboard() {
  const data = currentData;
  document.getElementById('hero-badge').textContent = data.label;
  document.getElementById('hero-sub').textContent =
    `${data.pegawai.length} Pegawai · ${data.workDays.length} Hari Kerja`;

  // Stats
  let totHadir=0, totTK=0, totCT=0, totPD=0, totTL=0, totPSW=0, totS=0, penuh=0;
  data.pegawai.forEach(e => {
    const s = calcStats(e);
    totHadir+=s.hadir; totTK+=s.tk; totCT+=s.ct; totPD+=s.pd;
    totTL+=s.tl; totPSW+=s.psw; totS+=s.s;
    if (s.hadir === data.workDays.length) penuh++;
  });

  document.getElementById('stats-row').innerHTML = `
    <div class="stat-card">
      <div class="stat-label">Pegawai</div>
      <div class="stat-value" style="color:#1F3864">${data.pegawai.length}</div>
      <div class="stat-sub">Total pegawai</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Hari Kerja</div>
      <div class="stat-value" style="color:#1565C0">${data.workDays.length}</div>
      <div class="stat-sub">Hari efektif</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Hadir Penuh</div>
      <div class="stat-value" style="color:#2E7D32">${penuh}</div>
      <div class="stat-sub">Pegawai</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Total TK</div>
      <div class="stat-value" style="color:#B71C1C">${totTK}</div>
      <div class="stat-sub">Tanpa keterangan</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Total Terlambat</div>
      <div class="stat-value" style="color:#E65100">${totTL}</div>
      <div class="stat-sub">TL1–TL4</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Total PSW</div>
      <div class="stat-value" style="color:#33691E">${totPSW}</div>
      <div class="stat-sub">Pulang cepat</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Cuti</div>
      <div class="stat-value" style="color:#0D47A1">${totCT}</div>
      <div class="stat-sub">CT + CTSW</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Perj. Dinas</div>
      <div class="stat-value" style="color:#4A148C">${totPD}</div>
      <div class="stat-sub">Hari PD</div>
    </div>
  `;

  renderDonut(totHadir, totTK, totCT, totPD, totS);
  renderBarChart();
  renderAlerts();
}

function renderDonut(hadir, tk, ct, pd, s) {
  const canvas = document.getElementById('chart-donut');
  const ctx = canvas.getContext('2d');
  const total = hadir + tk + ct + pd + s;
  if (total === 0) return;

  const segments = [
    { val: hadir, color: '#4CAF50', label: 'Hadir' },
    { val: tk,    color: '#F44336', label: 'TK' },
    { val: ct,    color: '#2196F3', label: 'Cuti' },
    { val: pd,    color: '#9C27B0', label: 'Perj. Dinas' },
    { val: s,     color: '#E91E63', label: 'Sakit' },
  ].filter(s => s.val > 0);

  ctx.clearRect(0, 0, 200, 200);
  let startAngle = -Math.PI / 2;
  const cx = 100, cy = 100, r = 75, inner = 48;

  segments.forEach(seg => {
    const angle = (seg.val / total) * 2 * Math.PI;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, startAngle, startAngle + angle);
    ctx.closePath();
    ctx.fillStyle = seg.color;
    ctx.fill();

    // Inner white ring
    ctx.beginPath();
    ctx.arc(cx, cy, inner, 0, 2 * Math.PI);
    ctx.fillStyle = '#fff';
    ctx.fill();

    startAngle += angle;
  });

  // Center text
  ctx.fillStyle = '#212121';
  ctx.font = 'bold 18px Plus Jakarta Sans, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(total, cx, cy - 8);
  ctx.font = '10px Plus Jakarta Sans, sans-serif';
  ctx.fillStyle = '#9E9E9E';
  ctx.fillText('Total Hari', cx, cy + 10);

  // Legend
  document.getElementById('donut-legend').innerHTML = segments.map(s =>
    `<div class="donut-legend-item">
      <span class="donut-legend-dot" style="background:${s.color}"></span>
      <span class="donut-legend-label">${s.label}</span>
      <span class="donut-legend-count">${s.val}</span>
    </div>`
  ).join('');
}

function renderBarChart() {
  const data = currentData;
  const tlData = data.pegawai.map(e => ({
    name: e.name.split(',')[0],
    tl: calcStats(e).tl
  })).filter(e => e.tl > 0).sort((a,b) => b.tl - a.tl).slice(0, 20);

  const max = tlData.length > 0 ? Math.max(...tlData.map(e=>e.tl)) : 1;

  const colors = ['#F44336','#FF5722','#FF9800','#FFC107','#FFEB3B'];
  const getColor = (tl) => tl >= 5 ? colors[0] : tl >= 4 ? colors[1] : tl >= 3 ? colors[2] : tl >= 2 ? colors[3] : colors[4];

  document.getElementById('bar-wrap').innerHTML = tlData.length === 0
    ? '<p style="color:#9E9E9E;font-size:13px;padding:16px">Tidak ada keterlambatan bulan ini 🎉</p>'
    : tlData.map(e => `
      <div class="bar-item">
        <span class="bar-name" title="${e.name}">${e.name}</span>
        <div class="bar-track">
          <div class="bar-fill" style="width:${(e.tl/max*100).toFixed(1)}%;background:${getColor(e.tl)}"></div>
        </div>
        <span class="bar-count" style="color:${getColor(e.tl)}">${e.tl}</span>
      </div>
    `).join('');
}

function renderAlerts() {
  const data = currentData;
  const alerts = data.pegawai.filter(e => {
    const s = calcStats(e);
    return s.tk > 0 || s.tl >= 3;
  });

  document.getElementById('alert-grid').innerHTML = alerts.length === 0
    ? '<p style="color:#9E9E9E;font-size:13px">Tidak ada pegawai dengan TK atau TL ≥ 3 bulan ini ✅</p>'
    : alerts.map(e => {
        const s = calcStats(e);
        const chips = [];
        if (s.tk > 0) chips.push(`<span class="chip chip-tk">TK: ${s.tk}</span>`);
        if (s.tl > 0) chips.push(`<span class="chip chip-tl">TL: ${s.tl}</span>`);
        return `<div class="alert-card">
          <div class="alert-card-name" title="${e.name}">${e.name}</div>
          <div class="alert-card-chips">${chips.join('')}</div>
        </div>`;
      }).join('');
}

// ===================== REKAP TABLE =====================
function buildLegend() {
  document.getElementById('legend-row').innerHTML = LEGEND_ITEMS.map(item =>
    `<span class="leg-item"><span class="leg-dot ${item.cls}"></span>${item.label}</span>`
  ).join('');
}

function buildHeader() {
  const data = currentData;
  const dayHeaders = data.workDays.map(d => {
    const name = getDayName(d, data.bulan, data.tahun);
    return `<th class="th-day" title="${name} ${d}">${d}<br><small style="font-weight:400;opacity:.7">${name}</small></th>`;
  }).join('');

  document.getElementById('thead').innerHTML = `<tr>
    <th class="th-sticky th-no">No</th>
    <th class="th-sticky th-name">Nama Pegawai</th>
    ${dayHeaders}
    <th class="th-sum">Hadir</th>
    <th class="th-sum">TK</th>
    <th class="th-sum">CT</th>
    <th class="th-sum">PD</th>
    <th class="th-sum">TL</th>
    <th class="th-sum">PSW</th>
  </tr>`;
}

function renderTable() {
  const data = currentData;
  const q = (document.getElementById('search')?.value || '').toLowerCase();
  const f = document.getElementById('filter')?.value || '';

  let rows = data.pegawai.filter(e => {
    if (q && !e.name.toLowerCase().includes(q) && !e.nip.includes(q)) return false;
    const s = calcStats(e);
    if (f === 'tk')   return s.tk > 0;
    if (f === 'ct')   return s.ct > 0;
    if (f === 'pd')   return s.pd > 0;
    if (f === 'tl')   return s.tl > 0;
    if (f === 'psw')  return s.psw > 0;
    if (f === 'full') return s.hadir === data.workDays.length;
    return true;
  });

  const tbody = document.getElementById('tbody');

  if (rows.length === 0) {
    tbody.innerHTML = `<tr><td colspan="${data.workDays.length + 8}" style="padding:2rem;text-align:center;color:#9E9E9E">Tidak ada data yang sesuai</td></tr>`;
    updateFooter(0, data.pegawai.length);
    return;
  }

  tbody.innerHTML = rows.map((emp, i) => {
    const s = calcStats(emp);
    const cells = data.workDays.map(d => {
      const code = emp.att[d] || null;
      if (!code) return `<td class="c-empty">·</td>`;
      const cfg = getCfg(code);
      return `<td class="${cfg.cls}" title="${cfg.full}">${cfg.label}</td>`;
    }).join('');

    const hadirColor = s.hadir === data.workDays.length ? '#2E7D32' : (s.hadir < data.workDays.length * 0.9 ? '#B71C1C' : '#1F3864');

    return `<tr>
      <td class="td-no">${emp.no}</td>
      <td class="td-name" title="${emp.nip}">${emp.name}</td>
      ${cells}
      <td class="td-sum" style="color:${hadirColor}">${s.hadir}</td>
      <td class="td-sum" style="color:${s.tk>0?'#B71C1C':'#9E9E9E'}">${s.tk||'–'}</td>
      <td class="td-sum" style="color:${s.ct>0?'#0D47A1':'#9E9E9E'}">${s.ct||'–'}</td>
      <td class="td-sum" style="color:${s.pd>0?'#4A148C':'#9E9E9E'}">${s.pd||'–'}</td>
      <td class="td-sum" style="color:${s.tl>0?'#E65100':'#9E9E9E'}">${s.tl||'–'}</td>
      <td class="td-sum" style="color:${s.psw>0?'#33691E':'#9E9E9E'}">${s.psw||'–'}</td>
    </tr>`;
  }).join('');

  // Total row
  const totHadir = rows.reduce((a,e) => a + calcStats(e).hadir, 0);
  const totTK    = rows.reduce((a,e) => a + calcStats(e).tk, 0);
  const totCT    = rows.reduce((a,e) => a + calcStats(e).ct, 0);
  const totPD    = rows.reduce((a,e) => a + calcStats(e).pd, 0);
  const totTL    = rows.reduce((a,e) => a + calcStats(e).tl, 0);
  const totPSW   = rows.reduce((a,e) => a + calcStats(e).psw, 0);

  const dayCounts = data.workDays.map(d => {
    const cnt = rows.filter(e => isHadir(e.att[d])).length;
    return `<td style="font-size:10px">${cnt}</td>`;
  }).join('');

  tbody.innerHTML += `<tr class="row-total">
    <td class="td-no"></td>
    <td class="td-name">JUMLAH</td>
    ${dayCounts}
    <td>${totHadir}</td>
    <td>${totTK||'–'}</td>
    <td>${totCT||'–'}</td>
    <td>${totPD||'–'}</td>
    <td>${totTL||'–'}</td>
    <td>${totPSW||'–'}</td>
  </tr>`;

  updateFooter(rows.length, data.pegawai.length);
}

function updateFooter(shown, total) {
  document.getElementById('table-footer').innerHTML =
    `<span class="table-info">Menampilkan <b>${shown}</b> dari <b>${total}</b> pegawai</span>`;
}

// ===================== EXPORT EXCEL =====================
function exportExcel() {
  const data = currentData;
  const wb = XLSX.utils.book_new();

  // --- SHEET 1: REKAP DETAIL ---
  const s1 = [];
  s1.push([`REKAP PRESENSI PEGAWAI BPS KABUPATEN BANGKA`]);
  s1.push([`Bulan: ${data.label}`]);
  s1.push([]);

  const hdr = ['No', 'NIP', 'Nama Pegawai', ...data.workDays.map(d => d.toString()), 'Hadir', 'TK', 'CT', 'PD', 'TL', 'PSW', 'Sakit'];
  s1.push(hdr);

  data.pegawai.forEach(emp => {
    const s = calcStats(emp);
    const row = [emp.no, emp.nip, emp.name, ...data.workDays.map(d => {
      const c = emp.att[d];
      if (!c) return '';
      if (c === 'v') return 'H';
      return c;
    }), s.hadir, s.tk, s.ct, s.pd, s.tl, s.psw, s.s];
    s1.push(row);
  });

  const ws1 = XLSX.utils.aoa_to_sheet(s1);
  ws1['!cols'] = [
    {wch:4},{wch:14},{wch:30},
    ...data.workDays.map(()=>({wch:5})),
    {wch:6},{wch:5},{wch:5},{wch:5},{wch:5},{wch:5},{wch:6}
  ];
  XLSX.utils.book_append_sheet(wb, ws1, 'Rekap Detail');

  // --- SHEET 2: REKAPITULASI ---
  const s2 = [];
  s2.push([`REKAPITULASI ABSENSI PEGAWAI BPS KABUPATEN BANGKA`]);
  s2.push([`Bulan: ${data.label}`]);
  s2.push([`Jumlah Hari Kerja: ${data.workDays.length}`]);
  s2.push([]);
  s2.push(['No', 'NIP', 'Nama Pegawai', 'Hadir', 'TK', 'CT', 'PD', 'S', 'TL1', 'TL2', 'TL3', 'TL4', 'PSW1', 'PSW2', 'PSW3', 'PSW4', 'Keterangan']);

  data.pegawai.forEach(emp => {
    const vals = Object.values(emp.att);
    const hadir = vals.filter(isHadir).length;
    const row = [
      emp.no, emp.nip, emp.name, hadir,
      vals.filter(v=>v==='TK').length,
      vals.filter(v=>v==='CT'||v==='CTSW').length,
      vals.filter(v=>v==='PD').length,
      vals.filter(v=>v==='S').length,
      vals.filter(v=>v==='TL1').length,
      vals.filter(v=>v==='TL2').length,
      vals.filter(v=>v==='TL3').length,
      vals.filter(v=>v==='TL4').length,
      vals.filter(v=>v==='PSW1').length,
      vals.filter(v=>v==='PSW2').length,
      vals.filter(v=>v==='PSW3').length,
      vals.filter(v=>v==='PSW4').length,
      '',
    ];
    s2.push(row);
  });

  // Totals
  const tlast = ['', '', 'JUMLAH'];
  for (let i = 3; i <= 16; i++) {
    const col = s2.slice(5).reduce((a,r) => a + (Number(r[i])||0), 0);
    tlast.push(col);
  }
  tlast.push('');
  s2.push(tlast);

  const ws2 = XLSX.utils.aoa_to_sheet(s2);
  ws2['!cols'] = [{wch:4},{wch:14},{wch:30},{wch:7},{wch:5},{wch:5},{wch:5},{wch:5},{wch:6},{wch:6},{wch:6},{wch:6},{wch:7},{wch:7},{wch:7},{wch:7},{wch:20}];
  XLSX.utils.book_append_sheet(wb, ws2, 'Rekapitulasi');

  // --- SHEET 3: LEGENDA ---
  const s3 = [
    ['KETERANGAN KODE PRESENSI'],
    [],
    ['Kode', 'Keterangan', 'Detail'],
    ['H / v',  'Hadir',               'Hadir tepat waktu atau tidak terlambat'],
    ['TK',    'Tanpa Keterangan',     'Tidak hadir tanpa alasan / alfa'],
    ['CT',    'Cuti Tahunan/Besar',   '-'],
    ['CTSW',  'Cuti Setengah Hari',   '-'],
    ['PD',    'Perjalanan Dinas',     'Dinas luar kota'],
    ['S',     'Sakit',                'Sakit dengan keterangan dokter'],
    ['TD',    'Tugas Dinas Luar',     '-'],
    [],
    ['KETERLAMBATAN (dari jam 07:30)'],
    ['TL1', 'Terlambat < 30 menit',   'Jam masuk 07:31 – 07:59'],
    ['TL2', 'Terlambat > 30 s.d. 60 menit', 'Jam masuk 08:00 – 08:30'],
    ['TL3', 'Terlambat > 60 s.d. 90 menit', 'Jam masuk 08:31 – 09:00'],
    ['TL4', 'Terlambat > 90 menit',   'Jam masuk > 09:00'],
    [],
    ['PULANG SEBELUM WAKTUNYA (dari jam 16:00)'],
    ['PSW1', 'Pulang ≤ 30 menit lebih awal',    'Jam pulang 15:31 – 15:59'],
    ['PSW2', 'Pulang > 30 s.d. 60 menit lebih awal', 'Jam pulang 15:01 – 15:30'],
    ['PSW3', 'Pulang > 60 s.d. 90 menit lebih awal', 'Jam pulang 14:31 – 15:00'],
    ['PSW4', 'Tidak absen pulang',               '-'],
    [],
    ['CATATAN'],
    ['', 'Angka pangkat (¹²³) di PDF hanya menandai adanya keterlambatan,'],
    ['', 'bukan tingkat keterlambatannya. Tingkat TL ditentukan dari selisih jam masuk vs 07:30.'],
    ['', 'Kehadiran di hari libur/akhir pekan tidak dicatat (dianggap lembur).'],
  ];
  const ws3 = XLSX.utils.aoa_to_sheet(s3);
  ws3['!cols'] = [{wch:8},{wch:35},{wch:40}];
  XLSX.utils.book_append_sheet(wb, ws3, 'Legenda');

  const fname = `Rekap_Absen_${data.label.replace(' ','_')}.xlsx`;
  XLSX.writeFile(wb, fname);
}

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
  showPage('dashboard');
});
