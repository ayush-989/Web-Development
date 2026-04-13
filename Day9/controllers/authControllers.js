const user  = require("../models/User");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const registerUser = async(req,res) =>{
    try {
        const {name , email , password} = req.body;
        if (!name || !email || !password){
            return res.status(400).json({
                success:false,
                message:"All Fields are Required"
            });
        }
        const  existingUser = await user.findOne({email});
        if(existingUser){
            return res.status(400).json({
                success:false,
                message:"User already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password,10);

        const user = await user.create(
            {name , email , password:hashedPassword}
        );
       
        res.status(201).json(
            {
                success:true,
                message:"User Registration Successs",
                data : user
            }
        );
    }
    catch(e){
      res.status(500).json({success:false,
        message:"Error in registration",
        error:e.message
      });

    }
};

module.exports = { registerUser};