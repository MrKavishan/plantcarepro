const mongoose = require('mongoose');
const MarketPrice = require('../model/marketPrice');

class marketPriceService {
  static async updatePrice(marketName, category, cropName, newPrice) {
    try {
      const existingPrice = await MarketPrice.findOne({ marketName, category, cropName });

      let change = 0;
      if (existingPrice) {
        const oldPrice = parseFloat(existingPrice.newPrice.toString());
        change = ((newPrice - oldPrice) / oldPrice) * 100;
        change = Math.round(change * 100) / 100; // round to 2 decimals
      }

      const price = await MarketPrice.findOneAndUpdate(
        { marketName, category, cropName },
        { 
          newPrice: mongoose.Types.Decimal128.fromString(newPrice.toString()),
          change 
        },
        { new: true, upsert: true, setDefaultsOnInsert: true }
      );
      return price;
    } catch (error) {
      throw error;
    }
  }

  // New method to update one crop across multiple markets
  static async updateCropPriceInMultipleMarkets(cropName, category, marketPrices) {
    try {
      const updateResults = [];
      
      // marketPrices should be an array like:
      // [{ marketName: "Market1", newPrice: 100 }, { marketName: "Market2", newPrice: 110 }]
      
      for (const marketPrice of marketPrices) {
        const { marketName, newPrice } = marketPrice;
        
        // Find existing price to calculate change
        const existingPrice = await MarketPrice.findOne({ marketName, category, cropName });
        
        let change = 0;
        if (existingPrice) {
          const oldPrice = parseFloat(existingPrice.newPrice.toString());
          change = ((newPrice - oldPrice) / oldPrice) * 100;
          change = Math.round(change * 100) / 100;
        }

        // Update or create the price record
        const updatedPrice = await MarketPrice.findOneAndUpdate(
          { marketName, category, cropName },
          { 
            newPrice: mongoose.Types.Decimal128.fromString(newPrice.toString()),
            change 
          },
          { new: true, upsert: true, setDefaultsOnInsert: true }
        );
        
        updateResults.push(updatedPrice);
      }
      
      return updateResults;
    } catch (error) {
      throw error;
    }
  }

  static async getAllPrices() {
    try {
      return await MarketPrice.find({});
    } catch (error) {
      throw error;
    }
  }

  static async getPricesByCrop(cropName) {
    try {
      return await MarketPrice.find(
        { cropName },
        { marketName: 1, newPrice: 1, change: 1, _id: 0 }
      );
    } catch (error) {
      throw error;
    }
  }
}

module.exports = marketPriceService;
