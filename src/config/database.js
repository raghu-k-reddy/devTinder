const mongoose = require('mongoose');

const connectDB = async ()=>{
    await mongoose.connect("mongodb+srv://kuppireddyraghavender_db_user:bVfSQWDilPPmWjvw@devtinder.eui0pvf.mongodb.net/?appName=devTinder");
}

module.exports = connectDB;