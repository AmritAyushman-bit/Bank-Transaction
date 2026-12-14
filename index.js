import app from './Utilities/app.js'
import dotenv from 'dotenv'
dotenv.config();
import Connection from './DB/Connection.DB.js';

Connection();

const port=process.env.PORT || 4001;
app.listen(port,()=>{
    console.log("Port running on port ",port);
});