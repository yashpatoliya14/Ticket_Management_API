const Role = require("../models/role");


const createRole = async function (req, res) {
    const {name} = req.body;
    if(!name){
        return res.status(400).json({message:"Role name is required"});
    }
    const role = new Role({name});
    await role.save();
    res.json({message:"Role created successfully"});
}

module.exports = {
    createRole
}