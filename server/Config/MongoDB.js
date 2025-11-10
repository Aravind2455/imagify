import mongoose from "mongoose";

const connecDB = async()=>{

    mongoose.connection.on("connected" , ()=>{
        console.log("Connected to DB !");
        
    } )

    await mongoose.connect(`${process.env.MONGODB_URI}/imagify`)
}

export default connecDB