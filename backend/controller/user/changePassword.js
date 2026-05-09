const userModel = require('../../models/userModel')
const bcrypt = require('bcryptjs')

const changePasswordController = async(req, res) => {
    try {

        const userId = req?.userId
        const user = await userModel.findById(userId)
        const {existing, password} = req?.body
        const checkPassword = await bcrypt.compare(existing, user.password)
        if(!checkPassword) {
            return res.status(200).json({
                message: "Existing Password Incorrect",
                success: false,
                error: true
            })
        }
        
        const salt = bcrypt.genSaltSync(10)
        const hashedPassword = await bcrypt.hashSync(password, salt)
        user.password = hashedPassword
        
        const update = await userModel.findByIdAndUpdate(userId, user)
        
        res.status(200).json({
            message: "Password Changed Successfully",
            success: true,
            error: false
        })
    } catch(err) {
        res.status(400).json({
            message: err.message || err,
            error: true,
            success: false
        })
    }
}

module.exports = changePasswordController