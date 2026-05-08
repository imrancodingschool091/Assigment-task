import Story from '../models/Story.js';
import User from '../models/User.js';

const getAllStories = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const [stories, total] = await Promise.all([
      Story.find().sort({ points: -1 }).skip(skip).limit(limit),
      Story.countDocuments(),
    ]);

    // Attach bookmark status if user is authenticated
    let bookmarkedIds = [];
    if (req.user) {
      const user = await User.findById(req.user._id);
      bookmarkedIds = user.bookmarks.map((id) => id.toString());
    }

    const storiesWithBookmark = stories.map((s) => ({
      ...s.toObject(),
      isBookmarked: bookmarkedIds.includes(s._id.toString()),
    }));

    res.json({
      stories: storiesWithBookmark,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getStoryById = async (req, res) => {
  try {
    const story = await Story.findById(req.params.id);
    if (!story) {
      return res.status(404).json({ message: 'Story not found' });
    }

    let isBookmarked = false;
    if (req.user) {
      const user = await User.findById(req.user._id);
      isBookmarked = user.bookmarks.includes(story._id);
    }

    res.json({ ...story.toObject(), isBookmarked });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const toggleBookmark = async (req, res) => {
  try {
    const story = await Story.findById(req.params.id);
    if (!story) {
      return res.status(404).json({ message: 'Story not found' });
    }

    const user = await User.findById(req.user._id);
    const index = user.bookmarks.indexOf(story._id);

    let isBookmarked;
    if (index === -1) {
      user.bookmarks.push(story._id);
      isBookmarked = true;
    } else {
      user.bookmarks.splice(index, 1);
      isBookmarked = false;
    }

    await user.save();
    res.json({ isBookmarked, storyId: story._id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getBookmarkedStories = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate({
      path: 'bookmarks',
      options: { sort: { points: -1 } },
    });

    const stories = user.bookmarks.map((s) => ({
      ...s.toObject(),
      isBookmarked: true,
    }));

    res.json({ stories });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export { getAllStories, getStoryById, toggleBookmark, getBookmarkedStories };
