const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema({
    title: String,
    description: String,
    status: {
        type:String,
        default:"OPEN",
        enum:["OPEN","IN_PROGRESS","RESOLVED","CLOSED"]
    },
    priority: {
        type:String,
        default:"MEDIUM",
        enum:["LOW","MEDIUM","HIGH"]
    },
    created_by: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    assigned_to:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    created_at:{
        type:Date,
        default:Date.now
    }
});


module.exports = mongoose.model("Ticket", ticketSchema);