const mysql=require("mysql2");
const dotenv=require("dotenv").config();
//1.create connection
const db=mysql.createConnection({
    host: process.env.DB_HOST,
    user:process.env.DB_USER,
    password:process.env.DB_PASSWORD,
    database:process.env.DB_NAME
});
//2.connect to Mysql
db.connect((err)=>{
    if(err){
        console.log("Error connecting",err);
    }else{
        console.log("Connected");
    }
})


module.exports=db;