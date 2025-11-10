import express from 'express'
import { registerUser, loginUser, userCredits, paymentRazorPay, verifyRazorPay } from '../Controllers/userController.js'
import authentication from '../Middlewares/authentication.js'

const userRouter = express.Router()

userRouter.post('/login', loginUser)
userRouter.post('/register', registerUser)
userRouter.post('/credits', authentication, userCredits)
userRouter.post('/payment' , authentication , paymentRazorPay  )
userRouter.post('/verifyPayment' , authentication , verifyRazorPay)

export default userRouter