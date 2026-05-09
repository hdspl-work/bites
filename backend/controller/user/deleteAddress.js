const addressesModel = require("../../models/addressesModel")

const deleteAddressController = async (req, res) => {
    try {
        const { addressId } = req.query
        const user = req.userId
        const address = await addressesModel.findOne({ user })
        address.address.pop(addressId)
        const updatedData = await addressesModel.findOneAndUpdate({ user }, address)

        res.status(200).json({
            success: true,
            error: false,
            message: "Address deleted successfully"
        })

    } catch (error) {
        res.status(400).json({
            success: false,
            error: true,
            message: "Failed to delete address"
        })
    }
}

module.exports = deleteAddressController