const express = require("express");
const app = express();
const users = require("./routes/user.js");
const posts =require("./routes/post.js");
const session= require("express-session");
const flash = require("connect-flash");
const path= require("path");
app.set("view engine", "ejs")
app.set("views", path.join(__dirname, "views"));



const sessionOption={secret:"mysupersecretstring",
     resave:false,
     saveUninitialized:true,
    };


app.use(session(sessionOption));
app.use(flash());

app.use((req,res,next)=>{
res.locals.successMsg=req.flash("success");
res.locals.errorMsg=req.flash("error");
next();
});








app.get("/register",(req,res)=>{
let{name="anonymous"}=req.query;
req.session.name=name;
if(name ==="anonymous"){
req.flash("error","some error occoured");
}
else{
    req.flash("success","user registered succesfully");
}
res.redirect("/hello");


});

app.get("/hello",(req,res)=>{
    // console.log(req.flash("success"));
    
res.render("page.ejs", {name:req.session.name});
});


app.get("/test",(req,res)=>{
    res.send("test successful");
});
app.listen(3000,()=>{
console.log("server is listening on port 3000");
});




app.get("/reqcount",(req,res)=>{
    if(req.session.count){
        req.session.count++;
    }
    else{req.session.count=1;}
    

res.send(`you have sent a request ${req.session.count} times`);
});





































































// const cookieParser= require("cookie-parser");
// app.use(cookieParser("secretcode"));
// app.get("/getsignedcookie",(req,res)=>{
// res.cookie("color","red",{signed:true});
// res.send("done");
// });
// app.get("/verify",(req,res)=>{
// console.log(req.signedCookies);
// res.send("verified");
// });

// app.get("/getcookies",(req,res)=>{
// res.cookie("grret","namste");
// res.cookie("madeIn","India");
// res.send("we sent yoou cookies");
// });

// app.get("/greet",(req,res)=>{
//     let {name ="anonymous"} =req.cookies;
//     res.send(`hiii,${name}`);
// });










app.get("/",(req,res)=>{
console.dir(req.cookies);
    res.send("hii,I'am root!");
});

app.use("/users",users);
app.use("/posts",posts);







