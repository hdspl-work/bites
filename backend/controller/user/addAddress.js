const addressModel = require('../../models/addressesModel')

const addAddressController = async (req, res) => {
    try {
        const address = req?.body
        const user = req?.userId

        const data = await addressModel.findOne({ user })
        
        let addressdata;
        if (data) {
            addressdata = await addressModel.findOneAndUpdate({ user }, { $push: { address: address } }, { new: true }) 
        } else {
            
            const newAddress = new addressModel({
                address: [address],
                user,
            })
            addressdata = await newAddress.save()
        }

        res.status(201).json({
            success: true,
            message: "Address added successfully",
            error: false,
            data: addressdata
        })

    } catch (err) {       
        res.status(400).json({
            success: false,
            message: err.message || err,
            error: true
        })
    }
};

module.exports = addAddressController