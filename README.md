# Sweetora Bakery

Tugas UTS Take Home, Dosen: Nova Agustina, S.T., M.Kom.

- Nama: Annida Nur Zahra
- NPM: 24552011351
- Kelas: TIF RP 24 CNS E

Repository ini berisi dua project:

1. **Project 1**: website company profile Sweetora Bakery (HTML, CSS, JavaScript, Bootstrap 5)
2. **Project 2**: API CRUD untuk data informasi Sweetora Bakery (Node.js + Express), diuji dengan Bruno

---

## Project 1: Website Sweetora Bakery

Halaman yang tersedia: Beranda, Detail Informasi, Login, Registrasi, dan Menu Utama (setelah login).

Akun uji: username `admin`, password `admin123`. Akun baru bisa dibuat lewat halaman Registrasi.

### Halaman Utama
![Halaman Utama](screenshots/beranda.png)

### Detail Informasi
![Detail Informasi](screenshots/detail.png)

### Registrasi
![Registrasi](screenshots/register.png)

### Login
![Login](screenshots/login.png)

### Menu Utama
![Menu Utama](screenshots/menu.png)

---

## Project 2: API CRUD

API mengelola data informasi yang sama dengan data dummy di Project 1 (folder `api`).

### Cara menjalankan

```
cd api
npm install
npm start
```

Server berjalan di `http://localhost:3000`.

### Daftar endpoint

| Fungsi | Method | Endpoint |
|---|---|---|
| Lihat semua data | GET | `/api/informasi` |
| Lihat satu data | GET | `/api/informasi/:id` |
| Tambah data | POST | `/api/informasi` |
| Ubah data | PUT | `/api/informasi/:id` |
| Hapus data | DELETE | `/api/informasi/:id` |

### Hasil uji di Bruno

**GET semua data**
![GET semua](screenshots/get-semua.png)

**GET satu data**
![GET satu](screenshots/get-satu.png)

**POST tambah data**
![POST tambah](screenshots/post-tambah.png)

**PUT ubah data**
![PUT ubah](screenshots/put-ubah.png)

**DELETE hapus data**
![DELETE hapus](screenshots/delete-hapus.png)