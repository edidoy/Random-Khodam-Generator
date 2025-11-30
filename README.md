# Mini Project 1 - Back End: Generator Nama Khodam 👻

**SinarDigital_BE_MiniProject1_[NAMA]_[KELAS]**

Aplikasi web sederhana berbasis **Express.js** untuk "mendeteksi" khodam (entitas pendamping) seseorang berdasarkan nama mereka secara acak. Proyek ini dibuat sebagai tugas individu untuk Mini Project 1.

---

## 🌟 Fitur Utama
* **Cek Khodam:** Input nama pengguna dan dapatkan hasil prediksi khodam yang unik dan lucu.
* **List Khodam:** Melihat daftar seluruh koleksi khodam yang tersedia di sistem.
* **Modular Routing:** Menggunakan `express.Router` untuk struktur kode yang rapi.
* **JSON Data:** Penyimpanan data menggunakan file JSON (tanpa database).

## 🛠️ Teknologi yang Digunakan
* Node.js
* Express.js

---

## 📂 Struktur Folder
Proyek ini disusun mengikuti standar arsitektur MVC sederhana:

```text
.
├── src/
│   ├── config/         # Konfigurasi aplikasi (port, dll)
│   ├── controllers/    # Logika utama (pemrosesan data)
│   ├── data/           # Database sederhana (file .json)
│   ├── routes/         # Definisi endpoint API
│   └── app.js          # Inisialisasi Express app
├── server.js           # Entry point server
├── package.json
└── README.md
