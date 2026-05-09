const bcrypt = require('bcryptjs')
const userModel = require('../../models/userModel')

const userRegisterController = async (req, res) => {
    try {
        let payload = {
            ...req.body
        }
        const email = payload.email

        const exist = await userModel.findOne({ email })
        if (exist) {
            return res.status(200).json({
                message: 'User Already Exists',
                error: true,
                success: false
            })
        }

        const salt = bcrypt.genSaltSync(10)
        const hashedPassword = await bcrypt.hashSync(payload.password, salt)

        if (!hashedPassword) {
            throw new Error("Password Not Hashed")
        }
        payload = {
            ...payload,
            password: hashedPassword
        }
        delete payload.confirmPassword

        const userData = new userModel(payload)
        const saveUser = await userData.save()

        res.status(201).json({
            message: "User Registered",
            data: saveUser,
            success: true,
            error: false
        })

    } catch (err) {
        res.status(400).json({
            message: err.message || err,
            success: false,
            error: true
        })
    }
}

module.exports = userRegisterController