const {verifyToken} = require("../services/auth");

const verifyUser = async function (req, res, next) {
    let authHeader = req.headers["authorization"];
    console.log(authHeader);
    if(!authHeader){
        return res.status(401).json({ message: 'Unauthorized' });
    }
    let token = authHeader.split(" ")[1];
    if(!token){
        return res.status(401).json({ message: 'Unauthorized' });
    }
    const user = await verifyToken(token);
    if(user.status === 200){
        next();
    }else{
        return res.status(401).json({ message: user.message });
    }
}

module.exports = verifyUser
