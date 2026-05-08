import axios from 'axios';
import * as cheerio from 'cheerio';
import Story from '../models/Story.js';

const scrapeHackerNews = async () => {
  const { data: html } = await axios.get('https://news.ycombinator.com', {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (compatible; HN-Scraper/1.0; educational-project)',
    },
    timeout: 10000,
  });

  const $ = cheerio.load(html);
  const stories = [];

  const titleRows = $('.athing').slice(0, 10);

  titleRows.each((i, el) => {
    const hnId = $(el).attr('id');
    const titleEl = $(el).find('.titleline > a').first();
    const title = titleEl.text().trim();
    const url = titleEl.attr('href') || '';

    const subRow = $(el).next('tr');
    const points = parseInt(subRow.find('.score').text()) || 0;
    const author = subRow.find('.hnuser').text().trim() || 'unknown';
    const postedAt = subRow.find('.age').attr('title') || subRow.find('.age a').text().trim() || '';

    if (title) {
      stories.push({ hnId, title, url, points, author, postedAt, rank: i + 1 });
    }
  });

  if (stories.length === 0) {
    throw new Error('No stories scraped — site structure may have changed');
  }

  const ops = stories.map((s) => ({
    updateOne: {
      filter: { hnId: s.hnId },
      update: { $set: s },
      upsert: true,
    },
  }));

  await Story.bulkWrite(ops);
  console.log(`✅ Scraped and saved ${stories.length} stories`);
  return stories;
};

const triggerScrape = async (req, res) => {
  try {
    const stories = await scrapeHackerNews();
    res.json({ message: `Successfully scraped ${stories.length} stories`, count: stories.length });
  } catch (error) {
    res.status(500).json({ message: `Scraping failed: ${error.message}` });
  }
};

export { scrapeHackerNews, triggerScrape };
