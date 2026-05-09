const verifyPhoneController = async (req, res) => {
    try {
        const otp = 123456
        res.status(200).json({
            message: "OTP Sent Successfully",
            success: true,
            error: false,
            data : otp
        })
    } catch(err) {
        res.status(400).json({
            message: 'Error Sending OTP',
            success: false,
            error: true
        })
    }
}

module.exports = verifyPhoneController