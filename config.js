// Ubah isi undangan di sini. Tidak memerlukan database atau proses build.
window.INVITATION = {
  couple: 'Ucok & Butet',
  date: '2026-08-15T09:00:00+07:00',
  city: 'Jakarta',
  coverTitle: 'The Wedding Of',
  greeting: 'Atas berkat dan rahmat Tuhan Yang Maha Esa, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami.',
  groom: {
    name: 'Ucok Sinaga',
    parents: 'Bapak T. Sinaga & Ibu M. br. Nainggolan',
    instagram: 'ucok.sinaga',
    photo: 'assets/groom.jpg'
  },
  bride: {
    name: 'Butet Simanjuntak',
    parents: 'Bapak J. Simanjuntak & Ibu R. br. Hutagalung',
    instagram: 'butet.simanjuntak',
    photo: 'assets/bride.jpg'
  },
  coverImages: ['assets/cover-1.jpg', 'assets/cover-2.jpg', 'assets/cover-3.jpg'],
  closingImage: 'assets/closing.jpg',
  story: [
    { title: 'Pertemuan Pertama', text: 'Kami pertama bertemu di kampus, saling bertukar senyum tanpa mengetahui bahwa takdir telah menyatukan hati kami.' },
    { title: 'Jatuh Cinta', text: 'Seiring berjalannya waktu, pertemanan itu berkembang menjadi perasaan yang lebih dalam — cinta yang tulus dan abadi.' },
    { title: 'Lamaran', text: 'Dengan restu keluarga dan doa yang tak henti, kami memutuskan untuk melangkah bersama menuju mahligai pernikahan.' }
  ],
  quote: 'Kasih itu sabar; kasih itu murah hati; ia tidak cemburu. Ia tidak memegahkan diri dan tidak sombong.',
  quoteSource: '1 Korintus 13:4',
  events: [
    { title: 'Pemberkatan Nikah', date: '2026-08-15', start: '09:00', end: '11:00', venue: 'HKBP Sudirman', address: 'Jl. Jend. Sudirman No. 123, Jakarta', mapsUrl: '' },
    { title: 'Pesta Adat', subtitle: 'Ulaon Unjuk', date: '2026-08-15', start: '12:00', end: '', venue: 'Gedung Mulia Raja', address: 'Jl. Kebon Nanas, Jakarta Timur', mapsUrl: '' }
  ],
  cohosts: [{ name: 'Bp. Ucok / Br. Manurung', relation: 'Natorasna', city: 'Jakarta' }],
  gallery: Array.from({ length: 8 }, (_, i) => 'assets/gallery-' + (i + 1) + '.jpg'),
  // Kosongkan untuk menampilkan pilihan kontak WhatsApp. Isi nomor pengantin
  // dengan format internasional, misalnya 62812xxxxxxxx (tanpa tanda +).
  whatsapp: '',
  music: { file: 'assets/music.mp3', title: 'Sasada Ho', artist: 'Rany Dorman', autoplay: true },
  closing: 'Kehadiran dan doa restu Bapak / Ibu / Saudara/i merupakan suatu kehormatan dan kebahagiaan bagi kami.',
  salutation: 'Mauliate Godang — Horas!'
};
