const userModel = require('../../models/userModel')

const getUserDetailsController = async (req, res) => {
    try {
        if (req.userId) {
            const user = await userModel.findById(req.userId)
            return res.status(200).json({
                message: "User Fetched",
                data: user,
                error: false,
                success: true
            })
        } else {
            const { email } = req.body
            const user = await userModel.findOne({ email })
            let factor = false
            if (user) {
                factor = true
            }
            return res.status(200).json({
                message: "Existence Checked",
                isPresent: factor,
                success: true,
                error: false
            })
        }

    } catch (err) {
        res.status(400).json({
            message: err.message || err,
            success: false,
            error: true,
            data: []
        })
    }
}

module.exports = getUserDetailsController