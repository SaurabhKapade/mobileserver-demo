const express = require('express')
const app = express();

app.get("/ping",(req,res)=>{
    return res.json({
        statusCode:200,
        success:true,
        message:"pong",
        error:{}
    })
})
app.listen(3000,()=>{
    console.log("server got started on port ",3000)
})