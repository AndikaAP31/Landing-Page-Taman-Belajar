# Landing Page Penitipan Anak

Landing page modern dan responsif untuk layanan penitipan anak yang dibangun dengan React, TypeScript, dan Tailwind CSS. Website ini dirancang untuk memberikan informasi lengkap tentang layanan penitipan anak dengan antarmuka yang menarik dan user-friendly.

## 📋 Deskripsi

Landing page ini menampilkan informasi lengkap tentang layanan penitipan anak, termasuk fitur-fitur unggulan, layanan yang tersedia, testimoni dari orang tua, paket harga, dan formulir pendaftaran.

## ✨ Fitur

- **Hero Section** - Bagian utama dengan call-to-action yang menarik
- **Features Section** - Menampilkan keunggulan layanan (Pengasuh Bersertifikat, Fasilitas Aman, dll)
- **Services Section** - Informasi detail tentang layanan untuk berbagai kelompok usia:
  - Kelompok Bayi (1-2 tahun)
  - Kelompok Batita (2-3 tahun)
  - Kelompok Balita (3-5 tahun)
- **Testimonials** - Testimoni dari orang tua yang telah menggunakan layanan
- **Pricing** - Paket harga yang tersedia
- **Registration Form** - Formulir pendaftaran untuk calon pengguna
- **Footer** - Informasi kontak dan link penting
- **Responsive Design** - Tampilan yang optimal di berbagai perangkat (desktop, tablet, mobile)

## 🛠️ Teknologi yang Digunakan

### Core Technologies
- **React 18.3.1** - Library JavaScript untuk membangun user interface
- **TypeScript** - Superset JavaScript dengan type safety
- **Vite 6.3.5** - Build tool dan development server yang cepat
- **Tailwind CSS** - Utility-first CSS framework

### UI Components
- **Radix UI** - Komponen UI primitif yang dapat diakses dan dapat dikustomisasi
- **Lucide React** - Icon library yang modern dan ringan
- **Sonner** - Toast notification library

### Form Handling
- **React Hook Form** - Library untuk manajemen form yang performant

### Other Libraries
- **Embla Carousel** - Carousel/slider component
- **Recharts** - Chart library untuk visualisasi data
- **Class Variance Authority** - Utility untuk variant management

## 📦 Instalasi

### Prasyarat
- Node.js (versi 18 atau lebih tinggi)
- npm atau yarn

### Langkah-langkah Instalasi

1. **Clone repository atau download project**
   ```bash
   git clone <repository-url>
   cd "Landing Page Penitipan Anak"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Jalankan development server**
   ```bash
   npm run dev
   ```

4. **Buka browser**
   - Website akan otomatis terbuka di `http://localhost:3000`
   - Jika tidak, buka manual di browser Anda

## 🚀 Build untuk Production

Untuk membuat build production:

```bash
npm run build
```

Build files akan tersimpan di folder `build/` yang siap untuk di-deploy ke hosting server.

## 📁 Struktur Project

```
Landing Page Penitipan Anak/
├── src/
│   ├── assets/              # Gambar dan asset lainnya
│   ├── components/          # Komponen React
│   │   ├── Header.tsx      # Header/Navigation
│   │   ├── Hero.tsx        # Hero section
│   │   ├── Features.tsx    # Features section
│   │   ├── Services.tsx    # Services section
│   │   ├── Testimonials.tsx # Testimonials section
│   │   ├── Pricing.tsx     # Pricing section
│   │   ├── RegistrationForm.tsx # Registration form
│   │   ├── Footer.tsx      # Footer
│   │   ├── figma/          # Figma-related components
│   │   └── ui/             # Reusable UI components (shadcn/ui)
│   ├── styles/             # Global styles
│   ├── guidelines/         # Project guidelines
│   ├── App.tsx             # Main App component
│   ├── main.tsx            # Entry point
│   └── index.css           # Main CSS file
├── index.html              # HTML template
├── package.json            # Dependencies dan scripts
├── vite.config.ts          # Vite configuration
└── README.md               # Dokumentasi project
```

## 🎨 Customization

### Mengubah Warna Theme
Warna theme dapat diubah melalui file CSS di `src/index.css` atau `src/styles/globals.css`. Cari variabel CSS untuk warna primary, accent, dan secondary.

### Menambah/Mengubah Konten
- **Hero Section**: Edit `src/components/Hero.tsx`
- **Features**: Edit array `features` di `src/components/Features.tsx`
- **Services**: Edit array `serviceDetails` di `src/components/Services.tsx`
- **Testimonials**: Edit data testimonials di `src/components/Testimonials.tsx`
- **Pricing**: Edit paket harga di `src/components/Pricing.tsx`

## 📝 Scripts

- `npm run dev` - Menjalankan development server
- `npm run build` - Membuat production build

## 🌐 Browser Support

Website ini kompatibel dengan browser modern:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 Lisensi

Project ini adalah private project. Semua hak cipta dilindungi.

## 👥 Kontribusi

Project ini adalah project pribadi. Jika Anda ingin berkontribusi atau melaporkan bug, silakan buat issue di repository.

## 📞 Support

Untuk pertanyaan atau dukungan, silakan hubungi melalui:
- Email: [your-email@example.com]
- Website: [your-website.com]

---

**Dibuat dengan ❤️ menggunakan React dan TypeScript**
