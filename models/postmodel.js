const mongoose  = require("mongoose");
// const plm = require("passport-local-mongoose");

let postschema = mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user'
    },
    title:String,
    description:String,
    postimage:String,
});

// postschema.plugin(plm);
module.exports = mongoose.model("post",postschema);
