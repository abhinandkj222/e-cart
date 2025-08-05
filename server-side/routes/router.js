// import express 
const express =require('express')
// import product controller
const productController =require('../controllers/productController')
const wishlistController =require('../controllers/wishlistController')
const cartController =require('../controllers/cartController')
// to create route using express
const router =new express.Router()

// route for get all products

router.get('/user/get-products',productController.getallproducts)

router.get('/user/getproduct/:id',productController.getproduct)

router.post('/wishlist/add-product',wishlistController.addtowishlist)

router.get('/wishlist/all-products',wishlistController.getWishlistsProduct)

router.delete('/wishlist/delete-product/:id',wishlistController.deleteItem)

router.post('/cart/add-product',cartController.addCartItem)

router.get('/cart/all-product',cartController.getAllcartProducts)

router.delete('/cart/delete-item/:id',cartController.removeCartItem)

router.put('/cart/increment/:id',cartController.incrementCart)

// expoets router

module.exports =router