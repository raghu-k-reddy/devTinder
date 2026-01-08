const express = require('express');
const connectDB = require('./config/database');


const app = express();


connectDB()
    .then(()=>{
        console.log("DB Connection successful");
        app.listen(7777,()=>{
            console.log("application is running at PORT:7777");
        })
    })
    .catch((err)=>{
       console.error("Failed DB Connection !", err);
    })