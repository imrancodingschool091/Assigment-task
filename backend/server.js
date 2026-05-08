import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import { scrapeHackerNews } from './controllers/scrapeController.js';

import authRoutes from './routes/authRoutes.js';
import storyRoutes from './routes/storyRoutes.js';
import scrapeRoutes from './routes/scrapeRoutes.js';

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/stories', storyRoutes);
app.use('/api', scrapeRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Run scraper on server start
scrapeHackerNews()
  .then(() => console.log('✅ Initial scrape completed'))
  .catch((err) => console.error('❌ Initial scrape failed:', err.message));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
