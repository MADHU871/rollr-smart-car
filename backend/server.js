const express = require("express");

const app = express();

app.get("/car", (req,res)=>{
    res.json({
        speed:80,
        fuel:70,
        engine:"Healthy"
    });
});

app.listen(3000, ()=>{
    console.log("Server Running");
});