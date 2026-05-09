const jwt = require('jsonwebtoken')

async function authToken(req, res, next) {
    try {
        const token = req.cookies?.token

        if (!token) {
            if (req.body.email) {
                next()
            } else {
                return res.status(200).json({
                    message: 'User not Signed In',
                    error: true,
                    success: false
                })
            }
        }

        if (token) {
            jwt.verify(token, process.env.SECRET_KEY, function (err, decoded) {
                if (err) {
                    console.log(err);
                }
                req.userId = decoded?._id
                next()
            })
        }

    } catch (err) {
        res.status(400).json({
            message: err.message || err,
            data: [],
            error: true,
            success: false
        })
    }
}

module.exports = authToken