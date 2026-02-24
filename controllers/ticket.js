const Ticket = require("../models/Ticket");
const { getRole, getUserId } = require("../services/auth");
const { createTicketStatusLog } = require("./ticketStatusLog");

const createTicket = async function (req, res) {
    const { title, description, priority } = req.body;

    console.log("asldn");
    const role = await getRole(req, res);
    const userId = await getUserId(req, res);
    if (role.name == "SUPPORT") {
        return res.status(403).json({ message: "Unauthorized" });
    }
    if (!title || !description || !priority) {

        return res.status(400).json({ message: "All fields are required" });
    }
    if(title.length < 5 || description.length < 5 ){
        return res.status(400).json({ message: "All fields must be at least 5 characters long" });
    }
    const ticket = new Ticket({
        title,
        description,
        priority,
        created_by: userId
    });
    await ticket.save();
    res.json({ ticket });
}

const getTickets = async function (req, res) {
    const role = await getRole(req, res);
    const userId = await getUserId(req, res);
    if (role.name == "MANAGER") {

        const tickets = await Ticket.find().populate("created_by").populate("assigned_to");
        if (!tickets) {
            return res.status(404).json({ message: "Tickets not found" });
        }
        res.json(tickets);

    } else if (role.name == "SUPPORT") {
        const tickets = await Ticket.find({ assigned_to: userId }).populate("created_by").populate("assigned_to");
        if (!tickets) {
            return res.status(404).json({ message: "Tickets not found" });
        }
        res.json(tickets);
    } else {
        const tickets = await Ticket.find({ created_by: userId }).populate("created_by").populate("assigned_to");
        if (!tickets) {
            return res.status(404).json({ message: "Tickets not found" });
        }
        res.json(tickets);
    }
}

const assignTicket = async function (req, res) {
    const { id } = req.params;
    const { user_id } = req.body;
    const role = await getRole(req, res);
    if(role.name == "USER"){
        return res.status(403).json({ message: "Unauthorized" });
    }
    let ticket = await Ticket.findById(id).populate("created_by").populate("assigned_to");
    if (!ticket) {
        return res.status(404).json({ message: "Ticket not found" });
    }
    ticket.assigned_to = user_id;
    await ticket.save();
    ticket = await Ticket.findById(id).populate("created_by").populate("assigned_to");

    res.json({ ticket });
}

const statusUpdate = async function (req, res) {
    const { id } = req.params;
    const { status } = req.body;
    const role = await getRole(req, res);
    const user_id = await getUserId(req, res);
    if(role.name == "USER"){
        return res.status(403).json({ message: "Unauthorized" });
    }
    let ticket = await Ticket.findById(id).populate("created_by").populate("assigned_to");
    if (!ticket) {
        return res.status(404).json({ message: "Ticket not found" });
    }

    if(ticket.status == status){
        return res.status(400).json({ message: "Ticket status is same" });
    }
    if((ticket.status == "IN_PROGRESS" && status == "RESOLVED") || (ticket.status == "OPEN" && status == "IN_PROGRESS") || (ticket.status == "RESOLVED" && status == "CLOSED")){

        const ticketStatusLog = await createTicketStatusLog(ticket.status, status, user_id, id);
        ticket.status = status;
        await ticket.save();
        ticket = await Ticket.findById(id).populate("created_by").populate("assigned_to");
        res.json({ ticket });
    }else{
        return res.status(400).json({ message: "Ticket status is not valid" });
    }
}
const deleteTicket = async function (req, res) {
    const { id } = req.params;

    const role = await getRole(req, res);
    if (role.name == "USER" || role.name == "SUPPORT") {
        return res.status(403).json({ message: "Unauthorized" });
    }
    const ticket = await Ticket.findById(id);
    if (!ticket) {
        return res.status(404).json({ message: "Ticket not found" });
    }
    await Ticket.deleteOne({ _id: id });
    res.json({ message: "Ticket deleted successfully" });
}

module.exports = {
    createTicket,
    getTickets,
    assignTicket,
    statusUpdate,
    deleteTicket
}