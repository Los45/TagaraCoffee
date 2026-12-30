# Product Requirements Document (PRD): Tagara Coffee Web App

## 1. Project Overview
Platform web untuk Tagara Coffee dengan estetika *Warm Organic Modern*. Fokus pada pengalaman visual yang tenang, navigasi menu yang intuitif, dan interaksi mikro yang halus menggunakan GSAP.

## 2. Fitur Utama
### 2.1. Hero Section
- Tipografi dinamis dengan *fluid scaling* (`clamp`).
- Animasi parallax pada elemen *arch* mengikuti scroll.
- Tombol magnetik yang responsif terhadap pergerakan kursor (khusus desktop).

### 2.2. Interactive Menu
- Navigasi tab (Panas, Dingin, Kue) dengan transisi *fade-slide*.
- Notifikasi *toast* real-time saat menambahkan item.
- Animasi kartu menu yang muncul secara *staggered*.

### 2.3. Mood Matcher
- Rekomendasi minuman berdasarkan suasana hati pengguna (Ngantuk, Fokus, dsb).
- Fitur "Kejutkan Aku" untuk pilihan acak minuman.

### 2.4. Gallery & Location
- Mekanisme acak foto (*shuffle*) pada galeri suasana.
- Detail jam operasional dan integrasi petunjuk arah Google Maps.

## 3. Spesifikasi Teknis
- **Tech Stack:** Vanilla HTML5, CSS3 (Grid, Flexbox, Variables), GSAP 3.12.5 + ScrollTrigger.
- **Responsivitas:** Breakpoint di `1024px`, `768px`, dan `480px`.
- **Interaksi:** Penanganan *pointer event* yang aman untuk layar sentuh (*touch-safe*).
- **Performa:** Akselerasi hardware (`will-change`) dan dukungan `prefers-reduced-motion`.

## 4. Roadmap & Backlog
- **PWA Support:** Penambahan *Service Worker* untuk akses offline.
- **Ordering System:** Integrasi WhatsApp API untuk pemesanan langsung.
- **Accessibility:** Perbaikan rasio kontras warna dan atribut ARIA yang lebih lengkap.
→ skipped: Database/Backend, add saat butuh sistem manajemen stok.
→ add: Lighthouse audit untuk validasi skor SEO & Performance.