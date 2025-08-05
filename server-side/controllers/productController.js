// import products collecton/model

const products =require('../models/productSchema')

// lofic to get all products

exports.getallproducts = async (req,res) =>{
    try{
      const  allproducts= await products.find()
      res.status(200).json(allproducts)
    }
    catch(error){
        res.status(401).json(error)
    }
}

// viewproduct 
exports.getproduct =async (req,res)=>{
     try{
      const {id} =req.params
      const productDetails= await products.findOne({id})
      res.status(200).json(productDetails)
     }
     catch(error){
      res.status(401).json(error,"product not available")
     }
}