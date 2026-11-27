# 🌸 Leticia Arinbi — Personal Portfolio & CMS

Website portofolio profesional interaktif dan dinamis yang dilengkapi sistem manajemen konten (CMS) internal, animasi fluid GSAP ScrollTrigger, dukungan multibahasa (ID/EN), serta database lokal SQLite berbasis Prisma ORM.

---

## 📋 Daftar Isi
1. [Teknologi yang Digunakan](#-teknologi-yang-digunakan)
2. [Prasyarat Sistem (System Requirements)](#-prasyarat-sistem-system-requirements)
3. [Panduan Menjalankan Project di Laptop](#-panduan-menjalankan-project-di-laptop)
4. [Akses Halaman & Kredensial CMS](#-akses-halaman--kredensial-cms)
5. [Daftar Perintah Terminal (NPM Scripts)](#-daftar-perintah-terminal-npm-scripts)
6. [Struktur Folder Project](#-struktur-folder-project)
7. [Solusi Masalah Umum (Troubleshooting)](#-solusi-masalah-umum-troubleshooting)

---

## 🚀 Teknologi yang Digunakan

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/) + [React 19](https://react.dev/)
- **Bahasa**: [TypeScript](https://www.typescriptlang.org/)
- **Database & ORM**: SQLite + [Prisma ORM](https://www.prisma.io/) *(Zero-setup, tidak memerlukan instalasi MySQL/PostgreSQL tambahan)*
- **Animasi & Interaktivitas**: [GSAP 3](https://greensock.com/gsap/) + ScrollTrigger + `@gsap/react`
- **Ikon**: [Lucide React](https://lucide.dev/)
- **Styling**: Vanilla CSS modern terstruktur + Design Tokens di `globals.css`

---

## 💻 Prasyarat Sistem (System Requirements)

Sebelum menjalankan project ini, pastikan laptop kamu sudah terinstal:

1. **Node.js** (Versi **18.18.0** ke atas, atau sangat disarankan **Node.js 20.x LTS / 22.x LTS**)  
   *Cek versi Node.js di terminal:*
   ```bash
   node -v
   ```
   *Jika belum punya, unduh di [nodejs.org](https://nodejs.org/).*

2. **Git** *(Opsional, jika project diduplikasi via GitHub)*.
3. **Web Browser Modern** (Google Chrome, Microsoft Edge, Mozilla Firefox, Brave, dll).

---

## 🛠️ Panduan Menjalankan Project di Laptop

Ikuti langkah-langkah mudah di bawah ini secara berurutan:

### 1. Buka Folder Project di Terminal / Code Editor
Buka aplikasi **VS Code** (atau terminal PowerShell / CMD / Git Bash), lalu arahkan ke folder project ini:
```bash
cd leticia-portofolio-main
```

---

### 2. Install Semua Dependencies
Jalankan perintah berikut untuk mengunduh seluruh library yang dibutuhkan:
```bash
npm install
```
> *Catatan: Perintah ini otomatis menjalankan `prisma generate` untuk menyiapkan client database.*

---

### 3. Siapkan File Konfigurasi Environment (`.env`)
Pastikan file bernama `.env` ada di root folder project.  
Jika belum ada, buat file baru bernama `.env` (atau duplikasi dari `.env.example`) dan isi baris berikut:

```env
DATABASE_URL="file:./dev.db"
```
*(Artinya database SQLite akan otomatis dibuat sebagai file lokal bernama `dev.db` tanpa perlu install software database server).*

---

### 4. Setup & Inisialisasi Database
Jalankan sinkronisasi skema tabel database ke SQLite:
```bash
npm run db:push
```

---

### 5. Masukkan Data Awal (Seeding Database)
Jalankan perintah ini untuk mengisi database dengan data awal proyek, pengalaman, keahlian, sertifikasi, serta akun administrator:
```bash
npm run db:seed
```
*Tunggu hingga muncul pesan: `🌱 Seeding database...` dan selesai.*

---

### 6. Jalankan Server Pengembangan (Dev Server)
Mulai jalankan website di laptop kamu:
```bash
npm run dev
```

Jika berhasil, buka browser kamu dan akses:
👉 **[http://localhost:3000](http://localhost:3000)**  
*(Jika port 3000 sedang terpakai aplikasi lain, Next.js akan otomatis mengarahkannya ke `http://localhost:3001`).*

---

## 🔑 Akses Halaman & Kredensial CMS

| Halaman | URL | Keterangan |
| :--- | :--- | :--- |
| **Halaman Portfolio** | `http://localhost:3000` | Tampilan utama portfolio (Hero, About, Projects, Skills, Education, Testimonials, Contact) |
| **Login CMS Admin** | `http://localhost:3000/login` | Halaman login untuk mengelola konten portfolio |
| **Dashboard CMS Admin** | `http://localhost:3000/admin` | Panel admin untuk edit data Project, Experience, Skills, Education, dll. |
| **Prisma Studio (GUI DB)** | `http://localhost:5555` | Antarmuka grafis melihat & mengedit isi tabel database (jalankan `npm run db:studio`) |

### Akun Login Default CMS:
- **Email**: `admin@leticiaarinbi.com`
- **Password**: `admin123`

---

## 📜 Daftar Perintah Terminal (NPM Scripts)

| Perintah | Fungsi |
| :--- | :--- |
| `npm run dev` | Menjalankan server lokal (development mode) |
| `npm run build` | Melakukan compile dan build production |
| `npm run start` | Menjalankan build production |
| `npm run db:push` | Menerapkan struktur skema Prisma ke database `dev.db` |
| `npm run db:seed` | Mengisi database dengan data awal portfolio dan akun admin |
| `npm run db:studio` | Membuka Prisma Studio di browser untuk melihat tabel database secara visual |
| `npx prisma generate` | Menghasilkan ulang tipe Prisma Client |

---

## 📁 Struktur Folder Project

```text
leticia-portofolio-main/
├── prisma/
│   ├── schema.prisma      # Skema model tabel database (User, Project, Skill, dll)
│   ├── seed.ts            # Script pengisi data awal otomatis
│   └── dev.db             # File database lokal SQLite (terbuat setelah db:push)
├── public/
│   ├── assets/            # Aset gambar project, avatar, logo institusi
│   └── uploads/           # File media yang diunggah melalui CMS
├── src/
│   ├── app/
│   │   ├── admin/         # Halaman Dashboard CMS internal
│   │   ├── api/           # Endpoint API Route (Proyek, Pengalaman, Auth, dll)
│   │   ├── login/         # Halaman autentikasi login Admin
│   │   ├── layout.tsx     # Root layout Next.js & konfigurasi font
│   │   └── page.tsx       # Halaman utama portfolio
│   ├── components/        # Komponen modular UI (Hero, About, Projects, Skills, Education, dll)
│   ├── context/           # LanguageContext (pengatur bilingual ID & EN)
│   └── styles/
│       └── globals.css    # Styling utama, animasi GSAP, tema warna & responsif
├── .env                   # Variabel environment (DATABASE_URL)
├── package.json           # Dependensi dan scripts project
└── README.md              # Dokumentasi panduan project ini
```

---

## ❓ Solusi Masalah Umum (Troubleshooting)

### 1. Pesan `EADDRINUSE: address already in use :::3000`
- **Penyebab**: Port `3000` sedang dipakai proses lain.
- **Solusi**: Next.js akan otomatis berpindah ke port berikutnya, cek terminal kamu dan buka alamat yang tertera (biasanya `http://localhost:3001`). Atau matikan proses di port 3000.

### 2. Error Prisma Client / Database belum terbaca
- **Penyebab**: Prisma Client belum digenerate setelah clone atau install package.
- **Solusi**:
  ```bash
  npx prisma generate
  npm run db:push
  ```

### 3. Ingin mereset data database ke kondisi awal
- **Solusi**:
  1. Hapus file `prisma/dev.db` (jika ada).
  2. Jalankan:
     ```bash
     npm run db:push
     npm run db:seed
     ```

### 4. Tampilan styling terasa belum berubah di browser
- Lakukan **Hard Refresh** di browser dengan menekan tombol **`Ctrl + Shift + R`** (Windows) atau **`Cmd + Shift + R`** (Mac) untuk membersihkan cache browser.

---

✨ *Project ini dirancang agar mudah dijalankan (zero-config database) dan langsung siap digunakan untuk showcase maupun pengembangan lebih lanjut.*
