import mongoose from 'mongoose'

const Connection=()=>{
    try {
       const connect=mongoose.connect (process.env.MONGODB_URL);

       console.log("Connection SucessFully");
       
       return connect;
    } catch (error) {
        console.log("Connection Failed");
        process.exit(1);
        
    }
}

export default Connection;