# KOZI Coffee Website

Website resmi **KOZI Coffee Dipatiukur** — specialty coffee & Japanese comfort food.
Single-page site dengan animasi scroll, dibangun dengan React 19, TypeScript, Tailwind CSS, dan Vite.

## Tech Stack

| Layer | Teknologi |
|-------|-----------|
| Framework | React 19 + TypeScript |
| Build tool | Vite |
| Styling | Tailwind CSS + shadcn/ui (Radix) |
| Routing | React Router 7 |
| Animasi | GSAP (efek magnetic dan tilt), Embla Carousel |
| Ikon | Lucide |

## Struktur

```
src/
  pages/        Home (satu halaman)
  sections/     Hero, About, Menu, Featured, Gallery, Hours, Location,
                Delivery, Events, Community, Reviews, FAQ, Careers,
                Newsletter, Instagram, Footer
  components/   Komponen bersama + ui/ (shadcn)
  data/         Data menu dan tautan sosial
public/assets/  Foto dan gambar
```

## Menjalankan

```bash
npm install
npm run dev       # dev server
npm run build     # type-check + build ke dist/
npm run preview   # cek hasil build
```

## Deploy

Dideploy di Vercel (preset **Vite**, build `npm run build`, output `dist`).
Cukup connect repo ke Vercel; setiap push ke `main` otomatis ter-deploy.
