const express = require("express");
const { route } = require("./user");
const router = express.Router();




//index-post
router.get("/",(req,res)=>{
    res.send("GET for post");
});
//show-post
router.get("/:id",(req,res)=>{
    res.send("show for post");
});
//post -post
router.post("/",(req,res)=>{
    res.send("post for post");
});
//delete-post
router.delete("/:id",(req,res)=>{
    res.send("GET for  deleting post");
});

module.exports=router;