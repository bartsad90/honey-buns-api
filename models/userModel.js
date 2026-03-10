const mongoose = require('mongoose')
const validator = require('validator')
const bcrypt = require('bcryptjs')

const UserSchema = mongoose.Schema({
  name: {
    type:'string', 
    required: [true, "Provide a valid name"],
    minlength: 3,
    maxlength: 50
  },

  email: {
    type:'string', 
    required: [true, "Provide a valid email"],
    maxlength: 50,
    validator: validator.isEmail
  }, 

  password: {
    type:'string', 
    required: [true, "Provide a password"],
    minlength: 3,
  },

  role: {
    type: 'string',
    enum: ['admin', 'user'],
    default: 'user'
  }
}, {timestamps:true})

UserSchema.pre('save', async function() {
  if (!this.isModified('password')) return 
  const salt = await bcrypt.genSalt(10)
  this.password = await bcrypt.hash(this.password, salt)
})

module.exports = mongoose.model('User', UserSchema)