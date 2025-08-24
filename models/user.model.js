import mongoose from "mongoose"

const userScema = new mongoose.Schema({
    userName : {
        type : String,
        required : true,
    },
    userType : {
        type : String,
        enum : ['normal','admin'],
        default : 'normal'
    },
    profile_img : String,
    mobileNumber : {
        type : Number,
        required : true,
        unique : true
    },
    subscription_Plane : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'Subscription' 
    }
},{timestamps:true});

export const User = mongoose.model('User',userScema)
