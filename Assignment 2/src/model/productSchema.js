import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  productId: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  size: {
    type: String,
    required: true,
  },
  color: {
    type: String,
    required: true,
  },
  stoke: {
    type: Number,
    required: true,
  },
  timestamps: true,
});

export default mongoose.model("product", productSchema);
