const ordersModel = require('../../models/ordersModel')

const fetchOrdersController = async (req, res) => {
    try {

        const userId = req?.userId
        const data = await ordersModel.findOne({userId})

        res.status(200).json({
            message: "Orders Fetched",
            success: true,
            error: false,
            data: data
        })
    } catch(err) {
        res.status(400).json({
            message: err.message || err,
            error: true,
            success: false
        })
    }
}

module.exports = fetchOrdersController