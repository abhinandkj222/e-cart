const carts = require('../models/cartSchema')


exports.addCartItem = async (req,res)=>{
    const{id,title,price,image,quantity}=req.body
    try{
        const product = await carts.findOne({id})
        if(product){
            // if yes increment product
            product.quantity+=1
            product.total=product.price*product.quantity
            await product.save()
            res.status(200).json("products added successfully")

        }
        else{
            // if no 
            // add new product to cart
            const newProduct = new carts({
                id,title,price,image,quantity,total:price*quantity
            })
            await newProduct.save()
            res.status(200).json("product added successfully")
        }
    }
    catch(error){
        res.status(401).json(error)
    }
}

exports.getAllcartProducts = async (req,res)=>{
     try{
        const cartitems= await carts.find({})
        res.status(200).json(cartitems)

     }
     catch(error){
        res.status(401).json(error)
     }
}




exports.removeCartItem= async (req,res)=>{
    // get product id from req
    const {id} =req.params
    try{
        const removeItem = await carts.deleteOne({id})
        const allitems = await carts.find({})
        res.status(200).json(allitems)
    }
catch(error){
    res.status(401).json(error)
}
}

exports.incrementCart = async (req, res) => {
    try {
      const cartItemId = parseInt(req.params.id); // Convert to number
      const { quantity } = req.body;
  
      if (!quantity || quantity < 1) {
        return res.status(400).json({ message: 'Invalid quantity' });
      }
  
      // Find the cart item by id
      const cartItem = await carts.findOne({ id: cartItemId });
  
      if (!cartItem) {
        return res.status(404).json({ message: 'Cart item not found' });
      }
  
      // Calculate the new total
      const newTotal = cartItem.price * quantity;
  
      // Update the item with the new quantity and total
      const updatedItem = await carts.findOneAndUpdate(
        { id: cartItemId },
        { quantity: quantity, total: newTotal },
        { new: true }
      );
  
      // Return the updated cart item
      res.status(200).json(updatedItem);
    } catch (error) {
      console.error('Error updating cart quantity:', error);
      res.status(500).json({ message: 'Internal server error', error: error.message });
    }
  };