# Catatan Interaktif: Pemrograman Dasar (Pertemuan 9-13)

Deck slide interaktif untuk materi PHP, dibuat sebagai site statis (HTML + CSS + JS murni, tanpa backend), meniru model interaksi dari [algo2-rho.vercel.app](https://algo2-rho.vercel.app/) yang jadi referensi.

## File

- `index.html` : kerangka halaman (topbar, stage, bottombar, overlay)
- `style.css`  : semua styling
- `script.js`  : data materi + quiz, mesin slide, 5 demo interaktif

Cara pakai: buka `index.html` langsung dari browser (double-click), atau deploy ke Vercel/Netlify sebagai static site. Tanpa internet tetap jalan (tanpa dependency CDN), kecuali font Google (fallback system-ui).

## DESIGN (arah visual)

**Design Read:** deck catatan belajar untuk mahasiswa TI semester 1 (PHP), bahasa visual "kertas catatan hangat + aksen indigo PHP", dial **ENERGY 2 / RHYTHM 2 / MOTION 2**.

| Token | Nilai | Alasan (R-31) |
|---|---|---|
| `--paper` | `#f8f4ec` | Nuansa kertas catatan, beda dari SPA putih dingin |
| `--ink` | `#2b2620` | Tinta hangat, kontras AA |
| `--php` | `#6d6fb8` | Indigo identitas PHP, dipakai untuk CTA utama |
| Warna materi | teal/amber/indigo/terracotta/steel, satu per materi | Kode warna memisahkan 5 materi (fungsi hierarki, bukan dekorasi) |
| Font | Poppins (UI) + JetBrains Mono (kode) | Rounded friendly buat nada belajar santai; mono jelas untuk kode PHP |
| Ikon | emoji | Tanpa dependency CDN, jalan offline, tone playful |

Setiap teknik visual punya alasan tertulis: gradient lembut hanya di slide pembuka materi (menandai pergantian bab, R-01), kartu memakai top-bar warna materi (identitas motif), tanpa pill-badge generic, tanpa fake stats/testimonial.

### Dials

- ENERGY 2: cover dengan icon besar + statistik nyata (jumlah slide/soal dihitung dari data), bukan hiasan
- RHYTHM 2: tiap materi punya urutan tetap (kunci → konsep → kode → demo → tips → quiz) dengan variasi kecil di komposisi per slide
- MOTION 2: rise halus saat slide aktif, transisi geser track, demo interaktif yang digerakkan pengguna

## Aturan konten

- Semua materi disarikan dari 5 PPTX: Form & Input (P9), Validasi filter_var (P10), String (P11), File Handling (P12), Koneksi MySQL (P13)
- Soal quiz 25 butir (5/materi), sumber dari: kuis kilat di PPT, pertanyaan ujian konsep, dan variasi pemahaman
- Tidak ada em dash, tidak ada statistik fiktif; skor = hasil pengerjaan pengguna