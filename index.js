const express =require('express');
const db=require('./db.js');
const app=express();


app.listen(5000,()=>{
  console.log("server is running on the port 5000");
});