const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");

const userController = require("../controllers/users.js");

//better way of using routes as same path- as seen below
router
    .route("/signup")
    .get(userController.renderSignupForm)
    .post(wrapAsync(userController.signup));

router
    .route("/login")
    .get(userController.renderLoginForm)
    .post(
        saveRedirectUrl,
        passport.authenticate("local", {
            failureRedirect: "/login",
            failureFlash: true,
        }),
        userController.login
    );

//Routes for Logout
router.get("/logout", userController.logout);

//-----------------------------------------------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------------------------------------------

// // Route to render the signup form
// router.get("/signup", userController.renderSignupForm);

// // Route to handle user signup
// router.post("/signup", wrapAsync(userController.signup));

// Route to render the login form
// router.get("/login", userController.renderLoginForm);

// //Route to handle user Login
// router.post(
//     "/login",
//     saveRedirectUrl,
//     passport.authenticate("local", {
//         failureRedirect: "/login",
//         failureFlash: true,
//     }),
//     userController.login
// );

// //Routes for Logout
// router.get("/logout", userController.logout);

module.exports = router;
