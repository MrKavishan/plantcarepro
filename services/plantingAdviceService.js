const PlantingAdvice = require('../model/PlantingAdvice');

class PlantingAdviceService {

  // Create new planting advice
  async createPlantingAdvice(data) {
    try {
      const plantingAdvice = new PlantingAdvice(data);
      const savedAdvice = await plantingAdvice.save();
      return {
        success: true,
        data: savedAdvice,
        message: 'Planting advice created successfully'
      };
    } catch (error) {
      throw error;
    }
  }

  // Get planting advice by ID
  async getPlantingAdviceById(id) {
    try {
      const plantingAdvice = await PlantingAdvice.findById(id).lean();
      
      if (!plantingAdvice) {
        return {
          success: false,
          data: null,
          message: 'Planting advice not found'
        };
      }

      return {
        success: true,
        data: plantingAdvice,
        message: 'Planting advice retrieved successfully'
      };
    } catch (error) {
      throw error;
    }
  }

  // Get planting advice by cropName
  async getAdviceByCropName(cropName) {
    try {
      const advice = await PlantingAdvice.findOne({ cropName: new RegExp(`^${cropName}$`, 'i') }).lean();
      if (!advice) {
        return {
          success: false,
          data: null,
          message: 'No advice found for this crop name'
        };
      }
      return {
        success: true,
        data: advice,
        message: 'Advice retrieved successfully'
      };
    } catch (error) {
      throw error;
    }
  }

}

module.exports = new PlantingAdviceService();