const express = require('express');
const router = express.Router();
const plantingAdviceController = require('../controllers/plantingAdviceController');

// Routes
router.post('/createadvice', plantingAdviceController.createPlantingAdvice);
router.get('/getadvice/:id', plantingAdviceController.getPlantingAdviceById);
router.get('/getadvice/crop/:cropName', plantingAdviceController.getAdviceByCropName);

module.exports = router;

