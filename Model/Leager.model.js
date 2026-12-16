import mongoose from "mongoose";
import ApiError from "../Middleware/Error.middleware.js";

const LeagerSchema=new mongoose.Schema({
    account:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"account",
        required:true
    },
    amount:{
        type:Number,
        required:true
    },
    type:{
        type:String,
        enum:["CREDIT","DEBIT"],
        required:true,
        immutable:true
    }
},{
    timestamps:true
})

const LeagerPrevent=()=>{
    throw new ApiError("Leager Can not be Modified");
}

LeagerSchema.pre("findOneAndUpdate",LeagerPrevent);
LeagerSchema.pre("updateOne",LeagerPrevent);
LeagerSchema.pre("deleteOne",LeagerPrevent);
LeagerSchema.pre("deleteMany",LeagerPrevent);
LeagerSchema.pre("remove",LeagerPrevent);


const LeagerModel=mongoose.model("leager",LeagerSchema);

export default LeagerModel;