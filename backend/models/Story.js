import mongoose from 'mongoose';

const storySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    url: {
      type: String,
      trim: true,
      default: '',
    },
    points: {
      type: Number,
      default: 0,
    },
    author: {
      type: String,
      trim: true,
      default: 'unknown',
    },
    postedAt: {
      type: String,
      default: '',
    },
    hnId: {
      type: String,
      unique: true,
      sparse: true,
    },
    rank: {
      type: Number,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Story', storySchema);
