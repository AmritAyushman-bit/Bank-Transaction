import express from 'express'
import cookieParser from 'cookie-parser';
const app=express();

app.get('/',(req,res)=>{
   res.send("hell World");

})

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());

import router from '../Router/Register.router.js';
app.use('/api/v1/user',router);


export default app;