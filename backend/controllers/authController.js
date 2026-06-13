const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

const signup = async (req, res) => {
  try {
    const { firstName, lastName, email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        message: 'User already exists'
      });
    }

   const hashedPassword = await bcrypt.hash(password, 10);

const user = await User.create({
  firstName,
  lastName,
  email,
  password: hashedPassword
});
const userResponse = {
  id: user._id,
  firstName: user.firstName,
  lastName: user.lastName,
  email: user.email
};

    res.status(201).json({
      message: 'User created successfully',
      user: userResponse
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        message: 'Invalid email or password'
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        message: 'Invalid email or password'
      });
    }

    const token = jwt.sign(
      {
        id: user._id
      },
      process.env.JWT_SECRET,
      {
        expiresIn: '1d'
      }
    );

    const userResponse = {
  id: user._id,
  firstName: user.firstName,
  lastName: user.lastName,
  email: user.email
};

    res.status(200).json({
      message: 'Login successful',
      token,
      user : userResponse
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
const getProfile = async (req, res) => {
  res.status(200).json({
    message: 'Protected Route Accessed',
    userId: req.user.id
  });
};

module.exports = {
  signup,
  login,
getProfile
};
