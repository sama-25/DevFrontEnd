const express = require("express");
const app = express();

app.use("/test",function(req,res){
    res.send("Testing server!")
});
app.use('/hello',function(req,res){
    res.send("say hello from server")
});
app.use('/nodemon',function(req,res){
    res.send("using nodemon to automatically refresh server")
})
app.listen(3000,function(){
    console.log("server is successfully listening to port 3000");
});