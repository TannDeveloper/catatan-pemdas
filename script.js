/* ============================================================
   Catatan Interaktif: Pemrograman Dasar (Pertemuan 9-13)
   Data materi + mesin slide + 5 demo interaktif + quiz.
   ============================================================ */
"use strict";

/* ---------- helper ---------- */
const $ = s => document.querySelector(s);
const h = html => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/* ---------- highlight PHP sederhana ---------- */
function phpHl(code) {
  const e = esc(code);
  const re = /('[^']*'|"[^"]*")|(\/\/[^\n]*)|(\$[A-Za-z_][A-Za-z0-9_]*)|\b(?:echo|if|else|elseif|foreach|as|function|return|isset|empty|while|break|switch|case|exit|true|false|null|require_once|header|try|catch|new|list|and|or)\b|\b(?:strlen|strtoupper|strtolower|substr|trim|explode|implode|str_contains|str_replace|strpos|filter_var|in_array|count|fopen|fclose|fwrite|fread|fgets|filesize|file_exists|mysqli_connect|mysqli_query|mysqli_fetch_assoc|mysqli_prepare|mysqli_stmt_bind_param|mysqli_stmt_execute|mysqli_stmt_close|mysqli_report|mysqli_set_charset|var_dump|print_r|date|error_log)\b/g;
  return e.replace(re, m => {
    if (m.startsWith("'") || m.startsWith('"')) return '<span class="st">' + m + "</span>";
    if (m.startsWith("//")) return '<span class="cm">' + m + "</span>";
    if (m.startsWith("$")) return '<span class="vr">' + m + "</span>";
    return '<span class="fn">' + m + "</span>";
  });
}

/* ============================================================
   DATA MATERI
   ============================================================ */
const T = "Teknik Informatika · Politeknik Negeri Jember";

