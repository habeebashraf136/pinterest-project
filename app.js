const createerror = require("http-errors");
const express = require("express");
const app = express();
const path = require("path");
const cookieparser = require("cookie-parser");
const logger = require("morgan");
const indexrouter = require('./routes/index');
const usermodel = require('./models/usermodel');
const passport = require('passport');
const expresssession = require('express-session');
require('dotenv').config();
const mongoose = require('./db/db.connect');
const port = process.env.PORT;



app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(expresssession({
    resave:false,
    saveUninitialized:false,
    secret:'heyhey'
}))
app.use(passport.initialize());
app.use(passport.session());
passport.serializeUser(usermodel.serializeUser());
passport.deserializeUser(usermodel.deserializeUser());

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));



// Routes
app.use("/", indexrouter);

// Start server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});