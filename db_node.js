const db=require("./connection");


//Fetching Data from mysql
db.query("Select * from fruits",(err,data)=>{
    if(err) throw err;
    console.log(data);
})

const insertQuery="Insert into fruits (name,color) values(?,?)";

db.query(insertQuery,["Apple","Red"],(err,data)=>{
    if(err) throw err;
    console.log("Intersted",data.insertId);
})
db.query(insertQuery,["Banana","Yellow"],(err,res)=>{
    if(err) throw err;
    console.log("Inserted another row");
})

const updateQuery="update fruits set color=? where id=?";
db.query(updateQuery,["Redd",2],(err,data)=>{
    if(err) throw err;
    console.log("Updated row",data.affectedRows);
})

const deleteQuery = "DELETE FROM fruits WHERE id = ?";

db.query(deleteQuery, [2], (err, result) => {
    if (err) throw err;
    console.log("Deleted rows:", result.affectedRows);
});