const MATERI = [
  {
    id: "m9", meet: "Pertemuan 9", title: "Form dan Input Data", color: "var(--m9)", icon: "📝",
    tagline: "Alur data dari form HTML ke PHP: GET vs POST, elemen input, dan pengamanan dasar.",
    keywords: [
      ["name", "Atribut input yang menjadi key di $_POST. Tanpa name, data tidak terkirim."],
      ["method", "Cara kirim data: 'get' tampil di URL, 'post' dikirim tersembunyi di body."],
      ["$_POST / $_GET", "Superglobal PHP yang menampung data form, berbentuk array asosiatif."],
      ["radio", "Pilih satu dari grup. Semua radio memakai name yang sama."],
      ["checkbox []", "Pilih banyak. name='hobi[]' agar PHP menerimanya sebagai array."],
      ["??? / isset()", "Radio/checkbox yang tidak dipilih tidak dikirim. ?? memberi nilai default."],
      ["htmlspecialchars()", "Mengubah < > menjadi teks aman saat ditampilkan, mencegah XSS."],
      ["casting", "Semua isian $_POST bertipe string. Pakai (int) untuk angka."]
    ],
    konsep: [
      {
        kind: "compare", title: "GET vs POST",
        lead: "Dua cara browser mengirim data form. Masing-masing punya tugasnya.",
        a: { t: "GET", rows: [["Data di URL", "proses.php?nama=Budi"], ["Cocok untuk", "pencarian, filter"], ["Superglobal", "$_GET"], ["Contoh", "form method='get'"]] },
        b: { t: "POST", rows: [["Data di body", "tidak tampil di URL"], ["Cocok untuk", "login, pendaftaran, data sensitif"], ["Superglobal", "$_POST"], ["Contoh", "form method='post'"]] },
        takeaway: "GET untuk mencari, POST untuk mengirim. Jangan kirim password lewat GET."
      },
      {
        kind: "flow", title: "Alur request dan response",
        lead: "Empat langkah dari form terisi sampai tampil hasilnya.",
        steps: [
          ["Browser", "Pengguna mengisi form HTML"],
          ["Submit", "Browser mengirim request ke server"],
          ["PHP", "Server membaca $_POST / $_GET"],
          ["Response", "Server mengirim HTML hasil olahan"]
        ],
        takeaway: "PHP hanya dijalankan server (Apache). Browser tidak pernah melihat kode PHP, hanya hasilnya."
      },
      {
        kind: "table", title: "Tiga elemen pilihan",
        lead: "Masing-masing cara kerjanya berbeda, name-nya juga beda.",
        head: ["Elemen", "Cara kerja", "Atribut name"],
        rows: [
          ["Radio", "Pilih satu saja dari grup", "name='gender' (sama semua)"],
          ["Checkbox jamak", "Pilih banyak, diterima sebagai array", "name='hobi[]'"],
          ["Select (dropdown)", "Kirim value dari option terpilih", "name='prodi'"]
        ],
        takeaway: "Checkbox jamak wajib [] di name-nya, kalau tidak hanya satu nilai yang terkirim."
      }
    ],
    kode: [
      { file: "form1.html", title: "Form sederhana", code: `<!-- form1.html -->
<form action="proses1.php" method="post">
  <label for="nama">Nama:</label>
  <input type="text" id="nama" name="nama">

  <label for="umur">Umur:</label>
  <input type="number" id="umur" name="umur">

  <button type="submit">Kirim</button>
</form>`.trim(),
        notes: ["label for = id: klik label, kursor pindah ke input", "type='number' dan 'email' memberi validasi bawaan browser", "name wajib ada, menjadi key $_POST"] },
      { file: "proses1.php", title: "Menangkap dan menampilkan", code: `<?php
$nama = $_POST['nama'];
$umur = $_POST['umur'];

echo "Nama: $nama <br>";
echo "Umur: $umur tahun <br>";

if ($umur >= 17) {
    echo "Status: Dewasa";
} else {
    echo "Status: Di bawah umur";
}`.trim(),
        notes: ["Semua nilai $_POST bertipe string: (int) untuk angka.", "Hapus name di satu input, muncul Undefined array key", "Coba var_dump($_POST); untuk melihat isi array-nya"] }
    ],
    demo: {
      type: "post", title: "Simulasi: dari form ke $_POST",
      lead: "Isi form seperti pengguna, lalu lihat bagaimana PHP menerimanya."
    },
    tips: {
      title: "Jebakan yang sering terjadi", icon: "⚠️",
      items: [
        ["Lupa atribut name", "Input tanpa name tidak terkirim, muncul Undefined array key."],
        ["Typo pada key", "$_POST['nma'] salah, seharusnya ['nama']."],
        ["Checkbox tanpa []", "Hanya nilai terakhir yang terkirim. Pakai name='hobi[]'."],
        ["Buka lewat file://", "PHP tidak jalan. Buka lewat http://localhost/pertemuan9/."],
        ["Lupa bersihkan input", "Selalu trim() + htmlspecialchars() sebelum ditampilkan."]
      ]
    },
    quiz: [
      { src: "kuis", q: "Apa yang terjadi pada input form yang TIDAK punya atribut name?", o: ["Data tetap terkirim otomatis", "Data tidak ikut terkirim, muncul Undefined array key saat diakses", "PHP mengisi nilai default", "Browser menampilkan error"], a: 1, why: "name menjadi key di $_POST. Tanpa name, PHP tidak menerima data itu sama sekali." },
      { src: "ujian", q: "Method mana yang cocok untuk form login dan pendaftaran?", o: ["GET, agar data terlihat di URL", "POST, karena data dikirim di body request", "GET, karena lebih cepat", "POST, tapi hanya untuk angka"], a: 1, why: "POST tidak menampilkan data di URL, cocok untuk data sensitif seperti password." },
      { src: "kuis", q: "Agar checkbox jamak diterima PHP sebagai array, name-nya ditulis?", o: ["name='hobi'", "name='hobi[]'", "name='[hobi]'", "name='hobi()'"], a: 1, why: "Tanda [] membuat PHP mengumpulkan semua nilai centang menjadi array $hobi." },
      { src: "ujian", q: "Radio yang TIDAK dipilih saat submit akan?", o: ["Terkirim dengan nilai kosong", "Terkirim dengan nilai '0'", "Tidak terkirim sama sekali", "Menyebabkan error fatal"], a: 2, why: "Elemen yang tidak dipilih tidak ikut dalam request. Gunakan ?? dan isset() untuk menanganinya." },
      { src: "variasi", q: "Fungsi yang mengubah input '<b>Halo</b>' menjadi teks aman (tidak dieksekusi browser) adalah?", o: ["trim()", "empty()", "htmlspecialchars()", "count()"], a: 2, why: "htmlspecialchars() mengubah < menjadi &lt;, sehingga script atau tag tidak dieksekusi (anti-XSS)." }
    ],
    latihan: [
      {
        judul: "Sapa pengunjung",
        soal: "Lengkapi fungsi sapa() agar menerima $nama dan $umur lalu MENGEMBALIKAN (return, bukan echo) teks persis: Halo Budi, kamu 19 tahun.",
        starter: `<?php
// Lengkapi fungsi sapa().
// Kembalikan (return) teks: Halo Budi, kamu 19 tahun.
function sapa($nama, $umur) {
    // TULIS KODE KAMU DI SINI
}

echo sapa("Budi", 19) . PHP_EOL;
echo sapa("Siti", 22);`,
        cek: { mode: "exact", expect: "Halo Budi, kamu 19 tahun.\nHalo Siti, kamu 22 tahun." },
        hint: "Pakai interpolasi string: \"Halo $nama, kamu $umur tahun.\" lalu return. Perhatikan titik dan koma di akhir kalimat.",
        solusi: `<?php
function sapa($nama, $umur) {
    return "Halo $nama, kamu $umur tahun.";
}

echo sapa("Budi", 19) . PHP_EOL;
echo sapa("Siti", 22);`
      },
      {
        judul: "Cek umur: dewasa atau belum",
        soal: "Lengkapi fungsi status() agar mengembalikan \"Dewasa\" jika $umur >= 17, selain itu \"Di bawah umur\".",
        starter: `<?php
function status($umur) {
    // TULIS KODE KAMU DI SINI
}

echo status(20) . PHP_EOL;
echo status(16) . PHP_EOL;
echo status(17);`,
        cek: { mode: "exact", expect: "Dewasa\nDi bawah umur\nDewasa" },
        hint: "Gunakan if ($umur >= 17) { return \"Dewasa\"; } else { return \"Di bawah umur\"; }",
        solusi: `<?php
function status($umur) {
    if ($umur >= 17) {
        return "Dewasa";
    }
    return "Di bawah umur";
}

echo status(20) . PHP_EOL;
echo status(16) . PHP_EOL;
echo status(17);`
      }
    ],
  },

  {
    id: "m10", meet: "Pertemuan 10", title: "Validasi Form dengan filter_var()", color: "var(--m10)", icon: "🧪",
    tagline: "Validasi dan sanitasi input, filter_var(), whitelist, dan praktik aman.",
    keywords: [
      ["Validasi", "Memeriksa data sesuai aturan. Hasilnya diterima atau ditolak."],
      ["Sanitasi", "Membersihkan karakter yang tidak diinginkan. Data tetap diproses."],
      ["filter_var()", "filter_var($nilai, $filter, $opsi). Gagal mengembalikan false."],
      ["FILTER_VALIDATE_EMAIL", "Memeriksa format email: 'budi@' akan ditolak."],
      ["min_range / max_range", "Options untuk membatasi rentang angka (misal umur 17-60)."],
      ["FILTER_NULL_ON_FAILURE", "Gagal jadi NULL, bukan false. Penting untuk BOOLEAN."],
      ["in_array(..., true)", "Whitelist radio/select: nilai harus ada di daftar yang diizinkan."],
      ["=== false", "Bandingkan ketat. Jangan pakai !, karena angka 0 itu valid."]
    ],
    konsep: [
      {
        kind: "compare", title: "Validasi vs Sanitasi",
        lead: "Dua hal berbeda yang sering tertukar. Keduanya penting.",
        a: { t: "Validasi", rows: [["Kerja", "Menerima atau menolak data"], ["Hasil", "true / false, atau nilai terkonversi"], ["Contoh", "filter_var('budi@', VALIDATE_EMAIL) → false"], ["Prinsip", "Jangan pernah percaya input pengguna"]] },
        b: { t: "Sanitasi", rows: [["Kerja", "Membersihkan karakter buruk"], ["Hasil", "Data tetap diproses, tapi bersih"], ["Contoh", "filter_var('Rp 1.500', SANITIZE_NUMBER_INT) → '1500'"], ["Prinsip", "Bersihkan sebelum simpan / proses"]] },
        takeaway: "Validasi menolak, sanitasi membersihkan. Server adalah penentu akhir."
      },
      {
        kind: "flow", title: "Alur validasi form",
        lead: "Pola baku yang dipakai di hampir semua form PHP.",
        steps: [
          ["Ambil input", "trim() dan ?? '' untuk nilai default"],
          ["Cek kosong", "=== '' untuk field wajib"],
          ["Cek format", "filter_var(), in_array()"],
          ["Catat error", "$errors['email'] = '...'"],
          ["Putuskan", "kosong: sukses, ada: tampil pesan"]
        ],
        takeaway: "Satu field satu pesan error, dan isian tidak hilang saat error."
      },
      {
        kind: "table", title: "Filter validasi populer",
        lead: "Pilih konstanta sesuai jenis data yang dicek.",
        head: ["Konstanta", "Memeriksa", "Contoh valid"],
        rows: [
          ["FILTER_VALIDATE_INT", "Bilangan bulat", "25"],
          ["FILTER_VALIDATE_FLOAT", "Bilangan desimal", "3.14"],
          ["FILTER_VALIDATE_EMAIL", "Alamat email", "budi@kampus.ac.id"],
          ["FILTER_VALIDATE_URL", "URL lengkap dengan skema", "https://php.net"],
          ["FILTER_VALIDATE_BOOLEAN", "true/false, yes/no, on/off, 1/0", "yes"],
          ["FILTER_VALIDATE_REGEXP", "Cocok dengan pola regex", "08123456789"]
        ],
        takeaway: "Hindari FILTER_SANITIZE_STRING: deprecated sejak PHP 8.1."
      }
    ],
    kode: [
      { file: "pendaftaran.php", title: "Aturan validasi per field", code: `// Nama: wajib, 3-50 karakter
if ($nama === "") {
    $errors['nama'] = "Nama wajib diisi.";
} elseif (strlen($nama) < 3 || strlen($nama) > 50) {
    $errors['nama'] = "Nama harus 3-50 karakter.";
}

// Email: wajib, format valid
if ($email === "") {
    $errors['email'] = "Email wajib diisi.";
} elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors['email'] = "Format email tidak valid.";
}

// Umur: bilangan bulat 17-60
$opsi = ["options" => ["min_range" => 17, "max_range" => 60]];
if (filter_var($umur, FILTER_VALIDATE_INT, $opsi) === false) {
    $errors['umur'] = "Umur harus angka 17-60.";
}

// Radio dan select: whitelist
if (!in_array($gender, $daftarGender, true)) {
    $errors['gender'] = "Pilih jenis kelamin.";
}`.trim(),
        notes: ["Wajib dulu, format kemudian: cek kosong sebelum cek format", "=== false, bukan !. Angka 0 valid tapi falsy", "in_array(..., true): parameter ketiga untuk perbandingan ketat"] }
    ],
    demo: {
      type: "filter", title: "Lab: coba filter_var() langsung",
      lead: "Pilih filter, isi nilai, lalu jalankan. Lihat hasilnya di PHP versi simulasi."
    },
    tips: {
      title: "Enam praktik terbaik", icon: "🛡️",
      items: [
        ["Selalu validasi di server", "Validasi browser hanya kenyamanan, mudah dilewati."],
        ["Whitelist untuk pilihan", "Cocokkan radio/select dengan in_array(..., true)."],
        ["Bandingkan === false", "Angka 0 valid tapi falsy. Jangan pakai !."],
        ["Periksa skema URL", "Lolos filter belum tentu aman. Izinkan hanya http dan https."],
        ["Validasi bukan pengganti escape", "Tetap pakai htmlspecialchars() saat menampilkan."],
        ["Hindari FILTER_SANITIZE_STRING", "Deprecated. Pakai htmlspecialchars()."]
      ]
    },
    quiz: [
      { src: "kuis", q: "filter_var('0', FILTER_VALIDATE_INT) mengembalikan?", o: ["false", "int(0)", "NULL", "true"], a: 1, why: "0 adalah bilangan bulat valid, dikembalikan sebagai int 0. Karena falsy, jangan cek dengan !, pakai === false." },
      { src: "ujian", q: "Manakah pasangan konsep yang BENAR?", o: ["Validasi: membersihkan data", "Sanitasi: menerima atau menolak data", "Validasi: menerima atau menolak data, Sanitasi: membersihkan data", "Keduanya sama saja"], a: 2, why: "Validasi menolak/menerima, sanitasi membersihkan. filter_var('budi@', VALIDATE_EMAIL) menolak, SANITIZE_NUMBER_INT membersihkan." },
      { src: "ujian", q: "Umur harus bilangan bulat 17-60. Cara yang benar?", o: ["filter_var($umur, FILTER_VALIDATE_INT)", "filter_var($umur, FILTER_VALIDATE_INT, ['options' => ['min_range' => 17, 'max_range' => 60]])", "(int) $umur saja", "strlen($umur) > 17"], a: 1, why: "Options min_range dan max_range membatasi rentang. '70' di luar 17-60 akan ditolak (false)." },
      { src: "variasi", q: "Apa itu whitelist untuk radio dan select di PHP?", o: ["Membandingkan nilai dengan in_array($nilai, $daftar, true)", "Menghapus semua pilihan", "Mengubah radio jadi checkbox", "Menggunakan strlen pada semua input"], a: 0, why: "Whitelist = nilai harus ada di daftar yang diizinkan. in_array dengan parameter ketiga true memastikan kecocokan ketat." },
      { src: "kuis", q: "filter_var('yes', FILTER_VALIDATE_BOOLEAN, FILTER_NULL_ON_FAILURE) menghasilkan?", o: ["false", "NULL", "true", "'yes'"], a: 2, why: "'yes' adalah nilai boolean valid (yes/no/on/off/1/0), jadi dikembalikan true. FILTER_NULL_ON_FAILURE membuat input tak dikenal jadi NULL, bukan false." }
    ],
    latihan: [
      {
        judul: "Validasi email dengan filter_var()",
        soal: "Lengkapi cekEmail(): kembalikan \"valid\" jika filter_var($email, FILTER_VALIDATE_EMAIL) berhasil, selain itu \"tidak valid\". Ingat materi ini: bandingkan hasilnya dengan === false.",
        starter: `<?php
function cekEmail($email) {
    // TULIS KODE KAMU DI SINI
}

echo cekEmail("budi@kampus.ac.id") . PHP_EOL;
echo cekEmail("budi@") . PHP_EOL;
echo cekEmail("budi@@kampus.ac.id");`,
        cek: { mode: "exact", expect: "valid\ntidak valid\ntidak valid" },
        hint: "$hasil = filter_var($email, FILTER_VALIDATE_EMAIL); if ($hasil === false) return \"tidak valid\"; return \"valid\";",
        solusi: `<?php
function cekEmail($email) {
    $hasil = filter_var($email, FILTER_VALIDATE_EMAIL);
    if ($hasil === false) {
        return "tidak valid";
    }
    return "valid";
}

echo cekEmail("budi@kampus.ac.id") . PHP_EOL;
echo cekEmail("budi@") . PHP_EOL;
echo cekEmail("budi@@kampus.ac.id");`
      },
      {
        judul: "Rentang umur 17-60",
        soal: "Lengkapi cekUmur() agar mengembalikan boolean true HANYA jika $umur bilangan bulat 17-60 (inklusif). Pakai FILTER_VALIDATE_INT dengan opsi min_range 17 dan max_range 60, lalu bandingkan ketat dengan === false.",
        starter: `<?php
function cekUmur($umur) {
    // TULIS KODE KAMU DI SINI
}

var_export(cekUmur(20)); echo PHP_EOL;
var_export(cekUmur(70)); echo PHP_EOL;
var_export(cekUmur(17)); echo PHP_EOL;
var_export(cekUmur("dua belas"));`,
        cek: { mode: "exact", expect: "true\nfalse\ntrue\nfalse" },
        hint: "return filter_var($umur, FILTER_VALIDATE_INT, [\"options\" => [\"min_range\" => 17, \"max_range\" => 60]]) !== false;",
        solusi: `<?php
function cekUmur($umur) {
    return filter_var($umur, FILTER_VALIDATE_INT, [
        "options" => ["min_range" => 17, "max_range" => 60]
    ]) !== false;
}

var_export(cekUmur(20)); echo PHP_EOL;
var_export(cekUmur(70)); echo PHP_EOL;
var_export(cekUmur(17)); echo PHP_EOL;
var_export(cekUmur("dua belas"));`
      }
    ],
  },

  {
    id: "m11", meet: "Pertemuan 11", title: "String dan Manipulasi", color: "var(--m11)", icon: "🔤",
    tagline: "String sebagai deretan karakter: kutip, indeks, byte vs karakter, dan fungsi utamanya.",
    keywords: [
      ["String", "Deretan karakter: huruf, angka, spasi, simbol. Bisa ditulis '...' atau \"...\"."],
      ["Kutip ganda", "Variabel di dalamnya diganti nilainya: \"Halo $nama\" → Halo Budi."],
      ["Kutip tunggal", "Teks apa adanya: 'Halo $nama' tetap '$nama'."],
      ["Indeks string", "Mulai dari 0. Indeks negatif dihitung dari belakang: -1 karakter terakhir."],
      ["strlen()", "Menghitung BYTE, bukan selalu jumlah karakter. 'Café' = 5 byte."],
      ["mb_strlen()", "Menghitung karakter sebenarnya (UTF-8). 'Café' = 4 karakter."],
      ["substr()", "Memotong: substr($teks, $mulai, $panjang). Negatif = dari belakang."],
      ["eksplode / implode", "Memecah string jadi array, atau menggabung array jadi string."]
    ],
    konsep: [
      {
        kind: "compare", title: "Kutip tunggal vs kutip ganda",
        lead: "Sama-sama string, tapi perlakuan terhadap variabel berbeda.",
        a: { t: "Kutip tunggal '...'", rows: [["Variabel", "Tidak diganti nilainya"], ["Escape", "Hanya \\' dan \\\\"], ["Contoh", "echo 'Halo $nama'; → Halo $nama"], ["Cocok untuk", "teks tetap, path, tanpa interpolasi"]] },
        b: { t: "Kutip ganda \"...\"", rows: [["Variabel", "Diganti nilainya"], ["Escape", "\\n, \\t, \\\" dikenali"], ["Contoh", "echo \"Halo $nama!\"; → Halo Budi!"], ["Cocok untuk", "menyisipkan variabel ke teks"]] },
        takeaway: "Konsisten: pilih satu gaya dan pakai terus agar kode rapi."
      },
      {
        kind: "table", title: "Byte vs karakter (UTF-8)",
        lead: "strlen() menghitung byte, mb_strlen() menghitung karakter sebenarnya.",
        head: ["Teks", "strlen()", "mb_strlen()"],
        rows: [
          ["Halo", "4", "4"],
          ["Café", "5", "4"],
          ["é", "2", "1"],
          ["Müller", "7", "6"],
          ["😀", "4", "1"]
        ],
        takeaway: "Untuk teks dari pengguna (nama, komentar, pesan) selalu pakai mb_*."
      },
      {
        kind: "flow", title: "Indeks karakter",
        lead: "substr() memakai indeks mulai 0. Negatif berarti dari belakang.",
        steps: [
          ["0 sampai akhir", "substr('Pemrograman', 0, 4) → 'Pemr'"],
          ["Mulai tengah", "substr('Pemrograman', 4) → 'ograman'"],
          ["Dari belakang", "substr('Pemrograman', -3) → 'man'"],
          ["Tengah + panjang", "substr('Pemrograman', 2, 5) → 'mrogr'"],
          ["Buang akhir", "substr('Pemrograman', 2, -2) → 'mrogram'"]
        ],
        takeaway: "Indeks awal melebihi panjang teks: PHP 8 mengembalikan string kosong."
      }
    ],
    kode: [
      { file: "string_dasar.php", title: "Ukur, ubah, potong", code: `<?php
$kalimat = "  Belajar PHP Itu Seru  ";
echo strlen($kalimat);          // 24 (byte, spasi dihitung)
echo strlen(trim($kalimat));    // 20
echo strtoupper($kalimat);      // BELAJAR PHP ITU SERU
echo strtolower($kalimat);      // belajar php itu seru

$kode = "INF-2026-0042";
echo substr($kode, 0, 3);       // INF
echo substr($kode, 4, 4);       // 2026
echo substr($kode, -4);         // 0042
echo substr($kode, 4);          // 2026-0042`.trim(),
        notes: ["Fungsi string MENGEMBALIKAN hasil baru, string asli tidak berubah", "Simpan hasilnya: $nama = strtoupper($nama);", "strlen menghitung byte. Untuk teks UTF-8 pakai mb_strlen()"] }
    ],
    demo: {
      type: "string", title: "Lab: coba fungsi string",
      lead: "Ketik teks, pilih fungsi, lihat hasilnya seperti di PHP."
    },
    tips: {
      title: "Praktik efisien dan aman", icon: "✂️",
      items: [
        ["Potong dulu, escape belakangan", "Memotong hasil htmlspecialchars() merusak entitas &amp;. Urutan: substr() dulu, htmlspecialchars() setelahnya."],
        ["Pakai mb_* untuk teks UTF-8", "substr() bisa memotong di tengah byte dan menghasilkan teks rusak."],
        ["Simpan hasil fungsi", "Fungsi string tidak mengubah string asli. $s = strtolower($s);"],
        ["str_contains() untuk cek isi", "PHP 8: lebih jelas dibaca daripada strpos(...) !== false."],
        ["Bandingkan dengan ===", "Normalisasi dulu (trim, strtolower), lalu bandingkan ketat."],
        ["Jangan ubah password", "Jangan pakai strtolower()/substr() pada password. Pakai password_hash()."]
      ]
    },
    quiz: [
      { src: "kuis", q: "echo strlen('PHP 8'); berapa hasilnya?", o: ["4", "5", "6", "3"], a: 1, why: "'PHP 8' = P, H, P, spasi, 8 = 5 byte. Spasi dihitung sebagai karakter." },
      { src: "kuis", q: "echo strtoupper(substr('belajar', 0, 3)); hasilnya?", o: ["BEL", "bel", "Bel", "belajar"], a: 0, why: "substr('belajar', 0, 3) = 'bel', lalu strtoupper mengubahnya jadi 'BEL'." },
      { src: "ujian", q: "substr('Pemrograman', -3) menghasilkan?", o: ["Pem", "man", "n", "ograman"], a: 1, why: "Indeks negatif dihitung dari belakang. -3 mengambil 3 karakter terakhir: 'man'." },
      { src: "ujian", q: "Mengapa strlen('Café') = 5 padahal hanya 4 huruf?", o: ["PHP menghitung spasi", "Karena é memakai 2 byte di UTF-8", "Fungsi salah", "Karena huruf besar dihitung 2 kali"], a: 1, why: "é (beraksen) disimpan 2 byte. strlen menghitung byte; mb_strlen menghitung karakter sebenarnya = 4." },
      { src: "variasi", q: "$s = 'budi'; strtoupper($s); echo $s; apa yang tercetak?", o: ["BUDI", "budi", "Budi", "error"], a: 1, why: "Fungsi string mengembalikan hasil BARU dan tidak mengubah variabel asli. Hasilnya harus disimpan: $s = strtoupper($s);" }
    ],
    latihan: [
      {
        judul: "Kapitalisasi tiap kata (tanpa ucwords)",
        soal: "Lengkapi judul() untuk mengubah huruf pertama tiap kata jadi kapital TANPA memakai ucwords(). Petunjuk: explode dengan spasi, ucfirst() tiap kata, lalu implode.",
        starter: `<?php
function judul($teks) {
    // TULIS KODE KAMU DI SINI
}

echo judul("saya suka php") . PHP_EOL;
echo judul("buku catatan pemrograman dasar");`,
        cek: { mode: "exact", expect: "Saya Suka Php\nBuku Catatan Pemrograman Dasar" },
        hint: "$kata = explode(\" \", $teks); ubah tiap elemen dengan ucfirst() memakai foreach, terakhir return implode(\" \", $kata);",
        solusi: `<?php
function judul($teks) {
    $kata = explode(" ", $teks);
    foreach ($kata as $i => $k) {
        $kata[$i] = ucfirst($k);
    }
    return implode(" ", $kata);
}

echo judul("saya suka php") . PHP_EOL;
echo judul("buku catatan pemrograman dasar");`
      },
      {
        judul: "Ringkas teks panjang",
        soal: "Lengkapi ringkas(): jika strlen($teks) melebihi $max, potong dengan substr() menjadi $max karakter lalu tambahkan \"...\"; jika tidak, kembalikan $teks apa adanya.",
        starter: `<?php
function ringkas($teks, $max) {
    // TULIS KODE KAMU DI SINI
}

echo ringkas("Pemrograman Dasar", 10) . PHP_EOL;
echo ringkas("PHP", 10);`,
        cek: { mode: "exact", expect: "Pemrogram...\nPHP" },
        hint: "if (strlen($teks) > $max) { return substr($teks, 0, $max) . \"...\"; } return $teks;",
        solusi: `<?php
function ringkas($teks, $max) {
    if (strlen($teks) > $max) {
        return substr($teks, 0, $max) . "...";
    }
    return $teks;
}

echo ringkas("Pemrograman Dasar", 10) . PHP_EOL;
echo ringkas("PHP", 10);`
      }
    ],
  },

  {
    id: "m12", meet: "Pertemuan 12", title: "File Handling", color: "var(--m12)", icon: "📁",
    tagline: "Menyimpan data antar kunjungan: fopen, fwrite, fread, fgets, dan mode r/w/a.",
    keywords: [
      ["fopen()", "Membuka file, mengembalikan handle. Gagal = false."],
      ["fclose()", "Menutup file dan melepas handle. Selalu tutup!"],
      ["Mode r", "Baca saja. File belum ada = gagal (false)."],
      ["Mode w", "Tulis, ISI LAMA DIKOSONGKAN. File dibuat bila belum ada."],
      ["Mode a", "Tulis di AKHIR file, isi lama dipertahankan."],
      ["Pointer", "Posisi baca/tulis saat ini. fread() dan fwrite() menggesernya."],
      ["__DIR__", "Folder tempat file PHP berada. Jalur pasti dan mudah dipindah."],
      ["flock()", "Mengunci file saat menulis, cegah dua pengguna saling menimpa."]
    ],
    konsep: [
      {
        kind: "compare", title: "Variabel vs File",
        lead: "Kenapa data hilang saat halaman dimuat ulang? Karena variabel tidak disimpan.",
        a: { t: "Variabel PHP", rows: [["Umur", "Hidup di memori, satu permintaan saja"], ["Contoh", "$jumlah = 0; $jumlah++; selalu 1"], ["Setelah refresh", "Mulai dari nol lagi"], ["Cocok untuk", "nilai sementara dalam satu halaman"]] },
        b: { t: "File di disk", rows: [["Umur", "Tersimpan meski browser ditutup"], ["Contoh", "counter.txt: 1 → 2 → 3"], ["Setelah refresh", "Tetap ada, bertambah"], ["Cocok untuk", "counter, log, buku tamu, CSV"]] },
        takeaway: "Untuk menyimpan data antar kunjungan, simpan ke file."
      },
      {
        kind: "table", title: "Mode fopen()",
        lead: "Mode menentukan boleh apa dan nasib isi lama. Ini sumber error paling umum.",
        head: ["Mode", "Boleh", "File belum ada", "Isi lama"],
        rows: [
          ["r", "Baca saja", "Gagal (false)", "Dipertahankan"],
          ["r+", "Baca dan tulis", "Gagal (false)", "Dipertahankan"],
          ["w", "Tulis saja", "Dibuat", "DIKOSONGKAN"],
          ["w+", "Baca dan tulis", "Dibuat", "DIKOSONGKAN"],
          ["a", "Tulis di akhir", "Dibuat", "Dipertahankan"],
          ["a+", "Baca dan tulis di akhir", "Dibuat", "Dipertahankan"],
          ["x", "Tulis, file baru saja", "Dibuat", "Gagal bila sudah ada"]
        ],
        takeaway: "Hati-hati: mode w menghapus isi lama tanpa peringatan. Untuk menambah data, pakai a."
      },
      {
        kind: "flow", title: "Alur kerja: buka, proses, tutup",
        lead: "Tiga langkah yang selalu sama.",
        steps: [
          ["1. Buka", "fopen($file, 'r') → dapat handle"],
          ["2. Proses", "fread / fwrite lewat handle"],
          ["3. Tutup", "fclose() melepas handle"]
        ],
        takeaway: "Selalu periksa hasil fopen() dengan === false sebelum memakai handle."
      }
    ],
    kode: [
      { file: "file_dasar.php", title: "Tulis, baca, tambah", code: `<?php
$file = __DIR__ . "/catatan.txt";

// 1. Tulis (mode w: isi lama DIKOSONGKAN)
$f = fopen($file, "w");
if ($f === false) {
    exit("Gagal membuka file untuk ditulis.");
}
fwrite($f, "Belajar PHP itu seru." . PHP_EOL);
fclose($f);

// 2. Baca seluruh isi
$f = fopen($file, "r");
$isi = fread($f, filesize($file));
fclose($f);
echo "<pre>" . htmlspecialchars($isi) . "</pre>";

// 3. Tambah di akhir (mode a)
$f = fopen($file, "a");
fwrite($f, "Baris tambahan." . PHP_EOL);
fclose($f);`.trim(),
        notes: ["PHP_EOL = pindah baris (\\n di Linux/Mac, \\r\\n di Windows)", "fread($f, filesize($file)) = baca seluruh isi", "Eksperimen: ganti mode a menjadi w, jalankan ulang, lihat isi lamanya"] }
    ],
    demo: {
      type: "file", title: "Simulasi: pointer dan mode",
      lead: "Geser pointer dengan fread/fwrite, ganti mode, lihat efeknya pada isi file."
    },
    tips: {
      title: "Praktik rapi, tahan error, dan aman", icon: "🔐",
      items: [
        ["Cek hasil fopen()", "Bandingkan === false sebelum memakai handle."],
        ["Selalu fclose()", "Melepas sumber daya dan memastikan data tersimpan."],
        ["Pilih mode yang tepat", "w mengosongkan. Untuk menambah data: a."],
        ["Pakai __DIR__", "Jalur pasti, tidak bergantung folder kerja PHP."],
        ["flock() saat menulis", "Dua pengunjung bersamaan bisa saling menimpa tanpa kunci."],
        ["Jangan terima nama file dari pengguna", "Dapat berisi ../ (path traversal). Pakai basename() + whitelist."]
      ]
    },
    quiz: [
      { src: "ujian", q: "File a.txt sudah berisi 100 baris. fopen('a.txt', 'w') membuat isi lamanya?", o: ["Dipertahankan", "Dikosongkan", "Ditambah di akhir", "Dipindahkan"], a: 1, why: "Mode w mengosongkan file saat dibuka. Untuk menambah data, gunakan mode a." },
      { src: "kuis", q: "fopen('tidak_ada.txt', 'r') menghasilkan?", o: ["Handle kosong", "false (gagal)", "NULL", "Error fatal"], a: 1, why: "Mode r gagal bila file tidak ada, fopen mengembalikan false. Selalu cek dengan === false." },
      { src: "ujian", q: "Isi file 'ABCDEF'. Eksekusi fread($f, 3) lalu fread($f, 2). Total yang terbaca?", o: ["ABC", "ABCDE", "ABCDF", "DE"], a: 1, why: "Pointer bergeser setiap baca: baca pertama 'ABC', baca kedua lanjut dari posisi 3 mengambil 'DE'. Total 'ABCDE'." },
      { src: "kuis", q: "Cara menambah baris di akhir file tanpa menghapus isi lama?", o: ["fopen($file, 'w')", "fopen($file, 'a') lalu fwrite()", "fopen($file, 'r') lalu fwrite()", "unlink($file)"], a: 1, why: "Mode a menulis di akhir file dan mempertahankan isi lama. Mode w justru mengosongkannya." },
      { src: "variasi", q: "Dua pengunjung membaca counter 5 bersamaan, keduanya menulis 6. Angka akhir?", o: ["7 (benar)", "6 (satu kunjungan hilang)", "8", "5"], a: 1, why: "Tanpa kunci, keduanya baca 5 lalu tulis 6, jadi satu kunjungan hilang. Solusi: flock(LOCK_EX)." }
    ],
    latihan: [
      {
        judul: "Tambah baris dengan mode 'a'",
        soal: "File buku_tamu.txt sudah dibuat berisi \"Budi\". Tulis kode untuk MEMBUKA file dengan mode \"a\", MENULIS \"| Siti\", lalu MENUTUPnya. Baris echo paling bawah sudah tersedia — jangan diubah.",
        starter: `<?php
$file = "buku_tamu.txt";

// JANGAN diubah: buat file berisi "Budi".
file_put_contents($file, "Budi");

// TULIS KODE KAMU DI SINI: fopen($file, "a") -> fwrite -> fclose

echo file_get_contents($file);`,
        cek: { mode: "exact", expect: "Budi| Siti" },
        hint: "$f = fopen($file, \"a\"); fwrite($f, \"| Siti\"); fclose($f); — mode a menambah di akhir tanpa menghapus isi lama.",
        solusi: `<?php
$file = "buku_tamu.txt";

file_put_contents($file, "Budi");

$f = fopen($file, "a");
fwrite($f, "| Siti");
fclose($f);

echo file_get_contents($file);`
      },
      {
        judul: "Pointer fread: baca 3 lalu 2",
        soal: "File data.txt berisi \"ABCDEF\". Tulis kode: buka mode \"r\", baca 3 karakter, lalu baca 2 karakter lagi. Gabungkan keduanya ke variabel $hasil (pakai operator .), lalu tutup file. Variabel $hasil akan di-echo di bawah.",
        starter: `<?php
$file = "data.txt";

// JANGAN diubah: buat file berisi ABCDEF.
file_put_contents($file, "ABCDEF");

// TULIS KODE KAMU DI SINI: fopen -> fread 3 -> fread 2 -> gabung -> fclose

echo $hasil;`,
        cek: { mode: "exact", expect: "ABCDE" },
        hint: "$f = fopen($file, \"r\"); $hasil = fread($f, 3) . fread($f, 2); fclose($f); — pointer bergeser setiap pembacaan.",
        solusi: `<?php
$file = "data.txt";

file_put_contents($file, "ABCDEF");

$f = fopen($file, "r");
$hasil = fread($f, 3) . fread($f, 2);
fclose($f);

echo $hasil;`
      }
    ],
  },

  {
    id: "m13", meet: "Pertemuan 13", title: "Koneksi Database MySQL", color: "var(--m13)", icon: "🗄️",
    tagline: "PHP + MySQL dengan mysqli: koneksi, prepared statement, dan CRUD dasar.",
    keywords: [
      ["Database / tabel", "Database = kumpulan tabel. Baris = satu data lengkap, kolom = satu jenis data."],
      ["Primary key", "Pengenal unik tiap baris, biasanya kolom id."],
      ["CRUD", "Create (INSERT), Read (SELECT), Update (UPDATE), Delete (DELETE)."],
      ["mysqli_connect()", "Menghubungkan PHP ke MySQL: host, user, password, database."],
      ["mysqli_fetch_assoc()", "Mengambil satu baris hasil sebagai array asosiatif. Habis = NULL."],
      ["Prepared statement", "prepare → bind_param → execute. Data DIPISAH dari SQL."],
      ["SQL injection", "Input digabung ke SQL jadi perintah. ' OR '1'='1 membuat semua baris bocor."],
      ["AUTO_INCREMENT", "Nomor naik otomatis. UNIQUE = tidak boleh kembar, NOT NULL = wajib diisi."]
    ],
    konsep: [
      {
        kind: "compare", title: "File vs Database",
        lead: "Kapan tetap pakai file, kapan pindah ke database.",
        a: { t: "File (P12)", rows: [["Mencari data", "Baca baris demi baris"], ["Data banyak", "Makin lambat"], ["Banyak pengguna", "Perlu flock() sendiri"], ["Struktur", "Teks bebas, aturan dibuat sendiri"], ["Ubah satu data", "Tulis ulang isi file"]] },
        b: { t: "MySQL", rows: [["Mencari data", "Query SQL, dibantu indeks"], ["Data banyak", "Dirancang untuk data besar"], ["Banyak pengguna", "Ditangani server database"], ["Struktur", "Tabel, tipe data, UNIQUE, NOT NULL"], ["Ubah satu data", "UPDATE satu baris"]] },
        takeaway: "Log dan data kecil: file. Data terstruktur yang sering dicari/diubah: database."
      },
      {
        kind: "table", title: "CRUD dan SQL",
        lead: "Empat operasi dasar. UPDATE dan DELETE WAJIB memakai WHERE.",
        head: ["Operasi", "Perintah", "Fungsi mysqli"],
        rows: [
          ["Create", "INSERT INTO mahasiswa (nim, nama) VALUES (?, ?)", "prepare, bind_param, execute"],
          ["Read", "SELECT nim, nama FROM mahasiswa ORDER BY nama", "query, fetch_assoc"],
          ["Update", "UPDATE mahasiswa SET nama = ? WHERE id = ?", "prepare, bind_param, execute"],
          ["Delete", "DELETE FROM mahasiswa WHERE id = ?", "prepare, bind_param, execute"]
        ],
        takeaway: "WHERE tanpa kondisi = semua baris berubah/terhapus. Selalu pakai WHERE."
      },
      {
        kind: "flow", title: "Arsitektur: Browser, PHP, MySQL",
        lead: "Tiga lapis yang bekerja sama.",
        steps: [
          ["Browser", "Form dan halaman HTML"],
          ["PHP + mysqli", "Menyusun query, mengolah hasil"],
          ["MySQL", "Menyimpan dan mencari data"]
        ],
        takeaway: "MySQL tidak pernah diakses langsung browser, selalu lewat PHP."
      }
    ],
    kode: [
      { file: "koneksi.php", title: "Koneksi + penanganan gagal", code: `<?php
// Laporkan error mysqli sebagai exception
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

$host = "localhost";
$user = "root";
$pass = "";          // hanya untuk belajar!
$db   = "kampus";

try {
    $koneksi = mysqli_connect($host, $user, $pass, $db);
    mysqli_set_charset($koneksi, "utf8mb4");
} catch (mysqli_sql_exception $e) {
    error_log($e->getMessage());   // detail untuk developer
    exit("Koneksi database gagal."); // pesan umum untuk pengguna
}`.trim(),
        notes: ["try/catch: detail error masuk log, pengguna lihat pesan umum", "mysqli_set_charset utf8mb4 agar huruf beraksen tersimpan benar", "Di server sungguhan jangan pakai root, buat user khusus"] },
      { file: "tambah.php", title: "Create dengan prepared statement", code: `<?php
require_once "koneksi.php";

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $nim     = trim($_POST['nim'] ?? "");
    $nama    = trim($_POST['nama'] ?? "");
    $jurusan = $_POST['jurusan'] ?? "";

    // ... validasi seperti Pertemuan 10 ...

    if (empty($errors)) {
        $sql  = "INSERT INTO mahasiswa (nim, nama, jurusan)
                 VALUES (?, ?, ?)";
        $stmt = mysqli_prepare($koneksi, $sql);
        mysqli_stmt_bind_param($stmt, "sss", $nim, $nama, $jurusan);
        mysqli_stmt_execute($stmt);
        mysqli_stmt_close($stmt);
        header("Location: index.php?pesan=tambah");
        exit;
    }
}`.trim(),
        notes: ["Tanda ? adalah tempat data: data TIDAK pernah digabung ke SQL", "'sss': tipe parameter, jumlah huruf = jumlah tanda ?", "PREPARED STATEMENT = pertahanan utama dari SQL injection"] }
    ],
    demo: {
      type: "crud", title: "Simulasi: SQL injection + CRUD mini",
      lead: "Ketik NIM ' OR '1'='1 dan lihat bedanya query naif vs prepared statement."
    },
    tips: {
      title: "Praktik aman dan rapi", icon: "🗝️",
      items: [
        ["Selalu prepared statement", "Data tidak pernah digabung ke teks SQL. Pertahanan utama."],
        ["Validasi sebelum query", "filter_var(), in_array() whitelist, batas panjang."],
        ["Escape saat menampilkan", "Data dari database tidak otomatis aman. htmlspecialchars() dulu."],
        ["Jangan tampilkan error mentah", "Catat error_log(), tampilkan pesan umum."],
        ["Satu berkas koneksi", "koneksi.php, dipanggil dengan require_once."],
        ["Lindungi kredensial", "Jangan unggah password DB ke Git atau folder publik."]
      ]
    },
    quiz: [
      { src: "kuis", q: "Tabel berisi 100 baris. UPDATE mahasiswa SET nama = 'Budi' (tanpa WHERE), berapa baris berubah?", o: ["0", "1", "100", "Error"], a: 2, why: "Tanpa WHERE, semua baris terkena UPDATE. UPDATE dan DELETE WAJIB memakai WHERE." },
      { src: "kuis", q: "mysqli_stmt_bind_param($stmt, 'ssi', $a, $b, $c) artinya?", o: ["3 string", "2 string + 1 integer", "1 string + 2 integer", "3 integer"], a: 1, why: "Huruf menggambarkan tipe tiap parameter: s = string, i = integer. Jumlah huruf = jumlah tanda ? = jumlah variabel." },
      { src: "ujian", q: "Setelah baris terakhir dibaca, mysqli_fetch_assoc() mengembalikan?", o: ["false", "NULL", "Array kosong", "0"], a: 1, why: "fetch_assoc mengembalikan NULL saat tidak ada baris lagi, sehingga while (...) berhenti." },
      { src: "ujian", q: "Input ' OR '1'='1 pada WHERE nim = '$nim' berbahaya karena?", o: ["Membuat query lambat", "Semua baris cocok, data bocor (SQL injection)", "Menghapus tabel", "Tidak berbahaya"], a: 1, why: "Tanda ' menutup teks lebih awal, sisa isian dibaca sebagai perintah SQL. '1'='1' selalu benar, semua baris lolos. Solusi: prepared statement." },
      { src: "variasi", q: "Kenapa NIM sebaiknya VARCHAR, bukan INT?", o: ["Karena INT lebih lambat", "NIM bisa diawali 0 dan tidak dihitung (bukan angka operasional)", "Karena VARCHAR lebih hemat", "Tidak ada bedanya"], a: 1, why: "NIM seperti '20260001' bukan bilangan yang dihitung. INT juga menghilangkan angka 0 di depan. Aturan: kode identitas pakai VARCHAR." }
    ],
    latihan: [
      {
        judul: "Query aman: jangan gabung string",
        soal: "Lengkapi sqlCari() agar MENGEMBALIKAN string query dengan placeholder \"?\" (prepared statement) — TANPA menggabungkan $nim ke dalam SQL.",
        starter: `<?php
function sqlCari($nim) {
    // TULIS KODE KAMU DI SINI
    // Harus menghasilkan: SELECT * FROM mahasiswa WHERE nim = ?
}

echo sqlCari("20260001");`,
        cek: { mode: "contains", expect: "SELECT * FROM mahasiswa WHERE nim = ?" },
        hint: "Cukup return \"SELECT * FROM mahasiswa WHERE nim = ?\"; — data dikirim terpisah lewat bind_param, bukan digabung ke string SQL.",
        solusi: `<?php
function sqlCari($nim) {
    return "SELECT * FROM mahasiswa WHERE nim = ?";
}

echo sqlCari("20260001");`
      },
      {
        judul: "Cari nama (simulasi SELECT)",
        soal: "Lengkapi cariNama(): cari baris di $data yang id-nya sama dengan $id, kembalikan kolom \"nama\". Jika tidak ketemu, kembalikan \"tidak ada\".",
        starter: `<?php
$data = [
    ["id" => 1, "nama" => "Budi"],
    ["id" => 2, "nama" => "Siti"],
    ["id" => 3, "nama" => "Andi"],
];

function cariNama($data, $id) {
    // TULIS KODE KAMU DI SINI
}

echo cariNama($data, 2) . PHP_EOL;
echo cariNama($data, 1) . PHP_EOL;
echo cariNama($data, 9);`,
        cek: { mode: "exact", expect: "Siti\nBudi\ntidak ada" },
        hint: "foreach ($data as $baris) { if ($baris[\"id\"] === $id) return $baris[\"nama\"]; } lalu return \"tidak ada\" setelah perulangan.",
        solusi: `<?php
$data = [
    ["id" => 1, "nama" => "Budi"],
    ["id" => 2, "nama" => "Siti"],
    ["id" => 3, "nama" => "Andi"],
];

function cariNama($data, $id) {
    foreach ($data as $baris) {
        if ($baris["id"] === $id) {
            return $baris["nama"];
        }
    }
    return "tidak ada";
}

echo cariNama($data, 2) . PHP_EOL;
echo cariNama($data, 1) . PHP_EOL;
echo cariNama($data, 9);`
      }
    ],
  }
];

