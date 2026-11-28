# Undangan Pernikahan — Batak Nauli

Undangan pernikahan Ucok & Butet dengan HTML, CSS, dan JavaScript biasa. Tidak ada database, backend, instalasi dependensi, atau proses build. Foto, ornamen Batak, font, dan musik disimpan lokal di `assets/`.

## GitHub Pages

File website berada langsung di root repository. Di **Settings → Pages**, pilih **Deploy from a branch**, branch **main**, folder **/ (root)**.

Alamat website setelah GitHub Pages aktif: https://monaeka-rianchris.github.io/

Undangan personal: `https://monaeka-rianchris.github.io/?to=Nama%20Tamu`.

## Menjalankan secara lokal

Buka `index.html` langsung di browser atau jalankan dari folder repository:

```sh
python -m http.server 8080
```

Lalu buka http://localhost:8080.

## Mengganti isi undangan

Edit `config.js` untuk mengganti nama pasangan, tanggal, foto, orang tua, Instagram, acara, kisah cinta, daftar turut mengundang, galeri, dan musik. Data awal menggunakan contoh Ucok & Butet dengan tanggal **15 Agustus 2026**. Hitungan mundur berhenti di nol ketika tanggal tersebut sudah berlalu.

Isi `whatsapp` dengan nomor pengantin berformat internasional, misalnya format `62812xxxxxxxx`, tanpa tanda `+`. Jika kosong, pengunjung memilih kontak tujuan di WhatsApp.

## Fitur

- Sampul dengan slideshow dan animasi pembuka.
- Tampilan responsif, profil mempelai, kisah cinta, dan rangkaian acara.
- Hitungan mundur dan unduhan kalender `.ics`.
- Tautan lokasi Google Maps dan Instagram.
- Galeri dengan lightbox, navigasi keyboard, dan penutupan Escape.
- Musik lokal dengan kontrol putar/jeda.
- Formulir RSVP menyiapkan pesan WhatsApp; pengunjung menyelesaikan pengiriman di WhatsApp.
- Salinan ucapan disimpan di `localStorage` browser pengunjung. Ucapan tersebut hanya terlihat di perangkat itu, bukan buku tamu bersama.
- Nama tamu melalui parameter `?to=`, diproses sebagai teks.
- Dukungan `prefers-reduced-motion` dan label aksesibilitas.

## Aset

Pembuatan ulang merujuk pada https://joujou.id/preview-undangan/batak-nauli. Foto, ornamen, dan musik contoh berasal dari aset publik halaman referensi; sumber dicatat di `assets/sources.json`. Font Fraunces dan Plus Jakarta Sans berasal dari Google Fonts; lisensi font disertakan di folder `assets`.

Ganti data, foto, dan musik contoh dengan aset pasangan yang akan menggunakan undangan.
