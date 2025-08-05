require('dotenv').config()

const express=require('express')
const cors = require('cors')
require('./db/connection')
// create express serever
const router =require('./routes/router')
const server =express()

// use package to server

server.use(cors())
server.use(express.json())
server.use(router)

// create port where server should listen

const PORT =process.env.PORT || 3000

// run server
server.listen(PORT,()=>{
    console.log(`e cart sever started at:${PORT}`);
    
})

// resolve get req to local host
server.get('/',(req,res)=>{
    res.status(200).json("e cart server started !")
})
