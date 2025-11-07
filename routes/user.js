const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");
const userController=require("../controllers/user.js");

//showing the form to signup & Adding signup data to database
router.route("/signup")
.get(userController.renderSignupForm )
.post( wrapAsync(userController.signup));

// rendering login form & checking the user is already exist or not --
router.route("/login")
.get(userController.renderLoginForm)
.post(saveRedirectUrl, passport.authenticate('local', { failureRedirect: '/login' }),userController.login );

//logout from the page----
router.get("/logout",userController.logout );
module.exports = router;