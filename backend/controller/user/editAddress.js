const addressesModel = require("../../models/addressesModel")

const editAddressController = async (req, res) => {
    try {
        const { addressId } = req.query
        const address = req.body
        const userId = req.userId

        let addressData = await addressesModel.findOne({ user: userId })
        addressData.address[addressId] = address

        let data = await addressesModel.findOneAndUpdate({ user: userId }, addressData )
        res.status(200).json({
            success: true,
            message: "Address updated successfully",
            error: false
        })
    } catch (err) {
        console.log(err);

        res.status(400).json({
            success: false,
            message: err.message || err || "Failed to update address",
            error: true
        })

    }
};

module.exports = editAddressController