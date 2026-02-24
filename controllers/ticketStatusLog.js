const TicketStatusLog = require("../models/TicketStatusLog");
const createTicketStatusLog = async function (old_status,new_status,changed_by,ticket_id){

    let ticketStatusLog = await TicketStatusLog.create({
        old_status,
        new_status,
        changed_by,
        ticket_id
    });
    return ticketStatusLog;
}

module.exports = {
    createTicketStatusLog
}
