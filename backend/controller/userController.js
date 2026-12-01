const { response } = require("express");
const User = require("../models/user")

const loginUser = async(req,res)=>{
    try{
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if(!email){
            return res.status(400).json({
                success:false,
                message:"No email Exsit"
            });
        }

        if(!password){
            return res.status(400).json({
                success:false,
                message:"Password Incorrect"
            })
        }

        res.status(200).json({
            success:true,
            message:"Login Successfull!",
            user:({
                id:user._id,
                name:user.name,
                email:user.email,
                password:user.password,
                age:user.age
            })
        })

    }catch(error){
        console.log(error)
    }
}


module.exports = { loginUser}