const express = require("express");
const router = express.Router();





//index -users
router.get("/",(req,res)=>{
    res.send("GET for user");
});
//show-users
router.get("/:id",(req,res)=>{
    res.send("show for user");
});
//post -users
router.post("/",(req,res)=>{
    res.send("post for user");
});
//delete-users
router.delete("/:id",(req,res)=>{
    res.send("GET for  deleting user");
});
module.exports=router;