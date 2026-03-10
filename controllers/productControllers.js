const Product = require("../models/productModel")

//getAll
const getAllProducts = async (req, res) => {
  const products = await Product.find({})

  res.status(200).json({numHits: products.length, products})
}

//getSingle
const getSingleProduct = async (req, res) => {
  const { id } = req.params

  const product = await Product.findOne({_id: id})
  if (!product) {
    throw new Error(`Not found: Product with id: ${id} not found`)
  }
 res.status(200).json({ product })
}

//create
const createProduct = async (req, res) => {

    if (!req.body.name || !req.body.price) {
      throw new Error('Bad request: provide a name and price for the product')
    }

    const createdProduct = await Product.create(req.body)

  res.status(200).json({createdProduct})
}

//update
const updateProduct = async (req, res) => {
  
  const { id } = req.params

  const product = await Product.findOne({_id: id})
  if (!product) {
    throw new Error(`Not found: Product with id: ${id} not found`)
  }


  let updatedProperties = []
  for (let key of Object.keys(req.body)) {
    console.log(key);
    
    updatedProperties.push(key)
  }

  const updatedProduct = await Product.findOneAndUpdate({_id: id}, req.body)
  res.status(200).json({ product, updatedProperties })

  function newFunction(key, value) {
    if (key)
      product[key] = value
    updatedProperties.push(key)
  }
}

//delete
const deleteProduct = async (req, res) => {
   const { id } = req.params

   // checks if product exists
  const product = await Product.findOne({_id: id})
  if (!product) {
    throw new Error(`Not found: Product with id: ${id} not found`)
  }

  const deletedProduct = await Product.findOneAndDelete({_id:id})

 res.status(200).json({msg: `Product id: ${id} successfully deleted`, deletedProduct})
}

//uploadProductImage

module.exports = {
  getAllProducts,
  getSingleProduct,
  createProduct,
  updateProduct,
  deleteProduct
}