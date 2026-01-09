const express = require('express');
const connectDB = require('./config/database');
const { User } = require('./models/user')


const app = express();

app.use(express.json());

app.post('/signup', async (req,res)=>{
    try
    {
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
      res.status(404).send("Error : ", err.message)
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

app.patch('/user', async (req,res)=>{

    const _id = req.body._id;
    const userForUpdate = req.body;
    
    try{
       const updatedUser =  await User.findByIdAndUpdate({ _id : _id} , userForUpdate , {
        returnDocument : "after"
       });
         res.send("Updated successfully", updatedUser);
    }
    catch(err){
        res.send("Error : ",err.message);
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