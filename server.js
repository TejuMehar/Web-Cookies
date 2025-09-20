const express = require('express');
const cookieparser = require('cookie-parser');
const app = express();

app.use(cookieparser("Tejas"));


const port = 3000;


app.get("/getcookie",(req,res)=>{
    res.cookie("greet","Hello");
    res.cookie("name","Tejas Mehar");
    res.status(200).json({message: "Route Route is Working"});
})

app.get("/",(req,res)=>{
     console.log(req.cookies);
    res.status(200).json({message: "Route Route is Working"});
})


app.get("/getSignedCookie",(req,res)=>{
    res.cookie("madeIn","India",{signed: true});
    res.send("Signed Cookie Is Sent");
});


app.get("/verify",(req,res)=>{
    console.log(req.signedCookies);
    res.send("verified!!");
})

app.listen(port,(req,res)=>{
    console.log(`Server is Listening on port ${port}`);
})