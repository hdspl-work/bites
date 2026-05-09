const express = require('express')

const router = express.Router()

const sendOTPController = require('../controller/auth/sendotp')
const userRegisterController = require('../controller/auth/userRegister')
const userLoginController = require('../controller/auth/userLogin')
const userSignout = require('../controller/auth/userSignout')

const authToken = require('../middleware/authToken')

const verifyPhoneController = require('../controller/user/verifyPhone')
const getUserDetails = require('../controller/user/getUserDetails')
const updateProfile = require('../controller/user/updateProfile')
const fetchOrdersController = require('../controller/user/fetchOrders')
const fetchAddressesController = require('../controller/user/fetchAddresses')
const fetchPaymentsController = require('../controller/user/fetchPayments')
const changeAuthMethodController = require('../controller/user/changeAuthMethod')
const changePasswordController = require('../controller/user/changePassword')
const twoStepVerificationController = require('../controller/user/twoStepVerification')
const addAddressController = require('../controller/user/addAddress')
const deleteAddressController = require('../controller/user/deleteAddress')
const editAddressController = require('../controller/user/editAddress')
const fetchEditAddressController = require('../controller/user/fetchEditAddress')

// Auth Routes
router.post('/sendotp', sendOTPController)
router.post('/userRegister', userRegisterController)
router.post('/userLogin', userLoginController)
router.get('/signout', userSignout)

// User Routes
router.post('/getUserDetails', authToken, getUserDetails)
router.post('/verifyPhone', authToken, verifyPhoneController)
router.post('/updateProfile', authToken, updateProfile)
router.get('/fetchOrders', authToken, fetchOrdersController)
router.get('/fetchAddresses', authToken, fetchAddressesController)
router.get('/fetchPayments', authToken, fetchPaymentsController)
router.post('/changeAuthMethod', authToken, changeAuthMethodController)
router.post('/changePassword', authToken, changePasswordController)
router.post('/twoStepVerification', authToken, twoStepVerificationController)
router.post('/deleteAddress', authToken, deleteAddressController)
router.post('/addAddress', authToken, addAddressController)
router.post('/editAddress', authToken, editAddressController)
router.get('/fetchEditAddress', authToken, fetchEditAddressController)

module.exports = router