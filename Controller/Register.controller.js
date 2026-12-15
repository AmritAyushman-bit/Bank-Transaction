import AccessAndRefreshToken from "../Middleware/AcsessAndRefresh.middleware.js";
import ApiError from "../Middleware/Error.middleware.js";
import HigherFunc from "../Middleware/HigherFunction.middleware.js";
import UserModel from "../Model/User.model.js";
import cookie from "cookie-parser";
import nodemailer from 'nodemailer'



const Register=HigherFunc(async(req,res)=>{
     const {name,email,password,address,dob,phone,role}=req.body;
 
      if(!name || !email || !password || !address || !dob || !phone||!role){
         throw new ApiError(400,"Must Fill All documents");
      }
 
     const isExist=await UserModel.findOne({email})
 
     if(isExist){
         throw new ApiError(400,"User Already Exist");
 
     }
    
     const User=await UserModel.create({
         name,password,email,dob,phone,address,role
     })
    
     const Oruser=await UserModel.findById(User._id).select("-password");


     //sent mail for Register
 const transport=nodemailer.createTransport({
    service:"gmail",
    auth:{
       user:process.env.GMAILAUTHOR,
       pass:process.env.GMAILPASSWORD
    }
 });

 const mailoption={
    from:process.env.GMAILAUTHOR,
    to:Oruser.email,
    subject:"Successfully Registered",
    html:`<h1>${Oruser.name}</h1>`
 }
try {
    
     const sendingmail= await transport.sendMail(mailoption);
     console.log("send successfullly",sendingmail);
} catch (error) {
    console.log("Error Happninng by sendning email",error);
    
}

    return res.status(201).json({
        message:"Sucessfullly Registered",
        data:Oruser
    })
   
   
})


//Login Controller

const Login=HigherFunc(async(req,res)=>{
   const {email,password}=req.body;

   if(!email || !password){
    throw new ApiError(400,"Fill the requirement");
   }

     const User = await UserModel.findOne({ email });

if (!User) {
    throw new ApiError(404, "User Not Found");
}

console.log("User found:", !!User);
console.log("Password field exists:", !!User.password);
console.log("Hash format:", User.password?.startsWith("$2"));

const checkpassword = await User.isSame(password);

console.log("Password matched:", checkpassword);

if (!checkpassword) {
    throw new ApiError(400, "Incorrect Password");
}

   const { AccessToken: Accesst, RefreshToken: Refresht } = await AccessAndRefreshToken(User._id);
const option={
    httpOnly:true,
    secure:process.env.NODE_ENV === "production"
}
 return res.status(201)
.cookie("Access",Accesst,option)
.cookie("Refresh",Refresht,option)
.json({
    message:"Logedin successfully",
    data:{Accesst,Refresht}
})

})

export {
    Register,
    Login
}