const router =require('express').Router();
const marketPriceController = require('../controllers/marketPriceController');


router.post('/updateprice', marketPriceController.createPrice);
router.get('/prices', marketPriceController.getPrices);
router.get('/prices/:cropName', marketPriceController.getPricesByCrop);
router.put('/update-crop-multiple-markets', marketPriceController.updateCropInMultipleMarkets);

module.exports = router;