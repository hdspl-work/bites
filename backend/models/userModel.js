const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    phone: String,
    foodPreference: String,
    dob: Date,
    emailVerified: Boolean,
    mobileVerified: Boolean,
    defaultLogin: String,
    twoStepFactor: Array
}, {
    timestamps: true
});

const userModel = mongoose.model('user', userSchema)
module.exports = userModel