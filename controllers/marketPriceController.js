const marcketPriceService = require('../services/marketPriceService');


exports.createPrice = async(req,res) =>{
    try {
        const {marketName,category,cropName,newPrice} = req.body;
        await marcketPriceService.updatePrice(marketName,category,cropName,newPrice);
        res.status(201).json({
            status:true,
            message: "Price Updated Successfully",
        });
    } catch (error) {
        res.status(400).json({
            status:false,
            message:error.message || "Update failed",
        })
        
    }
    
};

exports.updateCropInMultipleMarkets = async (req, res) => {
  try {
    const { cropName, category, marketPrices } = req.body;
    
    // Validate input
    if (!cropName || !category || !Array.isArray(marketPrices)) {
      return res.status(400).json({
        status: false,
        message: 'cropName, category, and marketPrices array are required'
      });
    }

    const results = await marketPriceService.updateCropPriceInMultipleMarkets(
      cropName, 
      category, 
      marketPrices
    );

    res.status(200).json({
      status: true,
      message: 'Crop prices updated successfully across markets',
      data: results
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message
    });
  }
};

exports.getPrices = async (req, res) => {
  try {
    const prices = await marcketPriceService.getAllPrices();
    res.status(200).json({
      status: true,
      data: prices,
    });
  } catch (error) {
    res.status(400).json({
      status: false,
      message: error.message || 'Failed to get prices',
    });
  }
};

exports.getPricesByCrop = async (req, res) => {
  try {
    const { cropName } = req.params;
    const prices = await marcketPriceService.getPricesByCrop(cropName);

    if (!prices || prices.length === 0) {
      return res.status(404).json({
        status: false,
        message: `No prices found for crop: ${cropName}`,
      });
    }

    res.status(200).json({
      status: true,
      data: prices,
    });
  } catch (error) {
    res.status(400).json({
      status: false,
      message: error.message || 'Failed to get prices by crop name',
    });
  }
};
