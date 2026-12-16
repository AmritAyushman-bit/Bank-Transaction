import mongoose from "mongoose"

const TransactionSchema=new mongoose.Schema({
  from:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"account",
    required:true
  },
  to:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"account",
    required:true
  },
  amount:{
    type:Number,
    required:true
  },
  idempotency:{
     type:String,
     unique:true,
    required:true
  },
  status:{
    type:String,
    enum:["Complete","Pending","Reject"]
  }
},{timestamps:true})

const TransactionModel=mongoose.model("transaction",TransactionSchema);

export default TransactionModel;