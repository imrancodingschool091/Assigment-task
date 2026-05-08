import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getBookmarkedStories } from '../services/api';
import StoryCard from '../components/StoryCard';

export default function BookmarksPage() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchBookmarks = async () => {
    setLoading(true);
    try {
      const res = await getBookmarkedStories();
      setStories(res.data.stories);
    } catch (err) {
      setError('Failed to load bookmarks.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookmarks();
  }, []);

  const handleBookmarkToggle = (storyId, isBookmarked) => {
    if (!isBookmarked) {
      setStories((prev) => prev.filter((s) => s._id !== storyId));
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Bookmarks</h1>
        <p className="page-subtitle">
          {stories.length} saved {stories.length === 1 ? 'story' : 'stories'}
        </p>
      </div>

      {error && <div className="error-msg">{error}</div>}

      {loading ? (
        <div className="loading-inline">
          <div className="spinner" />
        </div>
      ) : stories.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">☆</div>
          <div className="empty-state-title">No bookmarks yet</div>
          <div className="empty-state-text">
            <Link to="/">Browse stories</Link> and click ☆ to save them here.
          </div>
        </div>
      ) : (
        <div className="story-list">
          {stories.map((story, i) => (
            <StoryCard
              key={story._id}
              story={story}
              rank={i + 1}
              onBookmarkToggle={handleBookmarkToggle}
            />
          ))}
        </div>
      )}
    </div>
  );
}
