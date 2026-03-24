const mongoose =require("mongoose")
const messageSchma =new mongoose.Schema({
    message:{
        type:String,
        required :true
    }
})
module.exports =mongoose.model('Message' , messageSchma) 