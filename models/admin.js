const mongoose = require("mongoose");

const adminSchema= mongoose.Schema({
    name:String,
    teacherId:String,
    password:String,
    profilePic:{
        type:String,
        default:"pfp.png"
    }
})

module.exports = mongoose.model("admin",adminSchema);