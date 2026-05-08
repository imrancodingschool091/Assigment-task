import React, { useEffect, useState, useCallback } from 'react';
import { getStories, triggerScrape } from '../services/api';
import StoryCard from '../components/StoryCard';
import Pagination from '../components/Pagination';

export default function HomePage() {
  const [stories, setStories] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [scraping, setScraping] = useState(false);
  const [scrapeMsg, setScrapeMsg] = useState('');
  const [error, setError] = useState('');

  const fetchStories = useCallback(async (page = 1) => {
    setLoading(true);
    setError('');
    try {
      const res = await getStories(page, 10);
      setStories(res.data.stories);
      setPagination(res.data.pagination);
    } catch (err) {
      setError('Failed to load stories. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStories(1);
  }, [fetchStories]);

  const handleScrape = async () => {
    setScraping(true);
    setScrapeMsg('');
    try {
      const res = await triggerScrape();
      setScrapeMsg(`✓ ${res.data.message}`);
      fetchStories(1);
    } catch (err) {
      setScrapeMsg('✗ Scrape failed. Check server logs.');
    } finally {
      setScraping(false);
      setTimeout(() => setScrapeMsg(''), 4000);
    }
  };

  const handlePageChange = (page) => {
    fetchStories(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startRank = (pagination.page - 1) * 10 + 1;

  return (
    <div>
      <div className="scrape-bar">
        <div className="page-header" style={{ marginBottom: 0 }}>
          <h1 className="page-title">Top Stories</h1>
          <p className="page-subtitle">
            {pagination.total} stories · sorted by points
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {scrapeMsg && (
            <span
              style={{
                fontSize: 12,
                fontFamily: 'var(--font-mono)',
                color: scrapeMsg.startsWith('✓') ? 'var(--green)' : 'var(--red)',
              }}
            >
              {scrapeMsg}
            </span>
          )}
          <button
            className={`scrape-btn ${scraping ? 'loading' : ''}`}
            onClick={handleScrape}
            disabled={scraping}
          >
            {scraping ? '⟳ Scraping...' : '↻ Refresh'}
          </button>
        </div>
      </div>

      {error && <div className="error-msg">{error}</div>}

      {loading ? (
        <div className="loading-inline">
          <div className="spinner" />
        </div>
      ) : stories.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📰</div>
          <div className="empty-state-title">No stories yet</div>
          <div className="empty-state-text">
            Click Refresh to scrape the latest HackerNews stories.
          </div>
        </div>
      ) : (
        <>
          <div className="story-list">
            {stories.map((story, i) => (
              <StoryCard
                key={story._id}
                story={story}
                rank={startRank + i}
              />
            ))}
          </div>

          <Pagination
            page={pagination.page}
            totalPages={pagination.totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </div>
  );
}
