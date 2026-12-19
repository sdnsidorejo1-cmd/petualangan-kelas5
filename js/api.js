// ===== API: komunikasi ke Google Apps Script (REST/JSON via fetch) =====
// Menggantikan pemanggilan lama lewat HtmlService. Antarmuka panggil(fn, ...args) tetap sama
// agar kode permainan tidak perlu diubah: resolve dengan data, reject dengan Error(pesan).
const API_TIMEOUT_MS = 20000;

async function apiKirim_(url, opsi) {
  if (!GAS_URL || GAS_URL.indexOf('GANTI_') === 0) {
    throw new Error('Alamat server belum diatur. Isi GAS_URL di js/config.js.');
  }
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), API_TIMEOUT_MS);
  try {
    const res = await fetch(url, Object.assign({ signal: ctl.signal, redirect: 'follow' }, opsi));
    const json = await res.json();
    if (!json || !json.success) throw new Error((json && json.message) || 'Gagal.');
    return json.data;
  } catch (e) {
    if (e.name === 'AbortError') throw new Error('Server terlalu lama menjawab. Coba lagi.');
    if (e instanceof TypeError) throw new Error('Gagal terhubung ke server.');
    throw e;
  } finally { clearTimeout(t); }
}

function apiGet(action, params) {
  const q = new URLSearchParams(Object.assign({ action: action }, params || {}));
  return apiKirim_(GAS_URL + '?' + q.toString(), { method: 'GET' });
}

function apiPost(action, data) {
  // text/plain agar tidak memicu CORS preflight (GAS tidak mendukung OPTIONS)
  return apiKirim_(GAS_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ action: action, data: data })
  });
}

function panggil(fn, ...a) {
  if (fn === 'publikPapanSkor') return apiGet('papanSkor', { game: a[0] });
  if (fn === 'publikSimpanSkor') return apiPost('simpanSkor', { nama: a[0], game: a[1], poin: a[2] });
  return Promise.reject(new Error('Perintah tidak dikenal.'));
}
