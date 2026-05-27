import jwt from 'jsonwebtoken';
import asyncHandler from 'express-async-handler';
import User from '../models/User.js';
import { DEMO_USERS } from '../data/mockUsers.js';

// Route protector - verifies JWT and appends user profile
const protect = asyncHandler(async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1];

      // Decode the JWT token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      if (!global.dbConnected) {
        // Resolve static fallback users in offline sandbox mode
        const demoUser = DEMO_USERS.find(u => u._id === decoded.id);
        if (demoUser) {
          req.user = { _id: demoUser._id, name: demoUser.name, email: demoUser.email, isAdmin: demoUser.isAdmin };
        }
      } else {
        // Retrieve user from database (omit password fields)
        req.user = await User.findById(decoded.id).select('-password');
      }

      if (!req.user) {
        res.status(401);
        throw new Error('Authorized user record no longer exists');
      }

      next();
    } catch (error) {
      console.error(`[Auth Middleware] JWT Validation error: ${error.message}`);
      res.status(401);
      throw new Error('Not authorized, token failed or expired');
    }
  }

  if (!token) {
    res.status(401);
    throw new Error('Not authorized, token is missing');
  }
});

// Admin verifier - filters user roles
const admin = (req, res, next) => {
  if (req.user && req.user.isAdmin) {
    next();
  } else {
    res.status(403); // Forbidden
    throw new Error('Access denied. Administrator privileges required.');
  }
};

export { protect, admin };
