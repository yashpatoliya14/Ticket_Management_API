const jwt = require("jsonwebtoken");
const User = require("../models/user");

const verifyToken = async function (token) {
    try{

        if (!token) {
            return { status: 400, message: "Token not found" };
        }
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decodedToken.id);
        if (!user) {
            return { status: 400, message: "User not found" };
        }
        return { status: 200, user };
    }catch(error){
        return { status: 400, message: "Invalid token" };
    }
}

const getRole = async function (req, res) {
    let authHeader = req.headers["authorization"];
    if (!authHeader) {
        return res.status(401).json({ message: 'Unauthorized' });
    }
    let token = authHeader.split(" ")[1];
    if (!token) {
        return res.status(400).json({ message: "Token not found" });
    }
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decodedToken.id).populate("role", "name");
    if (!user) {
        return res.status(400).json({ message: "User not found" });
    }
    return user.role;
}

const getUserId =async function (req, res) {
    let authHeader = req.headers["authorization"];
    if (!authHeader) {
        return res.status(401).json({ message: 'Unauthorized' });
    }
    let token = authHeader.split(" ")[1];
    if (!token) {
        return res.status(400).json({ message: "Token not found" });
    }
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decodedToken.id);
    if (!user) {
        return res.status(400).json({ message: "User not found" });
    }
    return user._id;
}

module.exports = {
    verifyToken,
    getRole,
    getUserId
}
