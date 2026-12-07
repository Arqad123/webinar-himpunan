require('dotenv').config();
const express = require('express');
const os = require('os');
const kelas = require('./kelas.json');

const app = express();
require('./lib/auth')(app, { brand: 'HMJ Teknik Informatika', warna: '#1d4ed8', slogan: 'Tiga sesi bersama praktisi industri. Gratis dan bersertifikat.', loginBg: '', aksi: {} });
app.use(express.static(require('path').join(__dirname, 'public')));
const PORT = process.env.WEB_PORT || 4004;
const HOST = process.env.WEB_HOST || '0.0.0.0';
const NC = (process.env.NEXTCLOUD_URL || '').replace(/\/$/, '');
const F1 = `${NC}/index.php/apps/files/?dir=/${process.env.FOLDER_1}`;
const F2 = `${NC}/index.php/apps/files/?dir=/${process.env.FOLDER_2}`;

function halaman(crumb, isi) {
  return `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>HMJ Teknik Informatika</title><link rel="stylesheet" href="/style.css"></head><body>
  <div class="top"><div class="logo">HMJ Teknik Informatika<span>Portal Webinar</span></div><div class="who">peserta_01 &middot; replika <b>${os.hostname()}</b></div></div>${crumb === 'Beranda' ? `<section class="hero"><div class="hin"><div><h2>Webinar Desember 2026</h2><p>Tiga sesi bersama praktisi industri. Gratis dan bersertifikat.</p><div class="chips"><span>3 sesi</span><span>Online via Zoom</span><span>E-sertifikat</span></div></div><svg viewBox="0 0 150 150"><rect x="55" y="15" width="40" height="70" rx="20"/><path d="M35 70a40 40 0 0 0 80 0" fill="none" stroke="#fff" stroke-width="8"/><rect x="71" y="110" width="8" height="20"/><rect x="50" y="128" width="50" height="8" rx="4"/></svg></div></section>` : ''}
  <div class="crumb">${crumb}</div><div class="wrap"><div>${isi}</div><div>
    <div class="blk"><h4>Berkas</h4><a href="${F1}" target="_blank">Slide pemateri</a><a href="${F2}" target="_blank">Unduh sertifikat</a></div>
    <div class="blk"><h4>Info</h4>Link Zoom dikirim H-1.</div></div></div></body></html>`;
}

app.get('/', (req, res) => {
  const daftar = kelas.map(m => `<a class="course" href="/k/${m.kode}"><span class="k">${m.kode}</span>
    <span><b>${m.nama}</b><small>${m.ket} &middot; ${m.sesi.length} sesi</small></span></a>`).join('');
  res.send(halaman('Beranda', `<h1>Agenda webinar</h1>${daftar}`));
});

app.get('/k/:kode', (req, res) => {
  const m = kelas.find(x => x.kode === req.params.kode);
  if (!m) return res.status(404).send(halaman('<a href="/">Beranda</a>', '<div class="err">Data tidak ditemukan.</div>'));
  const sesi = m.sesi.map((s, i) => `<div class="week"><span class="n">Sesi ${i + 1}</span><span class="t">${s}</span><a href="${F1}" target="_blank">Materi</a></div>`).join('');
  res.send(halaman(`<a href="/">Beranda</a> / ${m.nama}`, `<h1>${m.nama}</h1>${sesi}<a class="btn" href="${F2}" target="_blank">Unduh sertifikat</a>`));
});

app.get('/health', (req, res) => res.json({ status: 'ok', replika: os.hostname() }));
app.listen(PORT, HOST, () => console.log(`HMJ Teknik Informatika berjalan di http://${HOST}:${PORT}`));
