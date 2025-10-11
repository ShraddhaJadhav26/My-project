const express = require("express");
const router = express.Router({mergeParams: true});
const User = require("../models/user.js");
const wrapasync = require("../utilis/wrapasync.js");
const passport = require("passport");
const passportLocalMongoose = require("passport-local-mongoose");
const { saveRedirectUrl } = require("../middleware.js");
const { signUp } = require("../controllers/users.js");
const userController =require("../controllers/users.js");

router.route("/signup")
.get(userController.renderSignUpForm)
.post(wrapasync(userController.signUp));


router.route("/login")
.get(userController.renderLoginForm)
.post(
    saveRedirectUrl,
passport.authenticate('local',{
    failureRedirect:'/login',failureFlash:true,
}),userController.login);



router.get("/logout",userController.logout);



module.exports = router;
