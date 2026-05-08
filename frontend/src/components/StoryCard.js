import React, { useState } from 'react';
import { toggleBookmark } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function StoryCard({ story, rank, onBookmarkToggle }) {
  const { user, updateBookmarks } = useAuth();
  const navigate = useNavigate();
  const [isBookmarked, setIsBookmarked] = useState(story.isBookmarked || false);
  const [loading, setLoading] = useState(false);

  const handleBookmark = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    setLoading(true);
    try {
      const res = await toggleBookmark(story._id);
      const newState = res.data.isBookmarked;
      setIsBookmarked(newState);
      updateBookmarks(story._id, newState);
      if (onBookmarkToggle) onBookmarkToggle(story._id, newState);
    } catch (err) {
      console.error('Bookmark error:', err);
    } finally {
      setLoading(false);
    }
  };

  const domain = story.url
    ? (() => {
        try {
          return new URL(story.url).hostname.replace('www.', '');
        } catch {
          return null;
        }
      })()
    : null;

  return (
    <div className="story-card">
      <span className="story-rank">{rank}.</span>

      <div className="story-body">
        <a
          href={story.url || `https://news.ycombinator.com`}
          className="story-title"
          target="_blank"
          rel="noopener noreferrer"
        >
          {story.title}
        </a>
        <div className="story-meta">
          <span className="meta-item points">▲ {story.points} pts</span>
          <span className="meta-item">by {story.author}</span>
          {story.postedAt && (
            <span className="meta-item">{story.postedAt}</span>
          )}
          {domain && <span className="meta-item">({domain})</span>}
        </div>
      </div>

      <div className="story-actions">
        <button
          className={`bookmark-btn ${isBookmarked ? 'bookmarked' : ''}`}
          onClick={handleBookmark}
          disabled={loading}
          title={isBookmarked ? 'Remove bookmark' : 'Bookmark'}
        >
          {isBookmarked ? '★' : '☆'}
        </button>
      </div>
    </div>
  );
}
