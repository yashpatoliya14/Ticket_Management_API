const User = require("../models/user");
const Role = require("../models/role");
const bcrypt = require("bcrypt");
const {getRole } = require("../services/auth");

const createUser = async function (req, res) {
    const { name, email, password, role } = req.body;

    const roleOfUser = await getRole(req, res);
    if (roleOfUser.name !== "MANAGER") {
        return res.status(403).json({ message: "Unauthorized" });
    }

    if (!name || !email || !password || !role) {
        return res.status(400).json({ message: "All fields are required" });
    }
    const roleData = await Role.findOne({ name: role });
    if (!roleData) {
        return res.status(400).json({ message: "Role not found" });
    }
    const user = await User.findOne({ email });
    if (user) {
        return res.status(400).json({ message: "User already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
        email,
        password: hashedPassword,
        name,
        role: roleData._id
    });
    await newUser.save();
    res.json({ message: "User created successfully" });
}

const getUsers = async function (req, res) {
    const users = await User.find().populate("role", "name");
    if (!users) {
        return res.status(404).json({ message: "Users not found" });
    }
    res.json(users);
}


module.exports = {
    createUser,
    getUsers
}