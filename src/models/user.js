const mongoose = require('mongoose');
const validator = require('validator');

const userSchema = new mongoose.Schema({
    firstName : {
        type : String,
        required: true,
    },
    lastName : {
        type : String
    },
    emailId : {
        type : String,
        required: true,
        unique : true,
        lowercase: true,
        trim:true,
        validate(value){
            if(!validator.isEmail(value)){
               throw new Error("Invalid Email Id : "+ value);
            }
        }
    },
    password : {
        type : String,
        required: true,
        validate(value){
          if(!validator.isStrongPassword(value)){
               throw new Error("Please enter strong password");
            }
        }
    },
    age : {
        type : String,
        min: 18,
    },
    gender : {
        type : String,
        validate(value){
            if(!["male","female","others"].includes(value)){
                throw new Error("Gender value is not valid")
            }
        }
    },
    photoUrl : {
        type : String,
        validate(value){
          if(!validator.isURL(value)){
               throw new Error("Invalid url : "+ value);
            }
        }
    },
    about : {
        type : String,
        default : "The Default Desc about User",
    },
    skills : {
        type : [String],
    }
},{
    timestamps : true
})

const User = mongoose.model('User',userSchema);

module.exports = { User };