import express from 'express';
const router = express.Router();
import { triggerScrape } from '../controllers/scrapeController.js';

router.post('/scrape', triggerScrape);

export default router;
