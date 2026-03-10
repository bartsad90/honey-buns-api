//getAll
const getAllProducts = async (req, res) => {
 res.status(200).send('getAllProducts')
}

//getSingle
const getSingleProduct = async (req, res) => {
 res.status(200).send('getSingleProduct')
}

//create
const createProduct = async (req, res) => {
 res.status(200).send('createProduct')
}

//update
const updateProduct = async (req, res) => {
 res.status(200).send('updateProduct')
}

//delete
const deleteProduct = async (req, res) => {
 res.status(200).send('deleteProduct')
}

module.exports = {
  getAllProducts,
  getSingleProduct,
  createProduct,
  updateProduct,
  deleteProduct
}