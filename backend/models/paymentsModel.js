const mongoose = require('mongoose')

const paymentsSchema = new mongoose.Schema({
    paymentMethods: Object,
    user: {
        type: mongoose.Schema.Types.ObjectId,
        unique: true,
    }
}, {
    timestamps: true
});

const paymentsModel = mongoose.model('payments', paymentsSchema)
module.exports = paymentsModel