const plantingAdviceService = require('../services/plantingAdviceService');
const { plantingAdviceValidation} = require('../middleware/plantingAdviceValidation');

class PlantingAdviceController {
    // Create new planting advice
    async createPlantingAdvice(req, res, next) {
        try {
            // Validate request data
            const { error } = plantingAdviceValidation.validate(req.body);
            if (error) {
                return res.status(400).json({
                    success: false,
                    message: 'Validation error',
                    errors: error.details.map(detail => detail.message)
                });
            }

            const result = await plantingAdviceService.createPlantingAdvice(req.body);
            
            res.status(201).json(result);
        } catch (error) {
            next(error);
        }
    }

    // Get planting advice by ID
    async getPlantingAdviceById(req, res, next) {
        try {
            const { id } = req.params;
            const result = await plantingAdviceService.getPlantingAdviceById(id);
            
            if (!result.success) {
                return res.status(404).json(result);
            }

            res.status(200).json(result);
        } catch (error) {
            next(error);
        }
    }

    // Get advice by cropName
    async getAdviceByCropName(req, res, next) {
        try {
            const { cropName } = req.params;
            const result = await plantingAdviceService.getAdviceByCropName(cropName);

            if (!result.success) {
                return res.status(404).json(result);
            }

            res.status(200).json(result);
        } catch (error) {
            next(error);
        }
    }

}

module.exports = new PlantingAdviceController();