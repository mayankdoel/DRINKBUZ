import mongoose from "mongoose";

const DrinkSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    user: {
      name: String,
      username: String,
    },
    name: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    abv: Number,
    volume: Number,
    rating: Number,
    venue: String,
    likes: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

export default mongoose.models.Drink || mongoose.model("Drink", DrinkSchema);
