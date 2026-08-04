# Insta Drop

Landing page minimalis (hitam, putih, gradasi biru) untuk mengumpulkan username Instagram dan mengirimkannya via email. Dibangun dengan Next.js App Router, TypeScript, Tailwind CSS, dan Framer Motion. Siap deploy gratis di Vercel Hobby.

## Struktur Proyek

```
insta-form/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── send/
│   │   │       └── route.ts      # API route pengirim email (Nodemailer + Gmail SMTP)
│   │   ├── layout.tsx            # Root layout + font Poppins
│   │   ├── page.tsx              # Halaman utama
│   │   └── globals.css           # Style global + tailwind
│   ├── components/
│   │   ├── HeroText.tsx          # Judul & subjudul dengan animasi
│   │   ├── UsernameForm.tsx      # Form + validasi + state loading/sukses/error
│   │   └── BackgroundShapes.tsx  # Dekorasi gradasi biru
│   └── lib/
│       └── validate.ts           # Fungsi validasi username Instagram
├── .env.example                  # Contoh environment variable (JANGAN isi asli di sini)
├── tailwind.config.ts
├── next.config.mjs
├── package.json
└── tsconfig.json
```

## 1. Install dependencies

```bash
npm install
```

## 2. Buat Gmail App Password

Pengiriman email memakai **Gmail SMTP via Nodemailer** langsung dari API Route Next.js (serverless function) — tidak perlu server tambahan, cocok untuk Vercel Hobby, dan tidak butuh database.

1. Aktifkan **2-Step Verification** di akun Gmail kamu: https://myaccount.google.com/security
2. Buka https://myaccount.google.com/apppasswords
3. Buat App Password baru (pilih "Mail" / "Other"), copy 16 digit yang muncul.
4. Jangan pakai password Gmail biasa — App Password ini yang dipakai di environment variable.

## 3. Setup environment variable

Copy `.env.example` menjadi `.env.local`:

```bash
cp .env.example .env.local
```

Isi dengan data asli kamu:

```
GMAIL_USER=akun-pengirim@gmail.com
GMAIL_APP_PASSWORD=xxxxxxxxxxxxxxxx
RECEIVER_EMAIL=yusufirwan811@gmail.com
```

**Jangan pernah commit file `.env.local` ke Git** — file ini sudah masuk `.gitignore`.

## 4. Jalankan secara lokal

```bash
npm run dev
```

Buka http://localhost:3000

## 5. Deploy ke Vercel (Gratis / Hobby plan)

1. Push project ini ke repository GitHub/GitLab kamu.
2. Buka https://vercel.com/new dan import repository tersebut.
3. Saat setup, buka tab **Environment Variables** dan tambahkan 3 variable berikut (isi dengan nilai asli, bukan contoh):
   - `GMAIL_USER`
   - `GMAIL_APP_PASSWORD`
   - `RECEIVER_EMAIL`
4. Klik **Deploy**. Vercel akan otomatis build project Next.js ini menggunakan Node.js runtime — API Route `/api/send` berjalan sebagai Serverless Function bawaan Vercel Hobby, tanpa biaya tambahan.
5. Setelah selesai, website kamu sudah live dan siap menerima submission.

## Cara kerja alur pengiriman

1. User mengisi username Instagram di form (`UsernameForm.tsx`).
2. Validasi client-side memastikan format sesuai aturan Instagram (tanpa spasi, karakter valid, dsb — lihat `src/lib/validate.ts`).
3. Form mengirim `POST` ke `/api/send` dengan body `{ username }`.
4. API Route (`src/app/api/send/route.ts`) melakukan validasi ulang di server, lalu mengirim email lewat Gmail SMTP menggunakan Nodemailer dengan kredensial dari environment variable.
5. Jika berhasil, frontend menampilkan animasi sukses dengan pesan **"Terima kasih maniez"**. Jika gagal (kredensial belum diset, SMTP error, dsb), frontend menampilkan pesan error dan tombol kembali aktif agar user bisa coba lagi.

## Catatan keamanan

- Semua kredensial email disimpan sebagai environment variable, tidak ada yang di-hardcode di source code.
- Tidak ada database — data hanya diteruskan langsung ke email tujuan lalu dibuang dari memory server.
- Ada rate limit sederhana per-IP (15 detik) di API route untuk mengurangi spam, meski tanpa database (in-memory, akan reset saat serverless function cold-start).
