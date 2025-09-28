const mongoose = require('mongoose');

const plantingAdviceSchema = new mongoose.Schema({
  cropName: {
    type: String,
    required: [true, 'Crop name is required'],
    trim: true,
    maxlength: [100, 'Crop name cannot exceed 100 characters']
  },
  shortDescription: {
    type: String,
    required: [true, 'Short description is required'],
    trim: true,
    maxlength: [500, 'Short description cannot exceed 500 characters']
  },
  water: {
    type: String,
    required: [true, 'Water requirements are required'],
    trim: true,
    maxlength: [300, 'Water requirements cannot exceed 300 characters']
  },
  sunlight: {
    type: String,
    required: [true, 'Sunlight requirements are required'],
    trim: true,
    maxlength: [300, 'Sunlight requirements cannot exceed 300 characters']
  },
  fertilizers: {
    type: String,
    required: [true, 'Fertilizer information is required'],
    trim: true,
    maxlength: [500, 'Fertilizer information cannot exceed 500 characters']
  },
  careSteps: {
    type: String,
    required: [true, 'Care steps are required'],
    trim: true,
    maxlength: [1000, 'Care steps cannot exceed 1000 characters']
  },
  commonProblems: {
    type: String,
    required: [true, 'Common problems are required'],
    trim: true,
    maxlength: [1000, 'Common problems cannot exceed 1000 characters']
  },
  recommendedTools: {
    type: String,
    required: [true, 'Recommended tools are required'],
    trim: true,
    maxlength: [500, 'Recommended tools cannot exceed 500 characters']
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});



// Virtual for formatted creation date
plantingAdviceSchema.virtual('formattedCreatedAt').get(function() {
  return this.createdAt.toLocaleDateString();
});

// Pre-save middleware to capitalize crop name
plantingAdviceSchema.pre('save', function(next) {
  if (this.cropName) {
    this.cropName = this.cropName.charAt(0).toUpperCase() + this.cropName.slice(1).toLowerCase();
  }
  next();
});

module.exports = mongoose.model('PlantingAdvice', plantingAdviceSchema);