/* ============================================================
   STATE & MESIN SLIDE
   ============================================================ */
const QUIZ_TOTAL = MATERI.reduce((n, m) => n + m.quiz.length, 0);
const state = {
  cur: 0, answered: {}, correct: 0, streak: 0,
  slideMeta: []   // {title, chapter, color}
};
const slides = [];
const track = $("#track");

function addSlide(html, meta) {
  const el = h(`<section class="slide" style="--c:${meta.color || "var(--php)"}"><div class="slide-inner">${html}</div></section>`);
  track.appendChild(el);
  const s = Object.assign({ el }, meta);
  slides.push(s);
  return s;
}

function header(meta, kind, title, lead) {
  return `<div class="rise" style="--d:.02s"><span class="kicker"><span class="dot"></span>${esc(meta.meet)} · ${kind}</span></div>
    <h2 class="rise" style="--d:.09s">${title}</h2>
    ${lead ? `<p class="lead rise" style="--d:.16s">${lead}</p>` : ""}`;
}

function kwGrid(m) {
  return `<div class="kw-grid">${m.keywords.map((kw, i) => `
    <button class="kw-card rise" style="--c:${m.color};--d:${.2 + i * .05}s" aria-expanded="false">
      <span class="kw-top"><span class="tag">${esc(kw[0])}</span><span class="plus" aria-hidden="true">▾</span></span>
      <span class="def">${esc(kw[1])}</span>
    </button>`).join("")}</div>
    <p class="hint mt"><kbd>klik</kbd> kartu untuk membuka artinya</p>`;
}

