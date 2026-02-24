const TicketComment = require("../models/TicketComment");
const Ticket = require("../models/Ticket");
const { getUserId, getRole } = require("../services/auth");
const createTicketComment = async function (req, res) {
    const { id } = req.params;
    const { comment } = req.body;
    const user_id = await getUserId(req, res);
    if (!user_id) {
        return res.status(404).json({ message: "User not found" });
    }
    const ticket = await Ticket.findById(id);
    if (!ticket) {
        return res.status(404).json({ message: "Ticket not found" });
    }
    if (user_id.toString() == ticket.created_by.toString() || (ticket.assigned_to && user_id.toString() == ticket.assigned_to.toString())) {
        let ticketComment = await TicketComment.create({
            ticket_id: id,
            comment: comment,
            user_id: user_id
        });

        if (!ticketComment) {
            return res.status(404).json({ message: "Ticket Comment not craeted" });
        }
        ticketComment = await TicketComment.findById(ticketComment._id).populate("user_id");
        return res.json({ ticketComment });
    }else{

        return res.status(403).json({ message: "Unauthorized" });
    }
}
const getTicketComments = async function (req, res) {
    const { id } = req.params;
    const user_id = await getUserId(req, res);
    if (!user_id) {
        return res.status(404).json({ message: "User not found" });
    }
    let ticket = await Ticket.findById(id);
    if (!ticket) {
        return res.status(404).json({ message: "Ticket not found" });
    }
    if (user_id.toString() != ticket.created_by.toString() && (!ticket.assigned_to || user_id.toString() != ticket.assigned_to.toString())) {
        return res.status(403).json({ message: "Unauthorized" });
    }
    const comments = await TicketComment.find({ ticket_id: id }).populate("user_id", "name");
    res.json({ comments });
}
const updateTicketComment = async function (req, res) {
    const { id } = req.params;
    const { comment } = req.body;
    const user_id = await getUserId(req, res);
    const role = await getRole(req, res);
    if (!user_id) {
        return res.status(404).json({ message: "User not found" });
    }
    let ticketComment = await TicketComment.findById(id);
    if (!ticketComment) {
        return res.status(404).json({ message: "Ticket Comment not found" });
    }
    if(user_id.toString() == ticketComment.user_id.toString() || role.name == "MANAGER" ){
        ticketComment.comment = comment;
        await ticketComment.save();
        ticketComment = await TicketComment.findById(ticketComment._id).populate("user_id");
        return res.json({ ticketComment });
    }else{

        return res.status(403).json({ message: "Unauthorized" });
    }
}
const deleteTicketComment = async function (req, res) {
    const { id } = req.params;
    const user_id = await getUserId(req, res);
    if (!user_id) {
        return res.status(404).json({ message: "User not found" });
    }
    let ticketComment = await TicketComment.findById(id);
    if (!ticketComment) {
        return res.status(404).json({ message: "Ticket Comment not found" });
    }
    const role = await getRole(req, res);
    if (user_id.toString() == ticketComment.user_id.toString() || role.name == "MANAGER") {
        await ticketComment.deleteOne();
        return res.json({ message: "Ticket Comment deleted successfully" });
    }else{
        
        return res.status(403).json({ message: "Unauthorized" });
    }
}

module.exports = {
    createTicketComment,
    getTicketComments,
    updateTicketComment,
    deleteTicketComment
}