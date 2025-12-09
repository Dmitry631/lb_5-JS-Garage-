const mongoose = require('mongoose')

const carSchema = mongoose.Schema(
    {
        title:{
            type: String,
            required: [true, 'INput car mark']
        },
        description:{
            type: String
        },
        price: {
            type: Number,
            default: 0,
        },
        category:{
            type: String,
            enum: ['Mercedes', 'Audi', 'BMW', 'Other'],
            default: 'Other'
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('Car', carSchema)
