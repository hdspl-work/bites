const addressesModel = require("../../models/addressesModel")
const fetchEditAddress = async (req, res) => {
    try {
        const userId = req.userId
        const addressId = req.query.addressId
        const address = await addressesModel.findOne({ user: userId })
        res.status(200).json({
            success: true,
            error: false,
            address: address.address[addressId]
        })
    } catch (error) {
        res.status(400).json({
            success: false,
            error: true,
            message: "Internal Server Error"
        })
    }
}

module.exports = fetchEditAddress