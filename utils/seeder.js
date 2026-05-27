import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import Cart from '../models/Cart.js';
import connectDB from '../config/db.js';
import MOCK_PRODUCTS from '../data/mockProducts.js';

dotenv.config();

// Connect to MongoDB
connectDB();

const seedData = async () => {
  try {
    // 1. Purge existing data to avoid conflicts
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();
    await Cart.deleteMany();

    console.log('[Seeder] Database collections purged successfully.');

    // 2. Seed default users
    const createdUsers = await User.create([
      {
        name: 'System Administrator',
        email: 'admin@ecommerce.com',
        password: 'password123',
        isAdmin: true,
      },
      {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
        isAdmin: false,
      },
    ]);

    const adminUser = createdUsers[0]._id;

    // 3. Seed mock products
    const seedProducts = MOCK_PRODUCTS.map(product => {
      return { ...product, user: adminUser };
    });
    await Product.create(seedProducts);

    console.log('[Seeder] Database successfully seeded with demo catalog.');
    process.exit();
  } catch (error) {
    console.error(`[Seeder] Error during seeding execution: ${error.message}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();
    await Cart.deleteMany();

    console.log('[Seeder] Database successfully cleared.');
    process.exit();
  } catch (error) {
    console.error(`[Seeder] Error during destruction execution: ${error.message}`);
    process.exit(1);
  }
};

// Check argument inputs (e.g. node seeder.js -d to destroy data)
if (process.argv[2] === '-d') {
  destroyData();
} else {
  seedData();
}
