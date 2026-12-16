import mongoose from "mongoose"
import LeagerModel from "./Leager.model.js";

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
        enum:["Active","Close"]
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


 AccountSchema.methods.getBalance=async function(){
      const BalanceData=await LeagerModel.aggregate([
        { $match:{account:this._id}},
        {
            $group:{
                _id:null,
                totalCredit:{
                   $sum:{
                    $cond:[{
                        $eq:["$type","CREDIT"]
                    },
                "$amount",
            0]
                   } 
                },

                totalDebit:{
                   $sum:{
                    $cond:[{
                        $eq:["$type","DEBIT"]
                    },
                "$amount",
            0]
                   } 
                }
            }
        },
        {$project:{
            _id:0,
            balance:{$substract:["$totalCredit","$totalDebit"]}
        }}
      ])
if(BalanceData.length===0){
    return 0;
 }
 return BalanceData[0].balance;
 }


const AccountModel=mongoose.model("account",AccountSchema);
export default AccountModel;