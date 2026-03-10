const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Provide a valid product name"],
      minlength: 3,
      maxlength: 50,
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "Provide a price for the product"],
    },
    allergens: {
      type: Array,
      default: [],
    },
    weight: {
      type: String,
    },
    quantityInStock: {
      type: Number,
    },
    maxPerOrder: {
      type: Number,
      required: true,
    },
    timesBought: {
      type: Number,
    },
    timesLiked: {
      type: Number,
    },
    image: {
      type: String,
    },
  },
  { timestamps: true },
);


module.exports = mongoose.model("Product", ProductSchema);
