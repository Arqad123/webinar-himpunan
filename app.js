require('dotenv').config();
const express = require('express');
const os = require('os');
const kelas = require('./kelas.json');

const app = express();
app.use(express.static(require('path').join(__dirname, 'public')));
const PORT = process.env.WEB_PORT || 4004;
const HOST = process.env.WEB_HOST || '0.0.0.0';
const NC = (process.env.NEXTCLOUD_URL || '').replace(/\/$/, '');
const F1 = `${NC}/index.php/apps/files/?dir=/${process.env.FOLDER_1}`;
const F2 = `${NC}/index.php/apps/files/?dir=/${process.env.FOLDER_2}`;

function halaman(crumb, isi) {
  return `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>HMJ Teknik Informatika</title><link rel="stylesheet" href="/style.css"></head><body>
  <div class="top"><div class="logo">HMJ Teknik Informatika<span>Portal Webinar</span></div><div class="who">peserta_01 &middot; replika <b>${os.hostname()}</b></div></div>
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
