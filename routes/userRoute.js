const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { validateRegistration, validateLogin } = require('../middleware/validation');

// Public routes
router.post('/register', validateRegistration, userController.register);
router.post('/login', validateLogin, userController.login);

// User routes
router.get('/profile/:id', userController.getProfile);
router.put('/profileupdate/:id', userController.updateProfile);
router.put('/users/:id/role', userController.updateRole);


module.exports = router;
