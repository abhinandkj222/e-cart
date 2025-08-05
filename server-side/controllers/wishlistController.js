const wishlists=require('../models/wishlistSchema')

// logic to add product to wishlist

exports.addtowishlist =async (req,res)=>{
    // get product details from request 

    const {id,title,price,image} = req.body
    try{
    // check product is in wishlist model
      const product= await wishlists.findOne({id})
      if(product){
        // if yes then productv alraedy present
        res.status(406).json("product already exist in your wishlist")
      }
      else{
        // if no then add product to model
        const newWishlist = new wishlists({
            id,
            title,
            price,
            image
        })
        await newWishlist.save()
        res.status(200).json(newWishlist,"product added to wishlist")
      }
     
   
    }
    catch(error){
         res.status(401).json(error)
    }
}

exports.getWishlistsProduct =async (req,res)=>{
    
    try{
        const wishlistsProduct = await wishlists.find({})
        res.status(200).json(wishlistsProduct)
    }
    catch(error){
        res.status(401).json(error)
    }

}

exports.deleteItem =async (req,res)=>{
    // req id from req parma
    const {id} = req.params
    try{
       await wishlists.deleteOne({id})
       const allitems =await wishlists.find({})
       res.status(200).json(allitems)
    }
    catch(error){
        res.status(401).json(error)
    }
}