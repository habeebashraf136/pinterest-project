const mongoose  = require("mongoose");
const plm = require("passport-local-mongoose");
// const { Profiler } = require("react");

// mongoose.connect('mongodb://localhost:27017/pinterest');
let userschema = mongoose.Schema({
    username:{
        type:String,
    },
    email:{
        type:String,
    },
    password:{
        type:String,
    },
    posts:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:'post'
    }],
    profileimage:{
        type:String,
    },
    dp:{
        type:String,
    },
    fullname:{
        type:String,
    },
    boards:{
        type:Array,
        default:[]
    },
    posts:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:'post'
    }]
});

userschema.plugin(plm);
module.exports = mongoose.model("user",userschema);
