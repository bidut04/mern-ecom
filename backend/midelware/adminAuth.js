import jwt from 'jsonwebtoken'

const adminAuth = async(req,res,next)=>{
    try{
const {token}= req.headers
if(!token){
    return res.json({sucess:false,message:"not athariged"})
}
const tokendecode=jwt.verify(token,process.env.JWT_SECRET)
console.log(tokendecode);
if(tokendecode!== process.env.ADMIN_EMAIL+process.env.ADMIN_PASSWORD){
    return res.json({sucess:false,message:"not athariged"})
  
}
next();


    }catch(err){
console.log(err);
res.json({sucess:false,message:err.message})

    }
}
export default adminAuth;