import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connecDB from './Config/MongoDB.js';
import userRouter from './Routes/userRoute.js';
import imageRouter from './Routes/imageRoute.js';

//Configuration 
const port = process.env.PORT || 4000
const app = express();
connecDB()

//MiddleWares
app.use(express.json())
app.use(cors())

app.use('/api/user', userRouter)
app.use('/api/image' , imageRouter)

app.get('/', (req, res) => {
    res.send('API Working')
})

app.listen(port, (req, res) => {
    return console.log("Server running on PORT : " + port);
})
