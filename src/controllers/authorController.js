import { AuthorModel } from '../models/authorModel.js';

export const AuthorController = {
  // Fungsi untuk mengambil semua data author
  async getAuthors(req, res) {
    try {
      const authors = await AuthorModel.getAll();
      res.json(authors);
    } catch (err) {
      console.error("Error Get Authors:", err.message);
      res.status(500).json({ error: err.message });
    }
  },

  // Fungsi untuk menambah author baru (yang tadi dites di Postman)
  async addAuthor(req, res) {
    try {
      const { name, nationality } = req.body;

      // Log untuk memastikan data dari Postman benar-benar masuk ke server
      console.log("Data diterima dari Postman:", { name, nationality });

      // Cek apakah name ada, jika tidak ada kirim error manual
      if (!name) {
        return res.status(400).json({ error: "Field 'name' tidak boleh kosong!" });
      }

      const author = await AuthorModel.create(name, nationality);
      res.status(201).json(author);
    } catch (err) {
      // Menampilkan detail error di terminal VS Code agar kita bisa baca
      console.error("ERROR DI CONTROLLER:", err.message);
      
      // Mengirim pesan error yang lebih jelas ke Postman
      res.status(400).json({ 
        message: "Gagal menambah data author",
        error: err.message 
      });
    }
  }
};