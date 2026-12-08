# Portfolio — Zahra Rokhadatul Aisy Ramadhani

🌐 **Live:** <https://zidan-cmiw.github.io/portozahra/>

Website portofolio yang dibuat dari deck **`Portofolio Desain Zahra.pptx`**.
Tiap slide di deck menjadi halaman web dengan desain yang mengikuti PPT-nya
(tata letak, warna, foto, ikon, dan tipografi Poppins), lalu dilengkapi
navigasi tab, tombol panah, dan dukungan keyboard/swipe supaya gampang
dipindah-pindah.

## Preview

| Mobile (390px) | Tablet (768px) | Desktop (1440px+) |
| --- | --- | --- |
| ![Mobile](preview/mobile-home.png) | ![Tablet](preview/tablet-home.png) | ![Desktop](preview/desktop-home.png) |

Halaman Projects di HP: ![Mobile projects](preview/mobile-projects.png)

## Cara membuka

**Online:** buka <https://zidan-cmiw.github.io/portozahra/> (sudah aktif).

**Offline / lokal:** klik dua kali **`index.html`** — tidak butuh server, build
step, atau internet. Font Poppins ditanam langsung di CSS dan semua gambar
bersifat lokal, jadi website tetap tampil benar walaupun dibuka langsung dari
folder (`file://`).

Website ini di-host dengan GitHub Pages dari branch `main` folder root repo
<https://github.com/zidan-cmiw/portozahra>. Setiap kali ada commit baru ke
`main`, Pages otomatis rebuild (± 1 menit).

Untuk versi online, upload seluruh folder ini ke hosting statis apa pun
(GitHub Pages, Netlify, Vercel, cPanel, dll.) — tidak ada konfigurasi khusus.

## Navigasi

| Aksi | Cara |
| --- | --- |
| Pindah bagian (tab) | Klik tab di atas: Home, About, Education, Skills, Projects, Achievements, Contact |
| Slide berikutnya / sebelumnya | Tombol `‹` `›` di kanan atas, atau tombol `←` `→` keyboard |
| Lompat ke slide mana pun | Titik-titik di bawah, atau URL hash (mis. `index.html#contact`) |
| Slide awal & akhir | Tombol `Home` / `End` di keyboard |
| Mobile | Swipe kiri/kanan di area slide, atau tab yang bisa di-scroll |

Tab `Projects` berisi 4 halaman (Resq-Box; RoomBook & Garuda Play; CloudLearn,
CarbonTrack, BahariKu; LearnEarn, DiscoverIt, Nutri-Ze), dan `Contact` berisi
2 halaman (Contact Me + Thank You).

## Responsif

Website ini menyesuaikan diri dari HP kecil sampai layar lebar:

| Lebar layar | Tampilan |
| --- | --- |
| ≤ 860px (HP & tablet potret) | Slide disusun ulang jadi halaman vertikal: judul, teks, lalu foto/screenshot; tab jadi baris yang bisa di-scroll dengan fade di tepi; konten rata kiri dengan ukuran font menyesuaikan |
| 861 – 1100px (tablet lanskap / laptop kecil) | Slide 16:9 diskalakan penuh, header & navigasi menyesuaikan |
| ≥ 1101px (desktop) | Slide 16:9 tampil besar di tengah, tab + panah + titik navigasi lengkap |

Sudah diuji tanpa overflow horizontal pada lebar **360, 390, 430, 500, 768,
860, 1024, 1280, 1440, dan 1920 px**. Layout mobile otomatis aktif tanpa
tombol tambahan — cukup buka di HP atau kecilkan jendela browser.

## Link

Judul proyek dan kontak memakai hyperlink yang sudah ada di file PPT:

- Resq-Box → <https://resq-box.pages.dev/workspace?mission=job_01>
- RoomBook, CloudLearn, CarbonTrack, BahariKu, DiscoverIt, Nutri-Ze, LearnEarn,
  Garuda Play → tautan Figma masing-masing
- Telepon → WhatsApp (`wa.me`), email, Instagram, dan LinkedIn sesuai isi deck

## Struktur file

```
index.html            Halaman utama (berisi 11 slide)
css/fonts.css         Font Poppins (di-embed sebagai base64)
css/style.css         Tampilan aplikasi: header, tab, stage, rail, animasi
css/slides.css        Posisi & gaya tiap elemen slide (generated dari PPT)
css/mobile.css        Layout responsif (tampilan HP/tablet)
js/app.js             Navigasi slide, hash routing, keyboard, swipe, scaling
assets/media/         Foto, ikon, screenshot, dan ornamen hasil ekstrak PPT
assets/og-cover.png   Gambar preview saat link dibagikan (og:image)
assets/favicon.svg    Ikon tab browser
```

## Cara mengubah isi

Website ini HTML/CSS/JS biasa. Semua teks ada di `index.html`, di dalam
`<section class="slide ...">`; elemennya diberi class `e<ID>` dan posisinya diatur
di `css/slides.css`. Ganti teks langsung di HTML, atau ganti gambar di
`assets/media/` dengan nama file yang sama.

Tips:

- Warna utama: `#0958A7`; font: Poppins (400–900).
- Untuk mengubah judul yang berupa link (mis. "Resq-Box"), edit `<a href="…">`
  di dalam heading-nya.
- Halaman desktop dirancang pada kanvas 1920×1080 dan diskalakan otomatis
  mengikuti jendela; ukuran di `css/slides.css` memakai satuan px kanvas itu.
- Kalau nanti isi PPT berubah dan mau dibuat ulang, minta regenerate — layout
  di-generate dari file PPTX aslinya.

## Catatan desain

- Teks judul besar (`port`, `folio`, `Achievements`, `Contact Me`) memakai
  *gradient fill* persis seperti di file PPT, jadi di PowerPoint dan di web
  tampil sama.
- Efek blur pada bunga dan bayangan pada elemen foto ikut diekstrak dari PPT
  sehingga tampilan dekat dengan aslinya.
- Semua 11 slide desktop 1:1 dengan deck; di layar kecil tiap halaman disusun
  ulang supaya tetap nyaman dibaca.

© 2026 Zahra Rokhadatul Aisy Ramadhani
