import express from 'express';
import dotenv from 'dotenv';
import bookRoutes from './routes/bookRoutes.js';
import loanRoutes from './routes/loanRoutes.js';
import memberRoutes from './routes/memberRoutes.js'; 
import authorRoutes from './routes/authorRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js'; // <-- PASTIKAN NAMA FILE DI FOLDER SAMA PERSIS

dotenv.config();

const app = express();

// Middleware untuk membaca JSON (Penting buat Postman!)
app.use(express.json());

// Grouping Routes
app.use('/api/books', bookRoutes);
app.use('/api/loans', loanRoutes);
app.use('/api/members', memberRoutes);
app.use('/api/authors', authorRoutes);
app.use('/api/categories', categoryRoutes);

// Route dasar
app.get('/', (req, res) => {
  res.send('🚀 Smart Library API is Running...');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`=========================================`);
  console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
  console.log(`✅ Silakan tes di Postman sekarang!`);
  console.log(`=========================================`);
});