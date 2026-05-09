const paymentsModel = require('../../models/paymentsModel')

const fetchPaymentsController = async (req, res) => {
    try {
        const userId = req?.userId
        const data = await paymentsModel.findOne({ userId })
        res.status(200).json({
            message: 'Address Payments Successfully',
            success: true,
            error: false,
            data: data
        })

    } catch (err) {
        res.status(400).json({
            message: err.message || err,
            error: true,
            success: false
        })
    }
}

module.exports = fetchPaymentsController