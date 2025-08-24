const mysql=require('mysql2');

const connection=mysql.createConnection({
  host:"localhost",
  user:"root",
  password:"Abc@1234",
  database:"rating_platform"
});

connection.connect((err)=>{
  if(err){
    console.log('database connection failed'+err.stack);
    return;
  }
  console.log("Database connected successfully"); 
});

module.exports=connection;