function konsepSlide(m, k) {
  let body = "";
  if (k.kind === "compare") {
    body = `<div class="compare mt">
      <div class="cmp"><div class="head" style="background:${m.color}">${esc(k.a.t)}</div><div class="body">
        ${k.a.rows.map(r => `<div class="row"><span class="k">${esc(r[0])}</span><span class="v">${esc(r[1])}</span></div>`).join("")}
      </div></div>
      <div class="cmp"><div class="head" style="background:${m.color}">${esc(k.b.t)}</div><div class="body">
        ${k.b.rows.map(r => `<div class="row"><span class="k">${esc(r[0])}</span><span class="v">${esc(r[1])}</span></div>`).join("")}
      </div></div></div>
      <div class="takeaway mt"><span style="color:${m.color}">💡</span><span>${esc(k.takeaway)}</span></div>`;
  } else if (k.kind === "flow") {
    body = `<div class="flow mt">${k.steps.map((st, i) => `
      <div class="flow-step rise" style="--c:${m.color};--d:${.2 + i * .06}s">
        <span class="n">${i + 1}</span><h4>${esc(st[0])}</h4><p>${esc(st[1])}</p>
      </div>`).join("")}</div>
      <div class="takeaway mt"><span style="color:${m.color}">💡</span><span>${esc(k.takeaway)}</span></div>`;
  } else if (k.kind === "table") {
    body = `<div class="table-w mt"><table>
      <thead><tr>${k.head.map(hh => `<th>${esc(hh)}</th>`).join("")}</tr></thead>
      <tbody>${k.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody>
    </table></div>
    <div class="takeaway mt"><span style="color:${m.color}">💡</span><span>${esc(k.takeaway)}</span></div>`;
  }
  return header(m, "Konsep", k.title, k.lead) + body;
}

