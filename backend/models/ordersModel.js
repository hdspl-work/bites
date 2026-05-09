const mongoose = require('mongoose')

const ordersSchema = new mongoose.Schema({
    orders: {
        productId: String,
        qty: Number,
        rate: Number,
        price: Number,
        orderDate: Date,
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        unique: true
    }
}, {
    timestamps: true
});

const ordersModel = mongoose.model('orders', ordersSchema)
module.exports = ordersModel