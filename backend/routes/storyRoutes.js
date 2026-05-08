import express from 'express';
const router = express.Router();
import {
  getAllStories,
  getStoryById,
  toggleBookmark,
  getBookmarkedStories,
} from '../controllers/storyController.js';
import { protect } from '../middleware/authMiddleware.js';

// Optional auth middleware — attaches user if token present but doesn't block
const optionalAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return protect(req, res, next);
  }
  next();
};

router.get('/', optionalAuth, getAllStories);
router.get('/bookmarked', protect, getBookmarkedStories);
router.get('/:id', optionalAuth, getStoryById);
router.post('/:id/bookmark', protect, toggleBookmark);

export default router;
