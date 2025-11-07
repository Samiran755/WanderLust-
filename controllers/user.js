const User=require("../models/user.js");

// Signup form--
module.exports.renderSignupForm=(req, res) => {
    res.render("users/signup.ejs");
}

//Signup--
module.exports.signup=async (req, res) => {
    try {
        let { email, username, password } = req.body;
        const newUser = new User({ email, username });
        const registeredUser = await User.register(newUser, password);
        req.login(registeredUser, (err) => {
            if (err) {
                return next(err);
            }
            req.flash("success", "Registered Successfully!");
            res.redirect("/listings")
        })
    } catch (err) {
        req.flash("error", err.message);
        res.redirect("/signup");
    }
}

//Login form--
module.exports.renderLoginForm=(req, res) => {
    res.render("users/login.ejs")
}

//Login---
module.exports.login=(req, res) => {
    req.flash("success", "Logged in successfully!");
    let redirectUrl=res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
}

//Logout---
module.exports.logout=(req, res, next) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        }
        req.flash("success", "Successfully logged out!");
        res.redirect("/listings")
    });
}