const express = require('express');
const bcrypt = require('bcrypt');
const connectDB = require('./config/database');
const { User } = require('./models/user');
const { validateSignUpData } = require('./utils/validation');


const app = express();

app.use(express.json());

app.post('/signup', async (req,res)=>{
    try
    {
     // validation of data
       validateSignUpData(req);

      // Encrypt the password 
      const { password } = req.body;
      const passwordHash = await bcrypt.hash(password, 10);
      console.log(passwordHash);
      


      // Create new instance of the User
      const user = new User(req.body);
      if(user){
       await user.save();
       res.send(user);
      }
      else{
        res.send("Failed while saving user details")
      }
    }
    catch(err){
      res.status(404).json( { "Error : " :  err })
    }
})

app.get('/feed', async (req,res)=>{
 try{

    const users = await User.find({});
    if(users){
      res.send(users);
    }else{
      res.send("No users found");
    }

 }
 catch(err){
   res.send("Error Details : ", err.message);
 }
})

app.post('/login', async (req,res)=>{
  try{
      
    const { emailId , password } = req.body;

    const user = await User.findOne({ emailId : emailId });

    if(!user){
       res.send("EmailId not valid");
    }

    const isPasswordValid = await bcrypt.compare(password , user.password );

    if(!isPasswordValid){
       res.send("Wrong password is wrong !");
    }else{
        res.send("Loggedin Successful");
    }


  }
  catch(err){
     res.send(err.message);
  }
})

app.delete('/user', async (req,res)=>{
    const userId = req.body.userId;

    try{
        await User.findByIdAndDelete({ _id : userId });
        res.send("Deleted successfully");

    }
    catch(err){
        res.send("Error : ", err.message);
    }
})

app.patch('/user/:userId', async (req,res)=>{

    const _id = req.params?.userId;
    const userForUpdate = req.body;
    
    try{

        const ALLOWED_UPDATES = ["photoUrl","about","gender","age","skills"];

        const isUpdateAllowed = Object.keys(userForUpdate).every((k)=>{
                ALLOWED_UPDATES.includes(k);
        })

        if(!isUpdateAllowed){
           throw new Error("Update not allowed || Restricted keys");
        }

        const updatedUser =  await User.findByIdAndUpdate({ _id : _id} , userForUpdate , {
        returnDocument : "after",
        runValidators : true,
       });
         res.send("Updated successfully", updatedUser);
    }
    catch(err){
        res.send("Error : "+err.message);
    }

})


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