import express from 'express';
import mongoose from 'mongoose'; 
import morgan from 'morgan';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import apiRouter from './routes/api.js';

dotenv.config();
console.log("Loaded MONGO_URL:", process.env.MONGO_URL);


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// If serving client & API on same origin, you can drop cors(); leaving enabled is fine
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

const PORT = process.env.PORT || 8080; // CodingRooms exposes 8080
const MONGO_URL = process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/yoga_studio';
console.log("PORT:" +PORT);
console.log("MONGO_URL:" +MONGO_URL);

if (!MONGO_URL) {
  console.error('Missing MONGO_URL in .env');
  process.exit(1);
}

// Mount API
app.use('/api', apiRouter);

// Serve built client (Parcel output) from ../client/dist
const distPath = path.resolve(__dirname, '../client/dist');
app.use(express.static(distPath));

// SPA fallback that avoids Express 5 path-to-regexp '*' issue
app.get(/^\/(?!api).*/, (_req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});



mongoose.connect(MONGO_URL)
  .then(() => {
    console.log('✅ MongoDB connected');
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Mongo connect error:', err);
    process.exit(1);
  });
