const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const login = async function (req, res) {
    const {email,password}= req.body;


    if(!email || !password){
        return res.status(400).json({message:"All fields are required"});
    }
    
    const user = await User.findOne({email}).populate("role","name");
    if(!user){
        return res.status(400).json({message:"User not found"});
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if(!isPasswordValid){
        return res.status(400).json({message:"Invalid password"});
    }
    const token = jwt.sign({id:user._id, role:user.role.name},process.env.JWT_SECRET,{expiresIn:"1h"});
    res.json({token}); 
    
}


module.exports = {
    login
}