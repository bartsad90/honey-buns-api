const User = require('../models/userModel')

const getAllUsers = async (req, res) => {
  const users = await User.find({})
  res.status(200).json({users})
}
const getUser = async (req, res) => {
  const { id } = req.params
  const user = await User.findOne({_id: id})

  if (!user) {
    throw new Error(`No user with id ${id}`)
  }
  res.status(200).json({user})
}
const createUser = async (req, res) => {
const {name, email, password } = req.body
console.log(req.body);

//[] setup blocks for unauthorized users with user token 

// validates for data input
if (!name || !email ||! password) {
  throw new Error('Bad request: provide all required data')
}

// prevents users from having identical emails
const doesEmailExist = await User.findOne({email})

if (doesEmailExist) {
  throw new Error(`Bad request: the email ${email} is already used`)
}
const users = await User.find({})

// sets up the first registered user as 'admin
if (users.length === 0) {
  req.body.role = 'admin'
}

const user = await User.create((req.body))
  res.status(200).json({user})
}
const updateUser = async (req, res) => {
  //[] needs to set up user tokens for req.user to work 
  
  const id = req.params.id
  const dataArray = Object.entries(req.body)
  console.log(dataArray);
  
  const user = await User.findOne({_id: id})

  for (const entry of dataArray)
    { user[entry[0]] = entry[1]}

  await user.save()
  res.status(200).json({user})
}
const deleteUser = async (req, res) => {
  const id = req.params.id

  const user = await User.findOne({_id: id})
  
  if (!user) {
    throw new Error(`404: User id ${id} does not exist`)
  }

  const userToDelete = await User.findOneAndDelete({_id: id})

  res.status(200).json({msg: `Success, user id ${id} deleted`, userToDelete})
}

module.exports = {
  getAllUsers,
  getUser,
  createUser,
  updateUser,
  deleteUser
}