function kodeSlide(m, kd) {
  return `<div class="code-block mt">${kd.map(blk => `
    <span class="file">${esc(blk.file)} · ${esc(blk.title)}</span>
    <pre>${phpHl(blk.code)}</pre>
    <div class="code-notes">${blk.notes.map(n => `<span class="cn">${esc(n)}</span>`).join("")}</div>`).join("")}
    <div class="row mt2"><button class="btn ghost small" data-jump-next>Lanjut, lihat demo →</button></div></div>`;
}

function tipsSlide(m) {
  return `<div class="flow mt">${m.tips.items.map((it, i) => `
    <div class="flow-step rise" style="--c:${m.color};--d:${.2 + i * .05}s">
      <span class="n">${i + 1}</span><h4>${esc(it[0])}</h4><p>${esc(it[1])}</p>
    </div>`).join("")}</div>
    <p class="hint mt"><kbd>scroll</kbd> bila slide terlalu panjang</p>`;
}

function quizSlide(m, qi, idx) {
  const q = m.quiz[qi];
  return `<div class="quiz-head rise" style="--d:.02s"><span class="quiz-no" style="background:${m.color}">Quiz ${qi + 1}/5</span>
    <span class="quiz-src">${esc(q.src)}</span></div>
    <p class="q-text rise" style="--d:.08s">${esc(q.q)}</p>
    <div class="opts rise" style="--d:.15s">${q.o.map((opt, oi) => `
      <button class="opt" data-q="${idx}" data-o="${oi}"><span class="o">${String.fromCharCode(65 + oi)}.</span>${esc(opt)}</button>`).join("")}</div>
    <div class="why-box" id="why-${idx}"></div>`;
}

/* ---------- render semua slide ---------- */
/* cover */
addSlide(`
  <div class="rise" style="--d:.02s"><span class="logo-mark">&lt;?php</span></div>
  <h1 class="rise" style="--d:.1s;margin-top:1.2rem">Catatan Interaktif<br><span class="g-php">Pemrograman Dasar</span></h1>
  <p class="lead rise" style="--d:.2s">${esc(T)}.<br>Lima materi Pertemuan 9 sampai 13 dalam slide interaktif: kata kunci, konsep, contoh kode, demo yang bisa dicoba, quiz — plus latihan mengetik kode PHP sendiri yang langsung divalidasi di browser. Soalnya dari kuis kilat dan variasi pertanyaan ujian.</p>
  <div class="cover-stats rise" style="--d:.3s">
    <span class="chip" style="--c:var(--m9)">📚 ${MATERI.length} materi</span>
    <span class="chip" style="--c:var(--m10)">🧪 5 demo interaktif</span>
    <span class="chip" style="--c:var(--m11)">⭐ ${QUIZ_TOTAL} soal quiz</span>
    <span class="chip" style="--c:var(--m12)">✍️ ${MATERI.reduce((n, m) => n + (m.latihan ? m.latihan.length : 0), 0)} latihan kode</span>
  </div>
  <div class="cover-cta rise" style="--d:.42s">
    <button class="btn" data-go="1">Mulai belajar →</button>
    <span class="hint"><kbd>←</kbd><kbd>→</kbd> atau geser untuk pindah slide</span>
  </div>`,
  { title: "Sampul", chapter: "Pembuka", color: "var(--php)" });

/* peta materi */
addSlide(`
  <div class="rise" style="--d:.02s"><span class="kicker"><span class="dot"></span>Peta Materi</span></div>
  <h2 class="rise" style="--d:.09s">Lima materi, satu perjalanan</h2>
  <p class="lead rise" style="--d:.16s">Klik kartu untuk lompat ke materinya, atau jalan urut dengan tombol Berikutnya. Tiap materi: kata kunci → konsep → kode → demo → quiz, plus latihan mengetik kode sendiri.</p>
  <div class="map-grid mt">${MATERI.map((m, i) => `
    <button class="map-card rise" style="--c:${m.color};--d:${.24 + i * .07}s" data-jump="${m.id}">
      <span class="ic">${m.icon}</span>
      <h3>${esc(m.title)}</h3><p>${esc(m.tagline)}</p>
      <span class="meta"><span>${esc(m.meet)}</span><span class="meta-right"><span class="quiz-badge" data-badge="${m.id}">Quiz 0/5</span><span class="quiz-badge latih-badge" data-latih="${m.id}">Kode 0/${m.latihan.length}</span></span></span>
    </button>`).join("")}</div>`,
  { title: "Peta Materi", chapter: "Pembuka", color: "var(--php)" });

