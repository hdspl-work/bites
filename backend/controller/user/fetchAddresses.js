const addressModel = require('../../models/addressesModel')

const fetchAddressesController = async (req, res) => {
    try {
        const userId = req?.userId
        const data = await addressModel.findOne({ user: userId })

        res.status(200).json({
            message: 'Address Fetched Successfully',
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

module.exports = fetchAddressesController