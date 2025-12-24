const express = require("express");
const usermodel = require("../models/usermodel");
const passport = require("passport");
const router = express.Router();
const postmodel = require('../models/postmodel');
const upload = require('./multer');

const localStrategy = require('passport-local');
passport.use(new localStrategy(usermodel.authenticate()));



router.get("/", (req, res) => {
  res.render("index");
});

router.get("/profile",isLoggedIn,async (req, res) => {
  let user = await usermodel.findOne({
    username: req.session.passport.user
  }).populate('posts');
  // console.log(user);
  res.render("profile",{user});
});

router.get("/add",isLoggedIn,async (req, res) => {
  let user = await usermodel.findOne({
    username: req.session.passport.user
  })
  res.render("add",{user});
});

router.get("/show/posts",isLoggedIn,async (req, res) => {
  let user = await usermodel.findOne({
    username: req.session.passport.user
  }).populate('posts');
  res.render("show",{user});
});



router.post("/createpost",isLoggedIn,upload.single('postimage'),async (req, res) => {
  let user = await usermodel.findOne({
    username: req.session.passport.user
  });
  let post =  await postmodel.create({
    user:user._id,
    title:req.body.title,
    description:req.body.description,
    postimage:req.file.filename
  });
  user.posts.push(post._id);
  await user.save();
  res.redirect("/profile");
});

router.post("/fileupload",isLoggedIn,upload.single('image'),async (req, res) => {
  let user = await usermodel.findOne({
    username: req.session.passport.user
  });
  user.profileimage = req.file.filename;
  user.save();
  res.redirect("/profile");
});

router.get("/login", (req, res) => {
  res.render("login");
});

router.get("/feed",isLoggedIn,async (req, res) => {
  let user = await usermodel.findOne({
    username: req.session.passport.user
  });
  let posts = await postmodel.find()
  .populate('user')
  res.render("feed",{user,posts});
});

router.post('/register',function(req,res){
  const {username,email,fullname} = req.body;
  const userdata = new usermodel({
    username,
    email,
    fullname
  });
  usermodel.register(userdata,req.body.password)
  .then(function(){
    passport.authenticate("local")(req,res,function(){
      res.redirect("/profile");
    })
  })
});

router.post('/login', passport.authenticate('local',{
  successRedirect: '/profile',
  failureRedirect: '/login'
}), function(req, res) {
});

router.get('/logout', function(req, res, next) {
  req.logout(function(err) {
    if (err) { return next(err); }
    res.redirect('/login');
  });
});

function isLoggedIn (req, res, next) {
  if (req.isAuthenticated()) {
    return next();
  }
  res.redirect('/login');
};





module.exports = router;