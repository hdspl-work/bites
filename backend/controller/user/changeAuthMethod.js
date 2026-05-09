const userModel = require('../../models/userModel')
const bcrypt = require('bcryptjs')

const changeAuthMethodController = async (req, res) => {
    try {

        const userId = req?.userId
        const data = req?.body
        const salt = bcrypt.genSaltSync(10)
        const hashedPassword = await bcrypt.hashSync(data?.password, salt)
        data.password = hashedPassword
        delete data._id
        const user = await userModel.findByIdAndUpdate(userId, data)        

        res.status(200).json({
            message: "Authentication Method Changed Successfully",
            error: false,
            success: true,
            data: user
        })
    } catch (err) {
        res.status(400).json({
            message: err.message || err,
            error: true,
            success: false
        })
    }
}

module.exports = changeAuthMethodController