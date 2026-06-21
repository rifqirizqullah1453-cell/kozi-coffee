# KOZI Coffee Website

Website resmi KOZI Coffee Dipatiukur — Specialty coffee & Japanese comfort food. Dibangun dengan React 19, TypeScript, Tailwind CSS, dan Vite.

---

## Cara Deploy ke Vercel

### Metode 1: Deploy via Vercel CLI (Recommended)

**Step 1 — Install Vercel CLI**

```bash
npm i -g vercel
```

**Step 2 — Login ke Vercel**

```bash
vercel login
```

**Step 3 — Deploy**

```bash
# Masuk ke folder project
cd /path/to/kozi-coffee-website

# Deploy (pastikan sudah build dulu)
npm run build

# Deploy ke Vercel
vercel --prod
```

Saat pertama kali, Vercel akan menanyakan beberapa hal:
- **Set up and deploy?** → Pilih `Y`
- **Which scope?** → Pilih akun Vercel kamu
- **Link to existing project?** → Pilih `N` (buat project baru)
- **What's your project name?** → `kozi-coffee`

**Step 4 — Set output directory**

Pastikan `vercel.json` di root folder kamu berisi:

```json
{
  "outputDirectory": "dist"
}
```

Atau kalau pakai `vite.config.ts`, Vercel biasanya auto-detect.

---

### Metode 2: Deploy via GitHub + Vercel Dashboard

**Step 1 — Push ke GitHub**

```bash
# Inisialisasi git (kalau belum)
git init

# Tambah semua file
git add .

# Commit
git commit -m "Initial commit: KOZI Coffee website"

# Tambah remote (ganti USERNAME dengan username GitHub kamu)
git remote add origin https://github.com/USERNAME/kozi-coffee.git

# Push
git push -u origin main
```

**Step 2 — Connect ke Vercel**

1. Buka [vercel.com](https://vercel.com) dan login
2. Klik **"Add New Project"**
3. Pilih repository `kozi-coffee` dari GitHub
4. Klik **"Import"**

**Step 3 — Configure Build Settings**

| Setting | Value |
|---------|-------|
| Framework Preset | `Vite` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

5. Klik **"Deploy"**

**Step 4 — Environment Variables (kalau perlu)**

Kalau pakai environment variables:

1. Di dashboard Vercel → Project → **Settings** → **Environment Variables**
2. Tambah variabel yang dibutuhkan
3. Redeploy

---

### Metode 3: Deploy Manual (Drag & Drop)

1. Jalankan `npm run build` di local
2. Folder `dist/` akan terbuat
3. Buka [vercel.com/new](https://vercel.com/new)
4. Pilih **"Upload"** → drag folder `dist/`
5. Klik **"Deploy"**

---

## Update Deploy

**Via CLI:**

```bash
npm run build
vercel --prod
```

**Via GitHub:**

```bash
git add .
git commit -m "Update: deskripsi perubahan"
git push origin main
```

Vercel akan auto-deploy setiap push ke `main`.

---

## Struktur Project

```
my-app/
  dist/              # Hasil build (output deploy)
  public/            # Assets static (logo, gambar)
    assets/
      kozi-logo.png
      featured-*.jpg
      gallery-*.jpg
  src/
    components/      # Reusable components
      JapaneseMotifs.tsx
      Preloader.tsx
      ScrollToTop.tsx
      CookieConsent.tsx
    sections/        # Page sections
      Navigation.tsx
      HeroSection.tsx
      FeaturedSection.tsx
      MenuSection.tsx
      ... (15 sections)
    pages/
      Home.tsx        # Main page
    data/
      menu.ts         # Menu data
    hooks/
      useSound.ts     # Sound effects
    App.tsx
    main.tsx
  index.html
  vite.config.ts
  tailwind.config.js
  tsconfig.json
```

---

## Custom Domain (Opsional)

1. Di Vercel Dashboard → Project → **Settings** → **Domains**
2. Masukkan domain (misal: `kozicoffee.com`)
3. Ikuti instruksi untuk setup DNS
4. Tunggu propagasi (biasanya 1-24 jam)

---

## Tech Stack

| Tech | Versi |
|------|-------|
| React | 19 |
| TypeScript | 5.7 |
| Vite | 7.3 |
| Tailwind CSS | 3.4 |
| shadcn/ui | latest |
| GSAP | 3.12 |
| Lucide React | 0.460 |
