const userModel = require('../../models/userModel')

const twoStepVerificationController = async(req, res) => {
    try {
        const userId = req.userId
        const data = req.body
        const user = await userModel.findById(userId)
        user.twoStepFactor = data
        const update = await userModel.findByIdAndUpdate(userId, user)

        res.status(200).json({
            message: "Two Step Factor Updated",
            success: true,
            error: false,
            data: update
        })
    } catch(err) {
        res.status(400).json({
            message: err.message || err,
            success: false,
            error: true
        })
    }
}

module.exports = twoStepVerificationController