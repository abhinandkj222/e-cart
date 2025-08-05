require('dotenv').config();
const mongoose = require('mongoose');

const DB = process.env.DATABASE;

mongoose.connect(DB, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => {
    console.log("MongoDB Atlas database connected successfully...")
})
.catch((error) => {
    console.log("Connection error:", error);
});