/* per materi */
for (const m of MATERI) {
  const first = slides.length;
  addSlide(`
    <div class="rise" style="--d:.02s"><span class="kicker"><span class="dot"></span>${esc(m.meet)}</span></div>
    <h1 class="rise" style="--d:.1s;margin-top:1.2rem">${m.icon} <span style="color:${m.color}">${esc(m.title)}</span></h1>
    <p class="lead rise" style="--d:.2s">${esc(m.tagline)}</p>
    <div class="cover-stats rise" style="--d:.3s">
      <span class="chip" style="--c:${m.color}">🔑 ${m.keywords.length} kata kunci</span>
      <span class="chip" style="--c:${m.color}">⭐ 5 soal quiz</span>
      <span class="chip" style="--c:${m.color}">🧪 demo interaktif</span>
      <span class="chip" style="--c:${m.color}">✍️ ${m.latihan.length} latihan mengetik</span>
    </div>
    <div class="cover-cta rise" style="--d:.42s"><button class="btn" data-jump-next>Mulai materi →</button></div>`,
    { title: m.title, chapter: m.meet, color: m.color, materi: m.id });

  addSlide(header(m, "Kata Kunci", "Kata kunci, klik untuk artinya", null) + kwGrid(m),
    { title: m.title + ": Kata Kunci", chapter: m.meet, color: m.color, materi: m.id });

  for (const k of m.konsep) {
    addSlide(konsepSlide(m, k) +
      `<div class="row mt2"><button class="btn ghost small" data-jump-next>Lanjut →</button></div>`,
      { title: m.title + ": " + k.title, chapter: m.meet, color: m.color, materi: m.id });
  }

  addSlide(kodeSlide(m, m.kode),
    { title: m.title + ": Kode", chapter: m.meet, color: m.color, materi: m.id });

  addSlide(header(m, "Demo", m.demo.title, m.demo.lead) + `<div class="demo-box mt" id="demo-${m.id}"></div>`,
    { title: m.title + ": Demo", chapter: m.meet, color: m.color, materi: m.id });

  addSlide(header(m, "Jebakan & Tips", m.tips.title, null) + tipsSlide(m),
    { title: m.title + ": Tips", chapter: m.meet, color: m.color, materi: m.id });

  for (let xi = 0; xi < m.latihan.length; xi++) {
    const ex = m.latihan[xi];
    addSlide(latihanSlide(m, ex, xi),
      { title: m.title + ": Latihan " + (xi + 1), chapter: m.meet, color: m.color, materi: m.id, latihan: true, indexLatihan: xi });
    const se = slides[slides.length - 1].el;
    const ta = se.querySelector(".ex-editor");
    const out = se.querySelector('[data-role="out"]'), st = se.querySelector('[data-role="status"]');
    const key = m.id + "-" + xi;
    const setStatus = (txt, cls) => { st.textContent = txt; st.className = "ex-status" + (cls ? " " + cls : ""); };
    const showOut = (html, cls) => { out.hidden = false; out.className = "ex-out" + (cls ? " " + cls : ""); out.innerHTML = html; };
    const normOut = s => String(s || '').replace(String.fromCharCode(13), '').trim();
    const exec = async (btn, check) => {
      btn.disabled = true; setStatus('⏳ menjalankan PHP…', '');
      const t0 = Date.now();
      // namespace unik per run: PHP worker persisten antar run,
      // jadi deklarasi function dari percobaan sebelumnya tidak bentrok.
      let code = ta.value.replace(/^<\?php/i, (m) => m + '\nnamespace r' + Date.now().toString(36) + Math.floor(Math.random() * 1e9).toString(36) + ';\n');
      const res = await phpRunner(code);
      btn.disabled = false;
      const dt = ((Date.now() - t0) / 1000).toFixed(2) + 's';
      if (res.timedOut) {
        setStatus('⏱️ dihentikan — kemungkinan infinite loop', 'bad');
        showOut('<span class="bad">Eksekusi dihentikan setelah 8 detik.</span> <span class="hint">Cek perulanganmu: while / for / foreach yang kondisinya tidak pernah berhenti.</span>', 'bad');
        return;
      }
      if (res.error) {
        setStatus('❌ error eksekusi', 'bad');
        showOut('<span class="bad">' + esc(res.error) + '</span>', 'bad');
        return;
      }
      const actual = res.stdout || '';
      const fatal = /Fatal error|Parse error|Uncaught/.test(res.stdout + res.stderr);
      if (!check) {
        setStatus(fatal ? '⚠️ terdeteksi error fatal' : '✔ selesai (' + dt + ')', fatal ? 'bad' : 'ok');
        showOut('<span class="hl-cm">// output (' + dt + ')</span><pre class="ex-pre">' + esc(actual || '(tidak ada output)') + '</pre>' + (res.stderr ? '<span class="hl-cm">// stderr</span><pre class="ex-pre">' + esc(res.stderr) + '</pre>' : ''), fatal ? 'bad' : '');
        return;
      }
      const exp = ex.cek.expect;
      const ok = !fatal && (ex.cek.mode === 'contains' ? actual.includes(exp) : normOut(actual) === normOut(exp));
      let html;
      if (ok) {
        let saved = {};
        try { saved = JSON.parse(localStorage.getItem('pemdas-latihan') || '{}'); } catch (err) {}
        saved[key] = 1; localStorage.setItem('pemdas-latihan', JSON.stringify(saved));
        setStatus('✅ Benar! Tersimpan', 'ok');
        html = '<span class="ok">✅ Output kamu sesuai. Latihan ini ditandai selesai.</span>' +
          '<span class="hl-cm">// output (' + dt + ')</span><pre class="ex-pre">' + esc(actual) + '</pre>';
      } else {
        setStatus('❌ Belum pas', 'bad');
        html = '<span class="bad">❌ Output belum sesuai.</span>' + (fatal ? ' <span class="bad">Terdeteksi error fatal — periksa tulisan kode kamu.</span>' : '') +
          '<span class="hl-cm">// output kamu (' + dt + ')</span><pre class="ex-pre">' + esc(actual || '(tidak ada output)') + '</pre>' +
          '<span class="hl-cm">// yang diharapkan</span><pre class="ex-pre ex-exp">' + esc(exp) + '</pre>';
      }
      showOut(html, ok ? 'ok' : 'bad');
      if (ok) updateLatihanUI();
    };
    se.querySelector('[data-lx="run"]').addEventListener('click', e => exec(e.currentTarget, false));
    se.querySelector('[data-lx="check"]').addEventListener('click', e => exec(e.currentTarget, true));
    se.querySelector('[data-lx="hint"]').addEventListener('click', () => {
      showOut('<span class="hl-cm">// petunjuk</span><pre class="ex-pre ex-hint">' + esc(ex.hint) + '</pre>', '');
    });
    se.querySelector('[data-lx="solve"]').addEventListener('click', () => {
      showOut('<span class="hl-cm">// salah satu solusi (kode kamu boleh beda, yang penting outputnya sama)</span><pre class="ex-pre ex-sol">' + esc(ex.solusi) + '</pre>', '');
    });
  }

  for (let qi = 0; qi < m.quiz.length; qi++) {
    const idx = slides.length;
    addSlide(quizSlide(m, qi, idx),
      { title: m.title + ": Quiz " + (qi + 1), chapter: m.meet, color: m.color, materi: m.id, quiz: true, indexQuiz: qi });
  }
}

const TOTAL = slides.length;

/* ---------- navigasi ---------- */
const trackEl = $("#track");
const prevBtn = $("#prev-btn"), nextBtn = $("#next-btn");
const progressFill = $("#progress-fill"), counter = $("#counter"), chapLabel = $("#chap-label");

function goto(i) {
  state.cur = Math.max(0, Math.min(TOTAL - 1, i));
  trackEl.style.transform = `translateX(-${state.cur * 100}%)`;
  slides.forEach((s, si) => s.el.classList.toggle("active", si === state.cur));
  const meta = slides[state.cur];
  prevBtn.disabled = state.cur === 0;
  nextBtn.disabled = state.cur === TOTAL - 1;
  progressFill.style.width = ((state.cur + 1) / TOTAL * 100) + "%";
  counter.textContent = (state.cur + 1) + " / " + TOTAL;
  chapLabel.textContent = meta.title + " · " + meta.chapter;
  try { history.replaceState(null, "", "#" + state.cur); } catch (e) {}
  slides[state.cur].el.scrollTop = 0;
}
prevBtn.addEventListener("click", () => goto(state.cur - 1));
nextBtn.addEventListener("click", () => goto(state.cur + 1));

/* klik navigasi dalam slide */
document.addEventListener("click", e => {
  const go = e.target.closest("[data-go]");
  if (go) { goto(+go.dataset.go); return; }
  const jn = e.target.closest("[data-jump-next]");
  if (jn) { goto(state.cur + 1); return; }
  const jm = e.target.closest("[data-jump]");
  if (jm) {
    const m = MATERI.find(x => x.id === jm.dataset.jump);
    const idx = slides.findIndex(s => s.materi === m.id && s.el.querySelector(".kicker span.dot"));
    goto(idx);
  }
});

/* kartu kata kunci */
document.addEventListener("click", e => {
  const card = e.target.closest(".kw-card");
  if (!card) return;
  card.classList.toggle("open");
  card.setAttribute("aria-expanded", card.classList.contains("open"));
});

/* keyboard */
document.addEventListener("keydown", e => {
  const ov = $("#overview");
  if (ov.classList.contains("open")) {
    if (e.key === "Escape") closeOverview();
    return;
  }
  if (e.target.closest("textarea, input, select, [contenteditable=true]")) return;
  if (["ArrowRight", "PageDown", " "].includes(e.key)) { e.preventDefault(); goto(state.cur + 1); }
  else if (["ArrowLeft", "PageUp"].includes(e.key)) { e.preventDefault(); goto(state.cur - 1); }
  else if (e.key === "Home") { e.preventDefault(); goto(0); }
  else if (e.key === "End") { e.preventDefault(); goto(TOTAL - 1); }
});

/* swipe */
let sx = null;
const stage = $("#stage");
stage.addEventListener("pointerdown", e => { sx = e.target.closest("textarea, input, select") ? null : e.clientX; });
stage.addEventListener("pointerup", e => {
  if (sx === null) return;
  const dx = e.clientX - sx;
  if (Math.abs(dx) > 60) goto(state.cur + (dx < 0 ? 1 : -1));
  sx = null;
});

/* ---------- quiz ---------- */
function answeredCount(m) {
  let n = 0;
  for (let qi = 0; qi < m.quiz.length; qi++) {
    const sIdx = slides.findIndex(s => s.materi === m.id && s.quiz && s.indexQuiz === qi);
    if (sIdx >= 0 && state.answered[sIdx] !== undefined) n++;
  }
  return n;
}
function updateQuizUI() {
  $("#score").textContent = state.correct + "/" + QUIZ_TOTAL;
  $("#streak").textContent = state.streak;
  MATERI.forEach(m => {
    const n = answeredCount(m);
    document.querySelectorAll(`[data-badge="${m.id}"]`).forEach(b => {
      b.textContent = "Quiz " + n + "/5";
      b.classList.toggle("done", n === 5);
    });
  });
}

document.addEventListener("click", e => {
  const opt = e.target.closest(".opt");
  if (!opt) return;
  const idx = +opt.dataset.q, oi = +opt.dataset.o;
  if (state.answered[idx] !== undefined) return;
  const m = MATERI.find(mm => mm.quiz.some((q, qi) => {
    const sIdx = slides.findIndex(s => s.materi === mm.id && s.quiz && s.indexQuiz === qi);
    return sIdx === idx;
  }));
  let qi = -1, sIdx = -1;
  for (let qi2 = 0; qi2 < m.quiz.length; qi2++) {
    const si = slides.findIndex(s => s.materi === m.id && s.quiz && s.indexQuiz === qi2);
    if (si === idx) { qi = qi2; sIdx = si; break; }
  }
  const q = m.quiz[qi], correct = oi === q.a;
  state.answered[idx] = correct;
  if (correct) { state.correct++; state.streak++; } else { state.streak = 0; }
  const box = slides[idx].el.querySelectorAll(".opt");
  box.forEach(b => b.disabled = true);
  const chosen = slides[idx].el.querySelector(`.opt[data-o="${oi}"]`);
  chosen.classList.add(correct ? "correct" : "wrong");
  box[q.a].classList.add("correct");
  const why = slides[idx].el.querySelector(".why-box");
  why.innerHTML = `<div class="why-title">${correct ? "✅ Benar!" : "❌ Belum tepat."} ${esc(q.why)}</div>`;
  why.classList.add("show");
  updateQuizUI();
});

/* ---------- overview ---------- */
const overview = $("#overview"), ovGrid = $("#ov-grid");
function buildOverview() {
  ovGrid.innerHTML = "";
  MATERI.forEach((m, i) => {
    const card = h(`<button class="ov-card" style="--c:${m.color}">
      <span class="n">${esc(m.meet)}</span>
      <span class="t">${m.icon} ${esc(m.title)}</span>
      <span class="s">${slides.filter(s => s.materi === m.id).length} slide · quiz 5 soal</span>
      <span class="st"><span>Buka materi</span><span>→</span></span>
    </button>`);
    card.addEventListener("click", () => {
      const idx = slides.findIndex(s => s.materi === m.id && s.el.querySelector(".kicker span.dot"));
      closeOverview(); goto(idx);
    });
    ovGrid.appendChild(card);
  });
}
function openOverview() {
  buildOverview();
  overview.classList.add("open");
  overview.setAttribute("aria-hidden", "false");
}
function closeOverview() {
  overview.classList.remove("open");
  overview.setAttribute("aria-hidden", "true");
}
$("#ov-btn").addEventListener("click", openOverview);
$("#ov-close").addEventListener("click", closeOverview);
overview.addEventListener("click", e => { if (e.target === overview) closeOverview(); });

/* fullscreen */
$("#fs-btn").addEventListener("click", () => {
  if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
  else document.exitFullscreen().catch(() => {});
});

/* hash awal */
const initial = parseInt((location.hash || "").replace("#", ""), 10);
goto(isNaN(initial) ? 0 : Math.max(0, Math.min(TOTAL - 1, initial)));
updateQuizUI();
updateLatihanUI();

/* ============================================================
   DEMO INTERAKTIF
   ============================================================ */
function buildDemo(m) {
  const box = $("#demo-" + m.id);
  if (!box) return;
  const t = m.demo.type;
  if (t === "post") buildDemoPost(box, m);
  else if (t === "filter") buildDemoFilter(box, m);
  else if (t === "string") buildDemoString(box, m);
  else if (t === "file") buildDemoFile(box, m);
  else if (t === "crud") buildDemoCrud(box, m);
}

