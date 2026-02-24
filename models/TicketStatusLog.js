const mongoose = require("mongoose");

const ticketStatusLogSchema = new mongoose.Schema({
    ticket_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Ticket"
    },
    old_status:{
        type:String,
        enum:["OPEN","IN_PROGRESS","RESOLVED","CLOSED"],
        required:true
    },
    new_status:{
        type:String,
        enum:["OPEN","IN_PROGRESS","RESOLVED","CLOSED"],
        required:true
    },
    changed_by:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    changed_at:{
        type:Date,
        default:Date.now
    }
});


module.exports = mongoose.model("TicketStatusLog", ticketStatusLogSchema);
