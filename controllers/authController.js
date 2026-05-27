import asyncHandler from 'express-async-handler';
import User from '../models/User.js';
import generateToken from '../utils/generateToken.js';
import { DEMO_USERS } from '../data/mockUsers.js';

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const authUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400);
    throw new Error('Please provide email and password');
  }

  // Resilient Sandbox Login
  if (!global.dbConnected) {
    const user = DEMO_USERS.find(u => u.email === email && u.password === password);
    if (user) {
      return res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
        token: generateToken(user._id),
      });
    } else {
      res.status(401);
      throw new Error('Invalid email or password in Demo Sandbox');
    }
  }

  // Include password field explicitly since select: false is set in schema
  let user = await User.findOne({ email }).select('+password');

  // If database is connected but the user is not found, dynamically seed the user if it's a demo account
  if (!user && global.dbConnected) {
    const demoUser = DEMO_USERS.find(u => u.email === email && u.password === password);
    if (demoUser) {
      await User.create({
        name: demoUser.name,
        email: demoUser.email,
        password: demoUser.password,
        isAdmin: demoUser.isAdmin
      });
      user = await User.findOne({ email }).select('+password');
    }
  }

  if (user && (await user.matchPassword(password))) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      token: generateToken(user._id),
    });
  } else {
    res.status(401);
    throw new Error('Invalid email or password');
  }
});

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    res.status(400);
    throw new Error('Please fill in all registration fields');
  }

  if (!global.dbConnected) {
    const userExists = DEMO_USERS.find(u => u.email === email);
    if (userExists) {
      res.status(400);
      throw new Error('User already exists with this email address');
    }
    const newUser = {
      _id: Date.now().toString(16),
      name,
      email,
      password,
      isAdmin: false
    };
    DEMO_USERS.push(newUser);
    
    return res.status(201).json({
      _id: newUser._id,
      name: newUser.name,
      email: newUser.email,
      isAdmin: newUser.isAdmin,
      token: generateToken(newUser._id),
    });
  }

  const userExists = await User.findOne({ email });

  if (userExists) {
    res.status(400);
    throw new Error('User already exists with this email address');
  }

  const user = await User.create({
    name,
    email,
    password,
  });

  if (user) {
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      token: generateToken(user._id),
    });
  } else {
    res.status(400);
    throw new Error('Invalid user details provided');
  }
});

// @desc    Get current user profile
// @route   GET /api/auth/profile
// @access  Private
const getUserProfile = asyncHandler(async (req, res) => {
  if (!global.dbConnected) {
    if (req.user) {
      return res.json(req.user);
    }
    res.status(404);
    throw new Error('Profile details unavailable');
  }

  const user = await User.findById(req.user._id);

  if (user) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
    });
  } else {
    res.status(404);
    throw new Error('User profile not found');
  }
});

export { authUser, registerUser, getUserProfile };
