const mongoose = require("mongoose");

const categoriesSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    slug: { type: String, required: true, unique: true },
    image: { type: String, default: null },
    status: { type: Boolean, default: true },
    is_home: { type: Boolean, default: false },
    is_top: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  }
);

// Explicitly set collection name to match MongoDB
const Category = mongoose.model("Category", categoriesSchema, "categroise"); 

module.exports = Category;
