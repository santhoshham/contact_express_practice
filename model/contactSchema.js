const mongoose = require('mongoose');


const contactSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User'
  },
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true, 
    lowercase: true 
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required']
  }
 },{ timestamps: true}
);

const Contact = mongoose.model('Contact', contactSchema);

module.exports = Contact;
