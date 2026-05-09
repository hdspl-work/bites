const userModel = require('../../models/userModel')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const nodemailer = require("nodemailer");

function generateOTP() {
    let otp = '';
    for (let i = 0; i < 6; i++) {
        otp += Math.floor(Math.random() * 10);
    }
    return otp;
}

const emailOTP = async (email) => {
    const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 465,
        secure: true,
        auth: {
            user: "bites.mailing.support@gmail.com",
            pass: "lwff ysfh pwqf qrwy",
        },
    });

    const emailOTP = parseInt(generateOTP());

    await transporter.verify();

    const info = await transporter.sendMail({
        from: {
            name: 'bites support',
            address: 'bites.mailing.support@gmail.com'
        }
        ,
        to: email,
        subject: "Authentication One Time Password | Bites",
        html: `<body style="background: #f2f4f8; font-family: sans-serif; padding: 20px;">
    <div style="max-width: 600px; margin: 0 auto; background: #ffffff; padding: 30px; border-radius: 8px;">
        <h2 style="text-align: center;">bites</h2>
        <p>Hi,</p>
        <p>Use the following OTP to complete the authentication process at bites.</p>
        <div style="background: #f0f4ff; border: 2px dashed #0056b3; text-align: center; font-size: 24px; font-weight: bold; padding: 20px; border-radius: 10px;">
            [${emailOTP}]
        </div>
        <p>If you did not request this, please ignore this email.</p>
    </div>
</body>`,
    });

    return ({
        message: 'OTP Sent Successfully',
        data: { emailotp: emailOTP },
        success: true,
        error: false
    })
}

const mobileOTP = (phone) => {
    const mobileOTP = 123456;
    return ({
        message: 'OTP Sent Successfully',
        data: { mobileotp: mobileOTP },
        success: true,
        error: false
    })
}

const userSignInController = async (req, res) => {
    try {
        const { email, password } = req.body
        const user = await userModel.findOne({ email })
        if (user) {
            const checkPassword = await bcrypt.compare(password, user.password)
            if (checkPassword) {
                if (user.twoStepFactor[0]) {

                    if (req.body.twoStepVerified) {
                        const tokenData = {
                            _id: user.id,
                            email: user.email,
                        }

                        const token = await jwt.sign(tokenData, process.env.SECRET_KEY, { expiresIn: 60 * 60 * 8 })

                        const tokenOption = {
                            httpOnly: true,
                            secure: true
                        }

                        res.cookie("token", token, tokenOption).status(200).json({
                            message: "User Login Successful",
                            data: token,
                            success: true,
                            error: false,
                            twoStep: false
                        })
                    } else {
                        if (user.twoStepFactor[1] === "email") {
                            const resp = await emailOTP(email)
                            return res.status(200).json({
                                ...resp,
                                twoStep: true
                            })

                        } else if (user.twoStepFactor[1] === "phone") {
                            const resp = mobileOTP(user?.phone)
                            return res.status(200).json({
                                ...resp,
                                twoStep: true
                            })
                        }
                    }
                }
                else {
                    const tokenData = {
                        _id: user.id,
                        email: user.email,
                    }

                    const token = await jwt.sign(tokenData, process.env.SECRET_KEY, { expiresIn: 60 * 60 * 8 })

                    const tokenOption = {
                        httpOnly: true,
                        secure: true
                    }

                    res.cookie("token", token, tokenOption).status(200).json({
                        message: "User Login Successful",
                        data: token,
                        success: true,
                        error: false,
                        twoStep: false
                    })
                }
            } else {
                return res.status(200).json({
                    message: "Incorrect Email or Password",
                    success: false,
                    error: true,
                    data: []
                })
            }
        } else {
            return res.status(200).json({
                message: "Email Not Registered with Us. Please Sign Up to Continue",
                success: false,
                error: true,
                data: []
            })
        }
    } catch (err) {
        res.status(400).json({
            message: err.message || err,
            error: true,
            success: false,
            data: []
        })
    }
}

module.exports = userSignInController