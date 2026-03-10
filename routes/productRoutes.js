const express = require('express')
const {
  getAllProducts,
  getSingleProduct,
  createProduct,
  updateProduct,
  deleteProduct
} = require('../controllers/productControllers')

const router = new express.Router()

router
  .route('/')
  .get(getAllProducts)
  .post(createProduct)

router
  .route('/:id')
  .get(getSingleProduct)
  .patch(updateProduct)
  .delete(deleteProduct)

module.exports = router
