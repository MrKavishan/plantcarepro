const { body } = require('express-validator');

// Validation rules for user registration
const validateRegistration = [
  body('name')
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters')
    .trim(),
    
  body('email')
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email address')
    .normalizeEmail(),
    
  body('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long'),

  body('pnumber')
    .notEmpty()
    .withMessage('Phone number is required')
    .matches(/^07[0-9]{8}$/)
    .withMessage('Phone number must be in format 07xxxxxxxx'),

  body('province')
    .notEmpty()
    .withMessage('Province is required')
    .isIn(['Western', 'Central', 'Southern', 'Northern', 'Eastern', 
           'North Western', 'North Central', 'Uva', 'Sabaragamuwa'])
    .withMessage('Please select a valid province'),

  body('district')
    .notEmpty()
    .withMessage('District is required')
    .isLength({ min: 2, max: 50 })
    .withMessage('District must be between 2 and 50 characters')
    .trim(),

  body('gnd')
    .notEmpty()
    .withMessage('GND is required')
    .isLength({ min: 2, max: 20 })
    .withMessage('GND must be between 2 and 20 characters')
    .trim(),

  body('role')
    .optional()
    .isIn(['user', 'admin'])
    .withMessage('Role must be either "user" or "admin"')
];

// Validation rules for user login
const validateLogin = [
  body('email')
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email address')
    .normalizeEmail(),
    
  body('password')
    .notEmpty()
    .withMessage('Password is required')
];

module.exports = {
  validateRegistration,
  validateLogin
};