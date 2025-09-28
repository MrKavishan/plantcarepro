const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const bannerController = require('../controllers/bannerController');

// POST create: accept multipart/form-data with "image" file OR JSON with "imageUrl"
router.post('/upload', upload.single('image'), bannerController.createBanner);

// GET list
router.get('/getimages', bannerController.getBanners);

// DELETE by id
router.delete('/delete/:id', bannerController.deleteBanner);

module.exports = router;
