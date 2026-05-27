import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
  },
  {
    timestamps: true,
  }
);

const productSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User', // Track admin who created the product listing
    },
    name: {
      type: String,
      required: [true, 'Please provide a product name'],
      trim: true,
    },
    image: {
      type: String,
      required: [true, 'Please provide a product image URL'],
    },
    brand: {
      type: String,
      required: [true, 'Please provide a product brand'],
    },
    category: {
      type: String,
      required: [true, 'Please provide a product category'],
    },
    description: {
      type: String,
      required: [true, 'Please provide a product description'],
    },
    reviews: [reviewSchema], // Embedded reviews schema
    rating: {
      type: Number,
      required: true,
      default: 0,
    },
    numReviews: {
      type: Number,
      required: true,
      default: 0,
    },
    price: {
      type: Number,
      required: [true, 'Please provide a product price'],
      default: 0.00,
    },
    countInStock: {
      type: Number,
      required: [true, 'Please specify inventory count in stock'],
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Product = mongoose.model('Product', productSchema);
export default Product;
export { reviewSchema };
