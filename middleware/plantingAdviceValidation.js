
const Joi = require('joi');

const plantingAdviceValidation = Joi.object({
  cropName: Joi.string()  
    .trim()
    .min(2)
    .max(100)
    .required()
    .messages({
      'string.empty': 'Crop name is required',
      'string.min': 'Crop name must be at least 2 characters long',
      'string.max': 'Crop name cannot exceed 100 characters'
    }),
  shortDescription: Joi.string()
    .trim()
    .min(10)
    .max(500)
    .required()
    .messages({
      'string.empty': 'Short description is required',
      'string.min': 'Short description must be at least 10 characters long',
      'string.max': 'Short description cannot exceed 500 characters'
    }),
  water: Joi.string()
    .trim()
    .min(5)
    .max(300)
    .required()
    .messages({
      'string.empty': 'Water requirements are required',
      'string.min': 'Water requirements must be at least 5 characters long',
      'string.max': 'Water requirements cannot exceed 300 characters'
    }),
  sunlight: Joi.string()
    .trim()
    .min(5)
    .max(300)
    .required()
    .messages({
      'string.empty': 'Sunlight requirements are required',
      'string.min': 'Sunlight requirements must be at least 5 characters long',
      'string.max': 'Sunlight requirements cannot exceed 300 characters'
    }),
  fertilizers: Joi.string()
    .trim()
    .min(5)
    .max(500)
    .required()
    .messages({
      'string.empty': 'Fertilizer information is required',
      'string.min': 'Fertilizer information must be at least 5 characters long',
      'string.max': 'Fertilizer information cannot exceed 500 characters'
    }),
  careSteps: Joi.string()
    .trim()
    .min(10)
    .max(1000)
    .required()
    .messages({
      'string.empty': 'Care steps are required',
      'string.min': 'Care steps must be at least 10 characters long',
      'string.max': 'Care steps cannot exceed 1000 characters'
    }),
  commonProblems: Joi.string()
    .trim()
    .min(10)
    .max(1000)
    .required()
    .messages({
      'string.empty': 'Common problems are required',
      'string.min': 'Common problems must be at least 10 characters long',
      'string.max': 'Common problems cannot exceed 1000 characters'
    }),
  recommendedTools: Joi.string()
    .trim()
    .min(5)
    .max(500)
    .required()
    .messages({
      'string.empty': 'Recommended tools are required',
      'string.min': 'Recommended tools must be at least 5 characters long',
      'string.max': 'Recommended tools cannot exceed 500 characters'
    })
});



module.exports = {
  plantingAdviceValidation
};