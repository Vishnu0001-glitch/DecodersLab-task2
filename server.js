require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("Database Connected"))
.catch(err=>console.log(err));

app.use("/api/users", require("./routes/userRoutes"));

app.listen(process.env.PORT,()=>{
    console.log("Server Running");
});