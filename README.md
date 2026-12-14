# isazulhilmi.com

Website personal Isa Zulhilmi. Dibangun dengan [Astro](https://astro.build), di-host di Cloudflare Pages, dan isinya diedit lewat [Pages CMS](https://pagescms.org).

## Mengedit isi website

1. Buka **pagescms.org**, login dengan GitHub, lalu pilih repo `isazulhilmi/isazulhilmi.com`.
2. Menu yang tersedia:
   - **Case studies**: tambah atau edit case study (EN + ID). Entry baru otomatis **Draft**. Matikan Draft supaya tampil di website.
   - **Lately (updates)**: tambah update baru. Yang terbaru tampil di Home, yang lama masuk ke halaman *Past updates*.
   - **Currently building**: daftar project yang sedang dikerjakan.
   - **Connect**: daftar kontak.
   - **Intro**: paragraf pembuka di Home.
3. Klik **Save**. Cloudflare Pages otomatis membangun ulang website dalam 1–2 menit.

Format teks: baris kosong = paragraf baru, `*teks*` = italic, `[label](https://link)` = link.

## Setting Cloudflare Pages

- Framework preset: **Astro**
- Build command: `npm run build`
- Build output directory: `dist`

## Menjalankan di komputer sendiri (opsional)

```
npm install
npm run dev
```
