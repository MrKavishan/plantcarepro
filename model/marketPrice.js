const mongoose = require('mongoose');

const marketPriceSchema = new mongoose.Schema({
    marketName: {
        type: String,
        required: [true, 'Market Name is required'],
        trim: true,
        minlength: [5, 'Name must be at least 5 characters long'],
        maxlength: [20, 'Name cannot exceed 20 characters']
    },
    category:{
        type:String,
        required:true
    },
    cropName: {
        type: String,
        required: [true, 'Crop Name is required'],
    },
    newPrice: {
        type: Number, 
        required: [true, 'Price per kg is required'],
    },
   
    change: {
    type: Number,
    default: 0,
    },
});

module.exports = mongoose.model('MarketPrice', marketPriceSchema);



