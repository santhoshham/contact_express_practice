const asyncHandler = require('express-async-handler');
const express = require('express');
const Contact = require('../model/contactSchema');


const getAllContacts = asyncHandler(async(req, res) => {
    const contacts = await Contact.find({userId: req.user.id});
    res.send(contacts);
});

const createContact = asyncHandler(async(req , res)=>{
     console.log("the data ", req.body); 
     if (!req.body.name || !req.body.email || !req.body.phone) {
        res.status(400);
        throw new Error ('name , email and phone number are required');
     }
     const {name, email, phone} = req.body;
     const createContact = await Contact.create({
        name,
        email,
        phone,
        userId: req.user.id
     });
  res.json(createContact);
              
});
const getContactById = asyncHandler(async(req , res)=>{
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
        res.status(404);
        throw new Error('User not found');
    }
    res.send(contact);           
});

const updateContactById = asyncHandler(async(req , res)=>{
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
        res.status(404);
        throw new Error('User not found');
    }
    if(contact.userId.toString() !== req.user.id){
        res.status(403);
        throw new Error('User not authorized to update this contact');
    }
    const updatedContact = await Contact.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.json(updatedContact);       
});

const deleteContactById = asyncHandler(async(req , res)=>{
       const contact = await Contact.findById(req.params.id);
    if (!contact) {
        res.status(404);
        throw new Error('User not found');
    }
      if(contact.userId.toString() !== req.user.id){
        res.status(403);
        throw new Error('User not authorized to update this contact');
    }
    const deletedContact = await Contact.deleteOne({ _id: req.params.id });
    res.json(deletedContact);           
});

module.exports = {
    getAllContacts,
    createContact,
    getContactById,
    updateContactById,
    deleteContactById
};