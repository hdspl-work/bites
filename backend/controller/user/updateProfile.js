const userModel = require('../../models/userModel')

const updateProfileController = async(req, res) => {
    try {
        const userId = req.userId
        const user = await userModel.findByIdAndUpdate(userId, req.body)                
        
        res.status(200).json({
            message: "Profile Updated Successfully",
            error: false,
            success: true
        })
    } catch(err) {
        res.status(400).json({
            message: err.message || err,
            success: false,
            error: true
        })
    }
}

module.exports = updateProfileController