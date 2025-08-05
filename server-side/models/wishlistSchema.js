const mongoose =require('mongoose')

const wishlistSchema =mongoose.Schema({
    id: {
        type:Number,
        required:true,
        unique:true
    },
    title: {
        type:String,
        required:true   
    },
    price: {
        type:Number,
        required:true,
        
    },
    image:{
        type:String,
        required:true
    }
    
})

// create a model for collection
const wishlists =  mongoose.model("wishlists",wishlistSchema)
// export
module.exports =wishlists