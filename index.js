const express =require('express');
const db=require('./db.js');
const app=express();
app.use(express.json());

const cors = require('cors');

// Add this after creating your app but before your routes
app.use(cors());

const authRoutes=require('./routes/auth.js');
app.use("/auth",authRoutes);


const adminRoutes=require('./routes/admin.js');
app.use("/admin",adminRoutes);

const storeRoutes=require('./routes/stores.js');
app.use("/stores",storeRoutes);

const ownerRoutes = require("./routes/owner.js");
app.use("/owner", ownerRoutes);


app.listen(5000,()=>{
  console.log("server is running on the port 5000");
});