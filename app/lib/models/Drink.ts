import mongoose from "mongoose";

const DrinkCommentSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
    },
    user: {
      name: String,
      username: String,
    },
    text: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true, _id: true }
);

const DrinkSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
    },
    user: {
      name: String,
      username: String,
    },
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },
    category: {
      type: String,
      required: true,
    },
    abv: Number,
    volume: Number,
    rating: Number,
    venue: {
      type: String,
      trim: true,
      maxlength: 120,
    },
    squad: {
      type: String,
      trim: true,
      maxlength: 120,
    },
    imageUrl: {
      type: String,
      trim: true,
      maxlength: 500,
    },
    review: {
      type: String,
      trim: true,
      maxlength: 500,
    },
    likes: {
      type: Number,
      default: 0,
      min: 0,
    },
    comments: {
      type: [DrinkCommentSchema],
      default: [],
    },
  },
  { timestamps: true }
);

export default mongoose.models.Drink || mongoose.model("Drink", DrinkSchema);
