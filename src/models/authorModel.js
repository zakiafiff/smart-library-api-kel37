import { pool } from '../config/db.js';

export const AuthorModel = {
  async getAll() {
    const result = await pool.query('SELECT * FROM authors');
    return result.rows;
  },

  async create(name, nationality) {
    try {
      // Kita pakai query manual yang paling aman
      const query = 'INSERT INTO authors (name, nationality) VALUES ($1, $2) RETURNING *';
      const values = [name, nationality];
      
      console.log("Mencoba kirim ke database:", values); // Cek di terminal
      
      const result = await pool.query(query, values);
      return result.rows[0];
    } catch (err) {
      // INI KUNCINYA: Supaya kita tahu Neon marah kenapa
      console.error("NEON MARAH KARENA:", err.message); 
      throw new Error(err.message);
    }
  }
};