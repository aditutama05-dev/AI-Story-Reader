# Novelith AI

<p align="center">
  <img src="frontend/novelith-logo.svg" alt="Novelith AI" width="620">
</p>

<p align="center">
  <strong>Ubah novel dan light novel menjadi narasi audio berbahasa Indonesia.</strong>
</p>

<p align="center">
  <a href="https://aditutama05-dev.github.io/Novelith-AI/">Buka Novelith AI</a> ·
  <a href="https://aditutama05-dev.github.io/Novelith-AI/preview/">Buka Preview</a> ·
  <a href="https://github.com/aditutama05-dev/Novelith-AI">Repository</a>
</p>

Novelith AI adalah pembaca novel berbasis web. Masukkan tautan chapter atau unggah dokumen, periksa teks hasil ekstraksi, buat narasi Bahasa Indonesia, dengarkan, lalu unduh audio MP3.

## Cara menggunakan

1. Buka [website Novelith AI](https://aditutama05-dev.github.io/Novelith-AI/).
2. Tempel URL chapter yang dapat diakses publik atau pilih dokumen yang didukung.
3. Periksa teks hasil impor dan perbaiki jika diperlukan.
4. Pilih provider AI dan model. Jika server tidak menyediakan key bersama, masukkan API key pribadi melalui bagian **API Key** di sidebar.
5. Tekan **Buat narasi** dan periksa hasilnya.
6. Buat MP3, dengarkan melalui pemutar, lalu unduh audio.

## Website dan preview

- **Produksi:** https://aditutama05-dev.github.io/Novelith-AI/
- **Preview UI:** https://aditutama05-dev.github.io/Novelith-AI/preview/

Produksi dibangun dari branch `main`. Preview dibangun dari branch `ui/reference-sidebar-mobile` dan diterbitkan di direktori `/preview/`. Preview adalah lingkungan pemeriksaan antarmuka, bukan backend atau database terpisah. Keduanya saat ini memakai backend API yang sama.

## API key dan privasi

- API key pribadi dimasukkan langsung melalui kontrol **API Key** pada website.
- Key disimpan di `sessionStorage` browser selama sesi, lalu dikirim ke backend melalui HTTPS hanya untuk endpoint provider yang memerlukannya.
- Key tidak boleh dimasukkan ke source code, `config.js`, README, commit, issue, atau log.
- Biaya dan kuota mengikuti ketentuan provider yang dipilih. Pengguna bertanggung jawab atas penggunaan key pribadinya.
- Alternatifnya, pengelola dapat mengatur key bersama sebagai environment secret backend `AI_API_KEY`. Dalam mode ini biaya dan risiko penggunaan ditanggung pengelola.
- Jangan memasukkan key pada perangkat umum atau membagikannya kepada orang lain.

Halaman resmi untuk membuat key:
- [OpenRouter](https://openrouter.ai/keys)
- [OpenAI API](https://platform.openai.com/api-keys)
- [Google AI Studio / Gemini](https://aistudio.google.com/app/apikey)

## Fitur utama

- Impor chapter melalui URL dan dokumen lokal.
- Format dokumen: EPUB, PDF berbasis teks, TXT, Markdown, HTML, dan DOCX.
- Pemeriksaan serta penyuntingan teks sumber sebelum narasi.
- Narasi Bahasa Indonesia bertahap untuk chapter panjang, dengan konteks antarsegmen.
- TTS Edge dan pembuatan audio MP3.
- Pemutar audio browser dan unduhan MP3.
- Penyimpanan lokal chapter, narasi, bookmark, dan progres menggunakan IndexedDB.
- Ekspor dan impor cadangan perpustakaan JSON.
- Antarmuka dark navy, sidebar vertikal, dan layout responsif.

Fitur OCR PDF hasil scan dan OCR manga/komik tersedia sebagai alat tambahan, tetapi memerlukan provider vision dan API key yang mendukungnya.

## Arsitektur

- **Frontend:** HTML, CSS, JavaScript statis di `frontend/`, dipublikasikan melalui GitHub Pages.
- **Backend:** FastAPI di `backend/app/main.py`, dipublikasikan pada Vercel.
- **API production:** https://ai-story-reader-beige.vercel.app
- **Data pengguna:** IndexedDB lokal pada browser. Data tidak otomatis tersinkron antarperangkat.
- **Konfigurasi frontend:** `frontend/config.js` hanya berisi alamat API publik. Jangan pernah menyimpan rahasia di sana.

## Menjalankan secara lokal

Gunakan Python 3.12 atau versi yang didukung dependensi proyek.

```bash
python -m venv .venv
# Windows:
.venv\\Scripts\\activate
# macOS/Linux:
source .venv/bin/activate

pip install -r backend/requirements.txt
```

Salin `.env.example` menjadi `.env`, atur provider dan key di environment backend, lalu jalankan dari root repository:

```bash
uvicorn backend.app.main:app --reload --env-file .env
```

Frontend lokal dapat dibuka melalui server yang disediakan FastAPI. Jika menjalankan dari direktori `backend/`, gunakan `uvicorn app.main:app --reload`.

## Pengujian

```bash
cd backend
python -m unittest discover -s tests -v
```

GitHub Actions memeriksa pengujian backend, kompilasi Python, sintaks JavaScript, dan deployment Pages. Pengujian menyeluruh yang membutuhkan provider tetap memerlukan API key aktif serta pengujian nyata pada browser/perangkat Android.

## Batasan yang perlu diketahui

- Vercel Functions membatasi ukuran request/response. Dokumen atau audio besar memerlukan rancangan object storage/direct upload atau host backend lain.
- Website yang memerlukan login, CAPTCHA, paywall, atau proteksi akses tidak dapat diimpor dengan melewati kontrol tersebut.
- URL berbasis JavaScript mungkin tidak bisa diekstrak dengan parser HTML server.
- OCR dan narasi AI dapat keliru; hasil wajib ditinjau terhadap sumber.
- IndexedDB bersifat lokal per browser/perangkat. Sinkronisasi lintas perangkat belum tersedia.
- Ketersediaan provider, model, suara TTS, harga, dan kuota bergantung pada layanan eksternal.
- Pemutaran dan unduhan MP3 perlu diverifikasi pada perangkat Android yang digunakan.

## Dokumentasi teknis

- [Ruang lingkup produk](docs/PRODUCT_SCOPE.md)
- [Spesifikasi fitur](FEATURES.md)
- [Arsitektur teknis](docs/TECHNICAL_ARCHITECTURE.md)
- [Impor URL dan dokumen](docs/SOURCE_INGESTION.md)
- [Model data cerita](docs/STORY_DATA_MODEL.md)
- [Standar narasi](docs/STORY_NARRATION_STANDARD.md)
- [Batasan yang diketahui](docs/KNOWN_LIMITATIONS.md)
- [Roadmap fitur](docs/FEATURE_ROADMAP.md)
- [Panduan deployment](docs/DEPLOYMENT.md)
- [Checklist pengujian manual](docs/HUMAN_TEST_CHECKLIST.md)
- [Changelog](docs/CHANGELOG.md)

## Keamanan

Jangan commit API key, token, password, dokumen pribadi, atau file audio privat. Batasi impor URL pada sumber yang memang boleh diakses. Periksa [Known Limitations](docs/KNOWN_LIMITATIONS.md) sebelum menganggap aplikasi siap untuk penggunaan publik berskala besar.
