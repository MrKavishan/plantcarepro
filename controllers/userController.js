const userService = require('../services/userService');
const { validationResult } = require('express-validator');

class UserController {
  // Register user
  async register(req, res) {
    try {
      // Check for validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array()
        });
      }

      const user = await userService.registerUser(req.body);
      
      res.status(201).json({
        success: true,
        message: 'User registered successfully',
        data: {
          user: user
        }
      });
    } catch (error) {
      console.error('Registration error:', error);
      
      if (error.message === 'User already exists with this email') {
        return res.status(409).json({
          success: false,
          message: error.message
        });
      }
      
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  // Login user
  async login(req, res) {
    try {
      // Check for validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array()
        });
      }

      const { email, password } = req.body;
      const user = await userService.loginUser(email, password);
      
      res.status(200).json({
        success: true,
        message: 'Login successful',
        data: {
          user: user,
          role: user.role
        }
      });
    } catch (error) {
      console.error('Login error:', error);
      
      if (error.message === 'Invalid email or password') {
        return res.status(401).json({
          success: false,
          message: error.message
        });
      }
      
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  async updateProfile(req, res) {
  try {
    const { id } = req.params;
    const { name, email, password } = req.body;

    // Basic validation (you can expand or use express-validator)
    if (!name && !email && !password) {
      return res.status(400).json({ success: false, message: 'No fields to update' });
    }

    const user = await userService.updateProfile(id, { name, email, password });

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: { user }
    });
  } catch (error) {
    console.error('Update profile error:', error);
    if (error.message === 'User not found') {
      return res.status(404).json({ success: false, message: error.message });
    }
    // duplicate email handling (if unique constraint violated)
    if (error.code === 11000) {
      return res.status(409).json({ success: false, message: 'Email already in use' });
    }
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
}

  // Get user profile
  async getProfile(req, res) {
    try {
      const user = await userService.getUserById(req.params.id);
      
      res.status(200).json({
        success: true,
        data: {
          user: user
        }
      });
    } catch (error) {
      console.error('Get profile error:', error);
      
      if (error.message === 'User not found') {
        return res.status(404).json({
          success: false,
          message: error.message
        });
      }
      
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  

  // Update user role (for creating admin manually)
  async updateRole(req, res) {
    try {
      const { role } = req.body;
      const { id } = req.params;
      
      if (!['user', 'admin'].includes(role)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid role. Must be either "user" or "admin"'
        });
      }

      const user = await userService.updateUserRole(id, role);
      
      res.status(200).json({
        success: true,
        message: `User role updated to ${role} successfully`,
        data: {
          user: user
        }
      });
    } catch (error) {
      console.error('Update role error:', error);
      
      if (error.message === 'User not found') {
        return res.status(404).json({
          success: false,
          message: error.message
        });
      }
      
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  }

  
}

module.exports = new UserController();