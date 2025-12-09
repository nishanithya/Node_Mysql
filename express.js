require("dotenv").config();
const express=require("express");
const db=require("./connection");
const app=express();
app.use(express.json());//this is the middleware used to parse json data send from body

app.post("/users",(req,res)=>{
    const {name,age}=req.body;
    const sql = "INSERT INTO users (name, age) VALUES (?, ?)";
    db.query(sql,[name,age],(err,result)=>{
        if(err) return res.status(500).json({error:err});
        res.json({ message: "User created", id: result.insertId });
    })
})
app.get("/users", (req, res) => {
    db.query("SELECT * FROM users", (err, results) => {
        if (err) return res.status(500).json({ error: err });
        res.json(results);
    });
});
app.get("/users/:id", (req, res) => {
    const sql = "SELECT * FROM users WHERE id = ?";
    db.query(sql, [req.params.id], (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.json(result[0]);
    });
});

app.put("/users/:id", (req, res) => {
    const { name, age } = req.body;

    const sql = "UPDATE users SET name = ?, age = ? WHERE id = ?";
    db.query(sql, [name, age, req.params.id], (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ message: "User updated" });
    });
});

app.delete("/users/:id", (req, res) => {
    const sql = "DELETE FROM users WHERE id = ?";
    db.query(sql, [req.params.id], (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ message: "User deleted" });
    });
});

app.listen(8080,()=>{
    console.log(`Server running`);
});