/* ---- demo 1 (P9): form -> $_POST ---- */
function buildDemoPost(box) {
  box.innerHTML = `<div class="demo-head"><span class="pulse"></span> form1.html → PHP</div>
  <div class="demo-body">
    <div class="f-row">
      <div class="f grow"><label>Nama <code>name="nama"</code></label><input type="text" id="d-nama" placeholder="Budi"></div>
      <div class="f" style="min-width:110px"><label>Umur <code>name="umur"</code></label><input type="number" id="d-umur" placeholder="19"></div>
    </div>
    <div class="f mt"><label>Gender <code>name="gender"</code> (radio, satu saja)</label>
      <div class="radio-row"><label><input type="radio" name="d-gender" value="Laki-laki"> Laki-laki</label><label><input type="radio" name="d-gender" value="Perempuan"> Perempuan</label></div></div>
    <div class="f mt"><label>Hobi <code>name="hobi[]"</code> (checkbox jamak)</label>
      <div class="check-row"><label><input type="checkbox" class="d-hobi" value="Coding"> Coding</label><label><input type="checkbox" class="d-hobi" value="Gaming"> Gaming</label><label><input type="checkbox" class="d-hobi" value="Membaca"> Membaca</label></div></div>
    <div class="f-row mt">
      <div class="f"><label>Method</label><select id="d-method"><option value="post">POST</option><option value="get">GET</option></select></div>
      <button class="btn small" id="d-send">Kirim (submit)</button></div>
    <div class="demo-out" id="d-out">Isi form lalu klik Kirim. Perhatikan cara PHP menerimanya.</div>
  </div>`;
  $("#d-send").addEventListener("click", () => {
    const nama = $("#d-nama").value.trim();
    const umur = $("#d-umur").value;
    const gender = document.querySelector("input[name=d-gender]:checked");
    const hobi = [...document.querySelectorAll(".d-hobi:checked")].map(x => x.value);
    const method = $("#d-method").value;
    let out = "";
    if (method === "post") {
      out = '<span class="hl-php">$_POST</span> = [';
      const rows = [];
      if (nama) rows.push(`    'nama'   => '<span class="hl-st">${esc(nama)}</span>',`);
      if (umur) rows.push(`    'umur'   => '<span class="hl-st">${esc(umur)}</span>',  <span class="hl-cm">// string, bukan int!</span>`);
      if (gender) rows.push(`    'gender' => '<span class="hl-st">${esc(gender.value)}</span>',`);
      if (hobi.length) rows.push(`    'hobi'   => [${hobi.map(x => `'<span class="hl-st">${esc(x)}</span>'`).join(", ")}],  <span class="hl-cm">// array karena []</span>`);
      if (!rows.length) rows.push("    <span class='hl-cm'>// (kosong: tidak ada yang diisi)</span>");
      out += "\n" + rows.join("\n") + "\n];";
      if (!gender) out += "\n<span class='hl-cm'>// gender tidak ada: radio tidak dipilih = tidak terkirim</span>";
    } else {
      const params = [];
      if (nama) params.push("nama=" + encodeURIComponent(nama));
      if (umur) params.push("umur=" + encodeURIComponent(umur));
      if (gender) params.push("gender=" + encodeURIComponent(gender.value));
      hobi.forEach((hh, i) => params.push("hobi[" + i + "]=" + encodeURIComponent(hh)));
      out = "<span class='hl-php'>proses.php?</span>" + esc(params.join("&amp;")) + "\n<span class='hl-cm'>// data tampil di URL: itulah GET</span>";
      if (!params.length) out = "<span class='hl-cm'>// URL kosong: tidak ada data terkirim</span>";
    }
    $("#d-out").innerHTML = out;
  });
}

/* ---- demo 2 (P10): lab filter_var ---- */
function buildDemoFilter(box) {
  box.innerHTML = `<div class="demo-head"><span class="pulse"></span> filter_dasar.php</div>
  <div class="demo-body">
    <div class="f-row">
      <div class="f" style="min-width:200px"><label>Filter</label>
        <select id="fl-filter">
          <option value="email">FILTER_VALIDATE_EMAIL</option>
          <option value="int">FILTER_VALIDATE_INT (17-60)</option>
          <option value="url">FILTER_VALIDATE_URL</option>
          <option value="bool">FILTER_VALIDATE_BOOLEAN</option>
          <option value="san">FILTER_SANITIZE_NUMBER_INT</option>
        </select></div>
      <div class="f grow"><label>Nilai yang diuji</label><input type="text" id="fl-val" placeholder="budi@ atau 25 atau 3.14"></div>
    </div>
    <div class="f-row mt">
      <button class="btn small" id="fl-run">Jalankan filter_var()</button>
      <button class="btn ghost small" id="fl-preset">Contoh cepat</button></div>
    <div class="demo-out" id="fl-out">Pilih filter, isi nilai, jalankan. Lihat hasilnya seperti var_dump() di PHP.</div>
  </div>`;
  $("#fl-run").addEventListener("click", runFilter);
  $("#fl-preset").addEventListener("click", () => {
    const sel = $("#fl-filter");
    const val = $("#fl-val");
    const presets = [
      ["email", "budi@"], ["email", "budi@kampus.ac.id"], ["int", "0"],
      ["int", "25"], ["int", "70"], ["int", "abc"], ["url", "php.net"],
      ["url", "https://php.net"], ["bool", "yes"], ["bool", "abc"],
      ["san", "Rp 1.500abc"]
    ];
    const p = presets[Math.floor(Math.random() * presets.length)];
    sel.value = p[0]; val.value = p[1]; runFilter();
  });
  function runFilter() {
    const f = $("#fl-filter").value, v = $("#fl-val").value;
    const call = `filter_var(${JSON.stringify(v)}, ${f.toUpperCase()})`;
    let result, note;
    if (f === "email") {
      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
      result = ok ? `string(${v.length}) "${esc(v)}"` : "bool(false)";
      note = ok ? "format email valid, diterima" : "format email tidak valid, ditolak";
    } else if (f === "int") {
      result = "bool(false)"; note = "ditolak atau di luar rentang 17-60";
      if (/^-?\d+$/.test(v)) {
        const n = parseInt(v, 10);
        if (n >= 17 && n <= 60) { result = `int(${n})`; note = "bilangan bulat dalam 17-60, diterima"; }
        else note = "bilangan bulat, tapi di luar rentang min_range/max_range";
      }
      if (v === "0") { result = "int(0)"; note = "0 VALID tapi falsy: pakai === false, jangan !"; }
    } else if (f === "url") {
      const ok = /^(https?):\/\/.+\..+/.test(v);
      result = ok ? `string(${v.length}) "${esc(v)}"` : "bool(false)";
      note = ok ? "URL valid dengan skema" : "butuh skema lengkap (https://...)";
    } else if (f === "bool") {
      if (["true", "false", "yes", "no", "on", "off", "1", "0"].includes(v.toLowerCase())) {
        result = v.toLowerCase() === "true" || v.toLowerCase() === "yes" || v.toLowerCase() === "on" || v.toLowerCase() === "1" ? "bool(true)" : "bool(false)";
        note = v.toLowerCase() === "false" || v.toLowerCase() === "no" ? "false itu VALID: gagal saja yang NULL" : "nilai boolean valid";
      } else { result = "NULL (dengan FILTER_NULL_ON_FAILURE)"; note = "bukan nilai boolean → null, bukan false"; }
    } else {
      const clean = v.replace(/[^0-9+\-]/g, "");
      result = `string(${clean.length}) "${esc(clean)}"`;
      note = "sanitasi: angka, + dan - dipertahankan, sisanya dibuang";
    }
    $("#fl-out").innerHTML =
      `<span class="hl-php">${esc(call)}</span>\n<span class="hl-cm">// hasil:</span> <b>${result}</b>\n<span class="ok">→ ${note}</span>`;
  }
}

/* ---- demo 3 (P11): lab string ---- */
function buildDemoString(box) {
  box.innerHTML = `<div class="demo-head"><span class="pulse"></span> string_dasar.php</div>
  <div class="demo-body">
    <div class="f-row">
      <div class="f grow"><label>Teks</label><input type="text" id="ds-teks" value="Pemrograman"></div>
      <div class="f" style="min-width:190px"><label>Fungsi</label>
        <select id="ds-fn">
          <option value="strlen">strlen()</option>
          <option value="mb">mb_strlen()</option>
          <option value="upper">strtoupper()</option>
          <option value="lower">strtolower()</option>
          <option value="substr">substr()</option>
          <option value="repeat">str_repeat()</option>
          <option value="replace">str_replace()</option>
        </select></div>
    </div>
    <div class="f-row mt" id="ds-params">
      <div class="f" style="min-width:100px"><label>Mulai (indeks)</label><input type="number" id="ds-mulai" value="0"></div>
      <div class="f" style="min-width:100px"><label>Panjang (opsional)</label><input type="number" id="ds-panjang" value="3"></div>
      <div class="f grow" style="display:none" id="ds-cari-wrap"><label>Yang dicari</label><input type="text" id="ds-cari" value="PHP"></div>
      <div class="f grow" style="display:none" id="ds-ganti-wrap"><label>Pengganti</label><input type="text" id="ds-ganti" value="MySQL"></div>
    </div>
    <div class="f-row mt"><button class="btn small" id="ds-run">Jalankan</button>
      <button class="btn ghost small" id="ds-preset">Contoh Café</button></div>
    <div class="demo-out" id="ds-out">Ketik teks, pilih fungsi, jalankan. Perhatikan: fungsi TIDAK mengubah teks asli.</div>
  </div>`;
  $("#ds-fn").addEventListener("change", () => {
    const f = $("#ds-fn").value;
    $("#ds-cari-wrap").style.display = f === "replace" ? "" : "none";
    $("#ds-ganti-wrap").style.display = f === "replace" ? "" : "none";
    $("#ds-mulai").closest(".f").style.display = f === "substr" ? "" : "none";
    $("#ds-panjang").closest(".f").style.display = f === "substr" ? "" : "none";
  });
  $("#ds-preset").addEventListener("click", () => { $("#ds-teks").value = "Café"; $("#ds-fn").value = "strlen"; runS(); });
  $("#ds-run").addEventListener("click", runS);
  function runS() {
    const teks = $("#ds-teks").value, f = $("#ds-fn").value;
    let result, note;
    if (f === "strlen") {
      const bytes = new TextEncoder().encode(teks).length;
      result = bytes + " byte";
      note = "strlen menghitung BYTE. 'Café' = 5, bukan 4";
    } else if (f === "mb") {
      result = [...teks].length + " karakter";
      note = "mb_strlen menghitung karakter sebenarnya (UTF-8)";
    } else if (f === "upper") { result = teks.toUpperCase(); note = "mengembalikan string baru, teks asli tidak berubah"; }
    else if (f === "lower") { result = teks.toLowerCase(); note = "mengembalikan string baru, teks asli tidak berubah"; }
    else if (f === "repeat") { result = "*".repeat(Math.max(0, +$("#ds-panjang").value || 3)); note = "str_repeat('*', n): bikin deret karakter"; }
    else if (f === "replace") {
      const cari = $("#ds-cari").value, ganti = $("#ds-ganti").value;
      result = teks.split(cari).join(ganti); note = "str_replace: ganti semua kemunculan";
    } else {
      let mulai = +$("#ds-mulai").value || 0, panjang = +$("#ds-panjang").value;
      result = String.prototype.substr.call(teks, mulai, panjang || undefined);
      note = "substr($teks, $mulai, $panjang): negatif mulai = dari belakang";
    }
    $("#ds-out").innerHTML =
      `<span class="hl-fn">${esc(f)}</span>("${esc(teks)}") → <b class="ok">${esc(result)}</b>\n<span class="hl-cm">// ${note}</span>`;
  }
}

