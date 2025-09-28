const mongoose = require('mongoose');

const tipsSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    
    description:{
        type:String,
        required:true
    },

     createdAt: {
        type: Date,
        default: Date.now
    },
});
const Tips = mongoose.model('Tips', tipsSchema);
module.exports = Tips;