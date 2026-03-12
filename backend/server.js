const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let contacts = [];

app.get("/contacts",(req,res)=>{
res.json(contacts);
});

app.post("/add",(req,res)=>{
contacts.push(req.body);
res.send("Contact Added");
});

app.listen(3000,()=>{
console.log("Server running on port 3000");
});