/* ---- demo 4 (P12): pointer & mode file ---- */
function buildDemoFile(box) {
  const mk = () => `<div class="demo-head"><span class="pulse"></span> catatan.txt (isi awal: ABCDEF)</div>
  <div class="demo-body">
    <div class="file-box" id="df-cells"></div>
    <div class="f-row mt">
      <div class="f" style="min-width:120px"><label>Mode fopen()</label>
        <select id="df-mode"><option value="r">r (baca saja)</option><option value="w">w (tulis, kosongkan)</option><option value="a">a (tambah di akhir)</option></select></div>
      <div class="f" style="min-width:100px"><label>fread(n)</label><input type="number" id="df-n" value="2" min="1" max="6"></div>
      <button class="btn small" id="df-fread">fread()</button>
      <button class="btn small amber" id="df-fwrite">fwrite("X")</button>
      <button class="btn ghost small" id="df-rewind">rewind()</button>
      <button class="btn ghost small" id="df-reset">Reset</button>
    </div>
    <div class="demo-out" id="df-out">Pilih mode, lalu coba fread / fwrite. Perhatikan pointer dan isi file.</div>
  </div>`;
  box.innerHTML = mk();
  let content = ["A", "B", "C", "D", "E", "F"], pos = 0, mode = "r";
  const cells = () => $("#df-cells"), out = () => $("#df-out");
  function render() {
    cells().innerHTML = content.map((c, i) => `
      <div class="file-cell ${i === pos ? "pointer" : ""}"><span class="idx">${i}</span>${i === pos ? "▸" : ""}${esc(c)}</div>`).join("");
    out().innerHTML = `<span class="hl-cm">// mode: ${mode} · pointer di posisi ${pos} · isi: "${esc(content.join(""))}"</span>`;
  }
  function log(txt) { out().innerHTML = txt + "<br><span class='hl-cm'>// pointer: " + pos + " · isi: \"" + esc(content.join("")) + "\"</span>"; }
  $("#df-mode").addEventListener("change", () => {
    mode = $("#df-mode").value;
    if (mode === "w") {
      content = []; pos = 0;
      log(`<span class="bad no">⚠ mode w: isi lama DIKOSONGKAN saat file dibuka</span>`);
    } else log(`<span class="ok">mode ${mode} dipilih. ${mode === "a" ? "Penulisan di akhir, isi lama dipertahankan." : "Hanya bisa membaca."}</span>`);
    render();
  });
  $("#df-fread").addEventListener("click", () => {
    const n = Math.max(1, +$("#df-n").value || 1);
    if (pos >= content.length) { log(`<span class="bad">fread(${n}) → false: sudah habis (pointer di akhir)</span>`); return; }
    const part = content.slice(pos, pos + n).join("");
    pos = Math.min(content.length, pos + n);
    log(`fread(${n}) → "<b class="ok">${esc(part)}</b>" (pointer maju ${n})`);
    $("#df-cells").innerHTML = content.map((c, i) => `
      <div class="file-cell ${i === pos ? "pointer" : ""}"><span class="idx">${i}</span>${i === pos ? "▸" : ""}${esc(c)}</div>`).join("");
  });
  $("#df-fwrite").addEventListener("click", () => {
    if (mode === "r") { log(`<span class="bad">Ditolak: mode r hanya bisa membaca.</span>`); return; }
    if (mode === "w") { content = ["X"]; pos = 1; log(`fwrite("X") [mode w] → file kosong duluan, isi jadi "<b>${esc(content.join(""))}</b>"`); }
    else { content.push("X"); pos = content.length; log(`fwrite("X") [mode a] → ditambah di akhir, isi jadi "<b>${esc(content.join(""))}</b>"`); }
    render();
  });
  $("#df-rewind").addEventListener("click", () => { pos = 0; log("rewind() → pointer kembali ke 0"); render(); });
  $("#df-reset").addEventListener("click", () => { content = ["A","B","C","D","E","F"]; pos = 0; mode = "r"; $("#df-mode").value = "r"; render(); });
  render();
}

/* ---- demo 5 (P13): SQL injection + CRUD ---- */
function buildDemoCrud(box) {
  box.innerHTML = `<div class="demo-head"><span class="pulse"></span> SQL injection vs prepared statement</div>
  <div class="demo-body">
    <div class="table-w"><table>
      <thead><tr><th>id</th><th>nim</th><th>nama</th><th>jurusan</th></tr></thead>
      <tbody id="crud-tbody">
        <tr><td>1</td><td>20260001</td><td>Budi Santoso</td><td>Informatika</td></tr>
        <tr><td>2</td><td>20260002</td><td>Siti Aminah</td><td>Sistem Informasi</td></tr>
        <tr><td>3</td><td>20260003</td><td>Andi Pratama</td><td>Informatika</td></tr>
      </tbody></table></div>
    <div class="f-row mt">
      <div class="f" style="min-width:170px"><label>NIM yang dicari</label><input type="text" id="crud-nim" placeholder="20260001"></div>
      <div class="f" style="min-width:140px"><label>Cara jalan</label>
        <select id="crud-way"><option value="naif">Query naif (gabung string)</option><option value="prep">Prepared statement (?)</option></select></div>
      <button class="btn small" id="crud-run">Jalankan SELECT</button>
      <button class="btn ghost small" id="crud-inject">Isi ' OR '1'='1</button>
    </div>
    <div class="demo-out" id="crud-out">Coba cari NIM biasa, lalu klik "Isi ' OR '1'='1" dan lihat bedanya.</div>
  </div>`;
  const rows = [
    { id: 1, nim: "20260001", nama: "Budi Santoso", jurusan: "Informatika" },
    { id: 2, nim: "20260002", nama: "Siti Aminah", jurusan: "Sistem Informasi" },
    { id: 3, nim: "20260003", nama: "Andi Pratama", jurusan: "Informatika" }
  ];
  $("#crud-inject").addEventListener("click", () => { $("#crud-nim").value = "' OR '1'='1"; });
  $("#crud-run").addEventListener("click", () => {
    const nim = $("#crud-nim").value, way = $("#crud-way").value;
    const found = rows.filter(r => r.nim === nim);
    const isAttack = /'(.*)'/.test(nim);
    let out;
    if (way === "naif") {
      out = `<span class="hl-php">$sql = "SELECT * FROM mahasiswa WHERE nim = '<span class="hl-st">${esc(nim)}</span>'";</span>`;
      if (isAttack) out += `\n<span class="bad">⚠ HASIL: SEMUA ${rows.length} baris bocor!</span>
        <span class="hl-cm">// tanda ' menutup teks lebih awal, '1'='1' selalu benar</span>`;
      else if (found.length) out += `\n<span class="ok">→ 1 baris cocok: ${esc(found[0].nama)}</span>`;
      else out += `\n<span class="bad">→ 0 baris (tidak ditemukan)</span>`;
    } else {
      out = `<span class="hl-php">$sql = "SELECT * FROM mahasiswa WHERE nim = ?";</span>\n<span class="hl-cm">// data dikirim terpisah, dianggap teks biasa</span>`;
      if (isAttack) out += `\n<span class="ok">→ 0 baris. Aman! Isian hanya dicocokkan sebagai teks.</span>`;
      else if (found.length) out += `\n<span class="ok">→ 1 baris cocok: ${esc(found[0].nama)}</span>`;
      else out += `\n<span class="bad">→ 0 baris (tidak ditemukan)</span>`;
    }
    $("#crud-out").innerHTML = out;
  });
}

/* build semua demo */
MATERI.forEach(buildDemo);
/* ============================================================
   LATIHAN KODE — tulis PHP sendiri, divalidasi di browser.
   Engine: php-wasm (PHP 8.4) dijalankan di Web Worker,
   jadi infinite loop tidak membekukan halaman (worker dibunuh).
   Butuh internet saat pertama kali (engine ±12 MB, lalu di-cache).
   ============================================================ */
const PHPW_CDN = "https://cdn.jsdelivr.net/npm/php-wasm@0.2.0";

function latihanSlide(m, ex, xi) {
  return `<div class="rise" style="--d:.02s"><span class="kicker"><span class="dot"></span>Latihan Kode ${xi + 1}</span></div>
  <h2 class="rise" style="--d:.09s">✍️ ${esc(ex.judul)}</h2>
  <p class="lead rise" style="--d:.16s">${esc(ex.soal)}</p>
  <div class="ex-box rise" style="--c:${m.color};--d:.22s">
    <textarea class="ex-editor" rows="13" spellcheck="false" aria-label="Editor kode PHP">${esc(ex.starter)}</textarea>
    <div class="ex-bar">
      <button class="btn small" data-lx="run">▶ Jalankan</button>
      <button class="btn small amber" data-lx="check">✓ Cek Jawaban</button>
      <button class="btn ghost small" data-lx="hint">💡 Petunjuk</button>
      <button class="btn ghost small" data-lx="solve">👀 Solusi</button>
      <span class="ex-status" data-role="status"></span>
    </div>
    <div class="ex-out" data-role="out" hidden></div>
  </div>
  <p class="hint mt"><kbd>limit</kbd> 8 detik per eksekusi · butuh internet pertama kali (engine PHP ±12 MB, lalu di-cache browser)</p>`;
}

/* ---- worker PHP: thread terpisah agar infinite loop bisa dihentikan ---- */
const phpRunner = (() => {
  let worker = null, seq = 0;
  const pending = new Map();
  function boot() {
    if (worker) return worker;
    const code = `
      // shim: glue php-wasm butuh window/document, di worker tidak ada
      self.window = self;
      self.document = new Proxy({}, {
        get(t, k) {
          if (k === 'body') return null;
          if (k === 'documentElement') return t._de || (t._de = { style: {} });
          if (k === 'styleSheets') return [];
          if (k === 'visibilityState') return 'visible';
          if (k === 'title') return '';
          if (k === 'addEventListener' || k === 'removeEventListener' || k === 'dispatchEvent') return () => {};
          if (k === 'querySelector' || k === 'getElementById' || k === 'querySelectorAll') return () => null;
          if (k === 'createElement') return () => t._de;
          return undefined;
        },
        set() { return true; }
      });
      let php = null;
      self.onmessage = async (e) => {
        const { id, code } = e.data;
        try {
          const { PhpWeb } = await import('${PHPW_CDN}/PhpWeb.mjs');
          if (!php) { php = new PhpWeb({ version: "8.4" }); await php.binary; }
          let stdout = "", stderr = "";
          php.onoutput = ev => { stdout += ev.detail[0]; };
          php.onerror  = ev => { stderr += ev.detail[0]; };
          await php.run(code);
          self.postMessage({ id, stdout, stderr });
        } catch (err) {
          self.postMessage({ id, error: String((err && err.message) || err) });
        }
      };
    `;
    const blob = new Blob([code], { type: "text/javascript" });
    worker = new Worker(URL.createObjectURL(blob));
    worker.onmessage = ev => {
      const p = pending.get(ev.data.id);
      if (p) { pending.delete(ev.data.id); clearTimeout(p.t); p.resolve(ev.data); }
    };
    worker.onerror = ev => {
      const errs = pending;
      pending.clear(); worker = null;
      errs.forEach(p => { clearTimeout(p.t); p.resolve({ error: "Worker gagal memuat PHP: " + (ev.message || "") }); });
    };
    return worker;
  }
  return function runCode(code, timeout = 8000) {
    return new Promise(resolve => {
      const id = ++seq;
      pending.set(id, { resolve, t: setTimeout(() => {
        if (pending.delete(id)) {
          try { if (worker) worker.terminate(); } catch (err) {}
          worker = null;   // matikan worker = hentikan infinite loop
          resolve({ timedOut: true });
        }
      }, timeout) });
      try { boot().postMessage({ id, code }); }
      catch (err) {
        const pr = pending.get(id);
        if (pr) { pending.delete(id); clearTimeout(pr.t); resolve({ error: String((err && err.message) || err) }); }
      }
    });
  };
})();

/* ---- badge progres latihan per materi (localStorage) ---- */
function updateLatihanUI() {
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem("pemdas-latihan") || "{}"); } catch (err) {}
  MATERI.forEach(m => {
    const list = m.latihan || [];
    const done = list.filter((ex, xi) => saved[m.id + "-" + xi]).length;
    const badge = document.querySelector('[data-latih="' + m.id + '"]');
    if (badge) {
      badge.textContent = "Kode " + done + "/" + list.length;
      badge.classList.toggle("done", list.length > 0 && done === list.length);
    }
  });
}
