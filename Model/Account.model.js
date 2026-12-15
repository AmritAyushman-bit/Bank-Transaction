import mongoose from "mongoose"

const AccountSchema=new mongoose.Schema({
    accountNumber: {
    type: String,
    required: true,
    unique: true
},
    holder:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:true
    },
    status:{
        type:"String",
        enum:["active","closed"]
    },
    balance:{ 
         type:Number,
        default:0
    },
    currency:{
          type:String,
          default:"INR"
    },
    branchName:{
        type:String,
        required:true
    }

},{timestamps:true})

const AccountModel=mongoose.model("account",AccountSchema);
export default AccountModel;