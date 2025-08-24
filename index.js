const express =require('express');
const db=require('./db.js');
const app=express();
app.use(express.json());

const authRoutes=require('./routes/auth.js');
app.use("/auth",authRoutes);


app.listen(5000,()=>{
  console.log("server is running on the port 5000");
});