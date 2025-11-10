const asyncHandler = require('express-async-handler');
const express = require('express');
const User = require('../model/userModel'); 
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken')


const registerUser = asyncHandler(async (req, res) => {
 const { name, email, password } = req.body;
 if(!name || !email || !password) {
    res.status(400);
    throw new Error('Please fill all the fields');
 }
   const userExists = await User.findOne({ email });
   if(userExists) {
    console.log("user is already exits");
    res.status(400);
    throw new Error('User already exists');
   }

   const hashpassword = await bcrypt.hash(password, 10);
   console.log("Hash Password : ",hashpassword);
   
  const user = await User.create({
    name,
    email,
    password : hashpassword,
   });

   if(user){
    res.status(201).json({
        _id : user.id,
        name : user.name,
        email : user.email,
    });
   }
   else{
    res.status(400);
    throw new Error('Invalid user data'); 
   }
});

const loginUser = asyncHandler(async(req, res) => {
    // check the user given both email and password {mental}
    const {email , password } = req.body;
    if(!email || !password) {
        res.status(400);
        throw new Error('Please provide email and password');
    }
const user = await User.findOne({email});
// comapre the user password and the hashpassword which is stored in the database 
  if(user && (await bcrypt.compare(password , user.password))){
    const accesstoken = jwt.sign({
        user : {
            name : user.name,
            email : user.email,
            id : user.id,
        },
    }, process.env.Access_Token_Secret,
    {expiresIn : "20m"}
    
    );
      res.status(200).json({accesstoken});
  }
  else{
    res.status(401);
    throw new Error('Email or password is incorrect');
  }
});

const currentUser = asyncHandler(async(req, res) => {
    res.json(req.user);
});

module.exports = { registerUser, loginUser, currentUser };