import AccessAndRefreshToken from "../Middleware/AcsessAndRefresh.middleware.js";
import ApiError from "../Middleware/Error.middleware.js";
import HigherFunc from "../Middleware/HigherFunction.middleware.js";
import UserModel from "../Model/User.model.js";
import cookie from "cookie-parser";



const Register=HigherFunc(async(req,res)=>{
     const {name,email,password,address,dob,phone,role}=req.body;
 
      if(!name || !email || !password || !address || !dob || !phone||!role){
         throw new ApiError(400,"Must Fill All documents");
      }
 
     const isExist=await UserModel.findOne({$or:[{name},{email}]})
 
     if(isExist){
         throw new ApiError(400,"User Already Exist");
 
     }
    
     const User=await UserModel.create({
         name,password,email,dob,phone,address,role
     })
    
     const Oruser=await UserModel.findById(User._id).select("-password");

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

      const User = await UserModel.findOne({ email })

   const checkpassword= await User.isSame(password);

   if(!checkpassword){
    throw new ApiError(400,"Incorrect Password");
   }

   const {Accesst,Refresht}= await AccessAndRefreshToken(User._id);
const option={
    httpOnly:true,
    secure:true
}
return res.status(201).cookie("Access",Accesst,option)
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