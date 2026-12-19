# Panduan Instalasi — Petualangan Kelas 5

Backend = Google Apps Script (file `Kode.gs`, diberikan terpisah). Frontend = folder ini, dipublikasikan ke GitHub Pages.

## BAGIAN A — Pasang backend (Google Apps Script)
**Opsi 1 (disarankan, skor lama tetap aman):** buka Spreadsheet lama → Extensions → Apps Script. Hapus isi `Code.gs`, tempel isi `Kode.gs`. Hapus file `Index.html` lama. Simpan, lalu jalankan `setupDatabase` (sekali).
**Opsi 2 (baru):** script.google.com → New project → tempel `Kode.gs` → jalankan `setupAppEnvironment` **sekali saja** (membuat folder + spreadsheet otomatis).

Deploy: Deploy → **Manage deployments** → ikon pensil → Version: **New version** → Execute as: **Me** → Who has access: **Anyone** → Deploy. (Bila deployment baru: New deployment → Web app, pengaturan sama.) Salin URL berakhiran `/exec`.
Uji: buka `URL/exec?action=papanSkor&game=mobil` di browser → harus muncul JSON `{"success":true,...}`.

## BAGIAN B — Isi alamat server (WAJIB sebelum push pertama)
Buka `js/config.js`, ganti `GANTI_DENGAN_URL_EXEC` dengan URL `/exec` tadi (tetap di dalam tanda kutip), simpan.

## BAGIAN C — Deploy ke GitHub Pages (lewat terminal)
1. **Install Git:** unduh dari https://git-scm.com/downloads, instal dengan pilihan bawaan. Cek: `git --version`.
2. **Akun GitHub:** daftar di https://github.com.
3. **Atur identitas:**
   ```
   git config --global user.name "Nama Anda"
   git config --global user.email "email@anda.com"
   ```
4. **Buat repository:** github.com → New → nama `petualangan-kelas-5`, **Public**, JANGAN centang README → Create.
5. **Ekstrak ZIP**, lalu buka terminal di folder **`petualangan-kelas-5`** (folder yang langsung berisi `index.html`):
   ```
   cd path/ke/petualangan-kelas-5
   ```
6. **Verifikasi** (wajib): `dir` (Windows) atau `ls -a` (Mac/Linux) harus menampilkan `index.html`, `css`, `js`, `img`. Jika tidak, Anda di folder yang salah.
7. **Push:**
   ```
   git init
   git add .
   git commit -m "Versi pertama"
   git branch -M main
   git remote add origin https://github.com/USERNAME/petualangan-kelas-5.git
   git push -u origin main
   ```
   Saat diminta password, tempel **Personal Access Token**: GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic) → Generate new token → centang scope `repo` → salin token (hanya tampil sekali).
8. **Aktifkan Pages:** repo → Settings → Pages → Source: *Deploy from a branch* → Branch `main` / `(root)` → Save → centang **Enforce HTTPS**.
9. Tunggu 1–3 menit. Alamat web: `https://USERNAME.github.io/petualangan-kelas-5/`

## Update / redeploy
Di folder yang sama:
```
git add .
git commit -m "Update"
git push
```
Lalu buka web dan tekan **Ctrl+Shift+R**.

## Pemecahan masalah
| Gejala | Penyebab | Solusi |
|---|---|---|
| 404 di GitHub Pages | `index.html` tidak di root repo | Ulangi langkah 5–6 dari folder yang benar |
| Authentication failed | Memakai password akun | Pakai Personal Access Token (scope `repo`) |
| `remote origin already exists` | Sudah pernah ditambahkan | `git remote set-url origin URL` |
| Papan skor "Alamat server belum diatur" | `GAS_URL` belum diisi | Isi `js/config.js`, add/commit/push |
| Skor gagal tersimpan / CORS | Deploy bukan "Anyone" atau belum New version | Deploy ulang sebagai New version, akses Anyone |
| Perubahan tidak tampak | Cache browser | Ctrl+Shift+R |
