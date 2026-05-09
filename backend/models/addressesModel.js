const mongoose = require('mongoose')

const addressSchema = new mongoose.Schema({
    address: Array,
    user: {
        type: mongoose.Schema.Types.ObjectId,
        unique: true,
    }
}, {
    timestamps: true
});

const addressModel = mongoose.model('address', addressSchema)
module.exports = addressModel