# Aplikasi Catatan Pribadi

Aplikasi web sederhana untuk mencatat dan mengelola catatan pribadi dengan fitur arsip. Dibangun menggunakan React dan Vite.

## Fitur

- ✍️ Membuat catatan baru dengan judul dan isi
- 📝 Menampilkan daftar catatan aktif
- 📦 Mengarsipkan catatan
- 🗑️ Menghapus catatan
- 📂 Melihat catatan yang diarsipkan
- 💾 Data tersimpan secara lokal

## Struktur Proyek

```
Aplikasi Catatan Pribadi/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── ArchivedButton.jsx    # Tombol untuk arsip/unarsip
│   │   ├── DeleteButton.jsx      # Tombol hapus catatan
│   │   ├── NoteApps.jsx          # Komponen utama aplikasi
│   │   ├── NoteInput.jsx         # Form input catatan baru
│   │   ├── NoteItem.jsx          # Item catatan individual
│   │   ├── NoteList.jsx          # Daftar catatan
│   │   ├── NoteNotes.jsx         # Wrapper untuk notes
│   │   └── NoteTitle.jsx         # Judul catatan
│   ├── styles/
│   │   └── style.css             # Styling aplikasi
│   ├── utils/
│   │   └── index.js              # Fungsi utility & data awal
│   └── index.jsx                 # Entry point aplikasi
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Teknologi yang Digunakan

- **React** - Library JavaScript untuk membangun UI
- **Vite** - Build tool dan development server
- **ESLint** - Linter untuk menjaga kualitas kode

## Cara Menjalankan

### Prasyarat

- Node.js (versi 14 atau lebih baru)
- npm atau yarn

### Instalasi

1. Clone repository ini

```bash
git clone <url-repository>
cd "Aplikasi Catatan Pribadi"
```

2. Install dependencies

```bash
npm install
```

3. Jalankan development server

```bash
npm run dev
```

4. Buka browser dan akses `http://localhost:5173`

## Scripts

- `npm run dev` - Menjalankan development server
- `npm run build` - Build aplikasi untuk production
- `npm run preview` - Preview build production
- `npm run lint` - Menjalankan ESLint untuk cek kualitas kode

## Cara Penggunaan

1. **Membuat Catatan Baru**

   - Isi judul catatan di kolom "Judul"
   - Tulis isi catatan di kolom "Catatan"
   - Klik tombol "Buat" untuk menyimpan

2. **Mengarsipkan Catatan**

   - Klik tombol "Arsipkan" pada catatan yang ingin diarsipkan
   - Catatan akan dipindahkan ke bagian "Catatan Arsip"

3. **Menghapus Catatan**

   - Klik tombol "Hapus" pada catatan yang ingin dihapus
   - Catatan akan dihapus secara permanen

4. **Membatalkan Arsip**
   - Pada bagian "Catatan Arsip", klik tombol "Pindahkan"
   - Catatan akan kembali ke daftar catatan aktif
