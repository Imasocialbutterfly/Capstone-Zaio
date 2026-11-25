import User from '../models/User.js';
import jwt from 'jsonwebtoken';

const generateToken = (userId) => {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is not defined');
  }
  return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

const sanitize = (userDoc) => {
  const obj = userDoc.toObject ? userDoc.toObject() : { ...userDoc };
  delete obj.password;
  return obj;
};

const handleDbError = (error, res) => {
  if (error.code === 11000) {
    const field = Object.keys(error.keyPattern || error.keyValue || {})[0];
    const label = field === 'email' ? 'Email' : field === 'username' ? 'Username' : 'Field';
    return res.status(400).json({ error: `${label} already in use` });
  }
  if (error.name === 'ValidationError') {
    const firstMsg = Object.values(error.errors)[0]?.message;
    return res.status(400).json({ error: firstMsg || 'Validation failed' });
  }
  return res.status(400).json({ error: error.message });
};

export const signup = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res
        .status(400)
        .json({ error: 'Username, email and password are required' });
    }
    if (typeof password !== 'string' || password.length < 6) {
      return res
        .status(400)
        .json({ error: 'Password must be at least 6 characters' });
    }

    const normalizedEmail = String(email).toLowerCase().trim();
    const normalizedUsername = String(username).trim();

    const escapedUsername = normalizedUsername.replace(
      /[.*+?^${}()|[\]\\]/g,
      '\\$&',
    );
    const existingUser = await User.findOne({
      $or: [
        { email: normalizedEmail },
        {
          username: new RegExp(`^${escapedUsername}$`, 'i'),
        },
      ],
    });

    if (existingUser) {
      const field =
        existingUser.email === normalizedEmail ? 'Email' : 'Username';
      return res.status(400).json({ error: `${field} already in use` });
    }

    const user = new User({
      username: normalizedUsername,
      email: normalizedEmail,
      password,
    });
    await user.save();

    const token = generateToken(user._id);

    return res.status(201).json({
      user: sanitize(user),
      token,
    });
  } catch (error) {
    console.error('Signup error:', error);
    return handleDbError(error, res);
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ error: 'Email and password are required' });
    }

    const normalizedEmail = String(email).toLowerCase().trim();

    const user = await User.findOne({ email: normalizedEmail });
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = generateToken(user._id);

    return res.json({
      user: sanitize(user),
      token,
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(400).json({ error: error.message });
  }
};

export const becomeHost = async (req, res) => {
  try {
    const userId = req.user._id;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    if (user.role === 'admin') {
      return res.status(400).json({ error: 'Admins cannot become hosts' });
    }
    if (user.role === 'host') {
      return res.json({
        message: 'You are already a host',
        user: sanitize(user),
      });
    }

    user.role = 'host';
    await user.save();

    return res.json({
      message: 'Successfully upgraded to host',
      user: sanitize(user),
    });
  } catch (error) {
    console.error('Become host error:', error);
    return res.status(400).json({ error: error.message });
  }
};

export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    return res.json(user);
  } catch (error) {
    console.error('Get profile error:', error);
    return res.status(400).json({ error: error.message });
  }
};