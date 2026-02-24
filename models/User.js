const mongoose = require("mongoose");


const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    role: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Role"
    },
    created_at: {
        type: Date,
        default: Date.now
    }
});


module.exports = mongoose.model("User", userSchema);