const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const FILE = path.join(__dirname, "data.json");
app.use(cors());
app.use(express.json());

function baca() { return JSON.parse(fs.readFileSync(FILE, "utf8")); }
function simpan(data) { fs.writeFileSync(FILE, JSON.stringify(data, null, 2)); }

// READ - semua data
app.get("/api/informasi", (req, res) => {
  res.json(baca());
});

// READ - satu data
app.get("/api/informasi/:id", (req, res) => {
  const item = baca().find(d => d.id === parseInt(req.params.id));
  if (!item) return res.status(404).json({ pesan: "Data tidak ditemukan" });
  res.json(item);
});

// CREATE - tambah data
app.post("/api/informasi", (req, res) => {
  const { judul, kategori, ringkas, isi, poin, gambar } = req.body;
  if (!judul || !kategori) {
    return res.status(400).json({ pesan: "judul dan kategori wajib diisi" });
  }
  const data = baca();
  const idBaru = data.length ? Math.max(...data.map(d => d.id)) + 1 : 1;
  const baru = { id: idBaru, gambar, judul, kategori, ringkas, isi, poin: poin || [] };
  data.push(baru);
  simpan(data);
  res.status(201).json(baru);
});

// UPDATE - ubah data
app.put("/api/informasi/:id", (req, res) => {
  const data = baca();
  const index = data.findIndex(d => d.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ pesan: "Data tidak ditemukan" });
  data[index] = { ...data[index], ...req.body, id: data[index].id };
  simpan(data);
  res.json(data[index]);
});

// DELETE - hapus data
app.delete("/api/informasi/:id", (req, res) => {
  const data = baca();
  const index = data.findIndex(d => d.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ pesan: "Data tidak ditemukan" });
  const dihapus = data.splice(index, 1)[0];
  simpan(data);
  res.json({ pesan: "Data berhasil dihapus", data: dihapus });
});

app.listen(3000, () => console.log("API berjalan di http://localhost:3000"));