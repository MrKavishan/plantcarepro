// controllers/bannerController.js
const bannerService = require('../services/bannerService');

const createBanner = async (req, res) => {
  try {
    const { title, imageUrl } = req.body;
    // req.file if multer uploaded a file
    const hostUrl = `${req.protocol}://${req.get('host')}`; // e.g. http://localhost:5000
    const banner = await bannerService.createBanner({
      title,
      imageUrl,   // optional external URL
      file: req.file,
      hostUrl,
    });
    res.status(201).json({ success: true, data: banner });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

const deleteBanner = async (req, res) => {
  try {
    const { id } = req.params;
    const banner = await bannerService.deleteBanner(id);
    res.status(200).json({ success: true, data: banner });
  } catch (err) {
    res.status(404).json({ success: false, message: err.message });
  }
};

const getBanners = async (req, res) => {
  try {
    const banners = await bannerService.getAllBanners();
    res.json({ success: true, data: banners });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { createBanner, deleteBanner, getBanners };
