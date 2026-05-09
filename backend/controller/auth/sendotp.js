const nodemailer = require("nodemailer");

function generateOTP() {
    let otp = '';
    for (let i = 0; i < 6; i++) {
        otp += Math.floor(Math.random() * 10);
    }
    return otp;
}

const sendOTPController = async (req, res) => {
    const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 465,
        secure: true,
        auth: {
            user: "bites.mailing.support@gmail.com",
            pass: "lwff ysfh pwqf qrwy",
        },
    });
    try {
        const { email, phone } = req.body

        const mobileOTP = 123456;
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

        res.json({
            message: 'OTP Sent Successfully',
            data: { emailotp: emailOTP, mobileotp: mobileOTP },
            success: true,
            error: false
        })

    } catch (err) {
        console.log(err.message);

        res.status(400).json({
            message: err.message || err,
            success: false,
            error: true
        })
    }
}

module.exports = sendOTPController