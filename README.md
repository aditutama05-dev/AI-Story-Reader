# Novelith AI

<p align="center"><img src="frontend/novelith-logo.svg" alt="Novelith AI" width="620"></p>
<p align="center"><strong>Ubah novel dan light novel menjadi narasi audio Bahasa Indonesia.</strong></p>
<p align="center"><a href="https://aditutama05-dev.github.io/Novelith-AI/">Website Produksi</a> · <a href="https://aditutama05-dev.github.io/Novelith-AI/preview/">Preview UI</a> · <a href="https://github.com/aditutama05-dev/Novelith-AI">Repository</a></p>

Novelith AI adalah pembaca novel berbasis web. Masukkan URL chapter atau unggah dokumen, tinjau teks hasil ekstraksi, buat narasi Bahasa Indonesia, dengarkan, lalu unduh MP3.

## Cara menggunakan
1. Buka [Novelith AI](https://aditutama05-dev.github.io/Novelith-AI/).
2. Tempel URL chapter publik atau unggah dokumen yang didukung.
3. Periksa dan edit teks sumber.
4. Pilih provider dan model AI. Jika server tidak menyediakan key bersama, masukkan API key pribadi melalui menu **API Key** di sidebar.
5. Buat narasi, periksa hasilnya, lalu buat MP3.
6. Dengarkan melalui pemutar dan unduh audio.

## Website
- Produksi: https://aditutama05-dev.github.io/Novelith-AI/
- Preview UI: https://aditutama05-dev.github.io/Novelith-AI/preview/

Produksi menggunakan branch `main`; preview menggunakan branch `ui/reference-sidebar-mobile` di direktori `/preview/`. Preview berbagi backend API yang sama dengan produksi.

## API key dan keamanan
- Key pribadi disimpan di `sessionStorage` browser selama sesi, lalu dikirim ke backend melalui HTTPS hanya pada permintaan yang memerlukannya.
- Jangan masukkan key ke source code, `config.js`, README, commit, issue, atau log.
- Biaya dan kuota mengikuti provider. Pengguna bertanggung jawab atas key dan tagihan provider pribadinya.
- Pengelola dapat mengatur key bersama melalui environment secret backend `AI_API_KEY`; biaya dan risiko penggunaan ditanggung pengelola.
- Jangan gunakan perangkat umum atau bagikan key.
- Buat key melalui halaman resmi: [OpenRouter](https://openrouter.ai/keys), [OpenAI](https://platform.openai.com/api-keys), [Google Gemini](https://aistudio.google.com/app/apikey).

## Fitur
- Impor chapter melalui URL dan dokumen lokal: EPUB, PDF berbasis teks, TXT, Markdown, HTML, DOCX.
- Tinjau dan edit teks sumber.
- Narasi Bahasa Indonesia bertahap untuk chapter panjang dengan konteks antarsegmen.
- Edge TTS, pemutar audio browser, dan unduhan MP3.
- Penyimpanan lokal chapter, narasi, bookmark, dan progres melalui IndexedDB.
- Ekspor dan impor cadangan JSON.
- Dark navy, sidebar vertikal, dan layout responsif.
- OCR PDF scan dan manga/komik tersedia sebagai fitur tambahan yang memerlukan provider vision.

## Arsitektur
- Frontend: HTML/CSS/JavaScript di `frontend/`, di-host GitHub Pages.
- Backend: FastAPI di `backend/app/main.py`, di-host Vercel.
- API production: https://ai-story-reader-beige.vercel.app
- Data perpustakaan disimpan lokal di IndexedDB; sinkronisasi lintas perangkat belum tersedia.
- `frontend/config.js` hanya berisi alamat API publik. Jangan simpan rahasia di sana.

## Menjalankan lokal
```bash
python -m venv .venv
# Windows: .venv\\Scripts\\activate
# macOS/Linux: source .venv/bin/activate
pip install -r backend/requirements.txt
uvicorn backend.app.main:app --reload --env-file .env
```
Salin `.env.example` menjadi `.env`, atur provider/key di environment backend, dan jangan commit file `.env`.

## Pengujian
```bash
cd backend
python -m unittest discover -s tests -v
```
GitHub Actions menjalankan tes backend, kompilasi Python, pemeriksaan sintaks frontend, dan deployment. Uji end-to-end provider membutuhkan key aktif dan sampel nyata.

## Batasan
- Vercel Functions membatasi ukuran request/response; file besar memerlukan object storage/direct upload atau host lain.
- Website login, CAPTCHA, paywall, atau proteksi akses tidak dapat diimpor dengan melewati kontrolnya.
- Halaman berbasis JavaScript mungkin tidak dapat diekstrak.
- OCR/narasi AI dapat keliru dan wajib ditinjau terhadap sumber.
- IndexedDB bersifat lokal per browser/perangkat.
- Uji pemutaran dan unduhan MP3 pada Android fisik masih diperlukan.

## Dokumentasi
- [Ruang lingkup produk](docs/PRODUCT_SCOPE.md)
- [Spesifikasi fitur](FEATURES.md)
- [Arsitektur teknis](docs/TECHNICAL_ARCHITECTURE.md)
- [Impor sumber](docs/SOURCE_INGESTION.md)
- [Model data](docs/STORY_DATA_MODEL.md)
- [Standar narasi](docs/STORY_NARRATION_STANDARD.md)
- [Batasan](docs/KNOWN_LIMITATIONS.md)
- [Roadmap](docs/FEATURE_ROADMAP.md)
- [Deployment](docs/DEPLOYMENT.md)
- [Checklist pengujian](docs/HUMAN_TEST_CHECKLIST.md)
- [Changelog](docs/CHANGELOG.md)
