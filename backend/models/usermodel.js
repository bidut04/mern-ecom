import mongoose from "mongoose"

// mongoose.connect("mongodb://127.0.0.1:2701/scatch");
const userScema=mongoose.Schema({
name:{type:String, required:true},
email:{type:String, required:true,unique:true},
password:{type:String, required:true},
cartData:{type:Object, default:{}},




},{minimize:false})

const userModel=mongoose.model('user',userScema)

export default userModel;
